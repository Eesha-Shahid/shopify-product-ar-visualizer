import { StatusType, ToneValue } from "app/constants/enums";
import { useCallback, useEffect, useState } from "react";
import { TitleBar } from "@shopify/app-bridge-react";
import { 
  BlockStack, 
  Divider, 
  FormLayout, 
  Layout, 
  Page, 
  PageActions 
} from "@shopify/polaris"

import { 
  redirect,
  useLoaderData, 
  useNavigate, 
  useNavigation, 
  useSubmit 
} from "@remix-run/react";

import { 
  ConnectedVisualisers, 
  CustomModal, 
  CustomTextfield, 
  StatusPreview, 
  VisualiserPreview,
  ConnectedPages
} from "app/components";

import { 
  fetchProductVisualisers, 
  deleteCollectionVisualiser, 
  getCollectionVisualiser, 
  updateCollectionVisualiser, 
  getAllPages, 
  getConnectedPages,
  updateConnectedPages
} from "app/api";

// Types
import type { ActionFunction, LoaderFunction } from "@remix-run/node";
import type { ICollectionVisualiser, IProductVisualiser, Variant } from "app/models";
import type { PageItem } from "app/components/collection-visualiser/connectedPages";

export const loader: LoaderFunction = async ({ params, request }) => {
  const { id } = params;
  const numericId = Number(id);

  const [
    collectionVisualiser,
    productVisualisers,
    pagesResponse,
    connectedPagesResponse
  ] = await Promise.all([
    getCollectionVisualiser(numericId),
    fetchProductVisualisers(),
    getAllPages(request, numericId),
    getConnectedPages(request, numericId)
  ]);

  const [pages, connectedPages] = await Promise.all([
    pagesResponse.json(),
    connectedPagesResponse.json()
  ]);

  return Response.json({
    collectionVisualiser,
    productVisualisers,
    pages: pages.data,
    connectedPages: connectedPages.data
  });
};

export const action: ActionFunction = async ({ request, params }) => {
  try {
    const formData = await request.formData();
    const { id } = params;
    const numericId = Number(id);
    const formAction = formData.get("formAction");

    if (!id) {
      return Response.json({ error: "Missing visualiser ID" }, { status: 400 });
    }

    switch (formAction) {
      case "delete-visualiser":
        return await deleteCollectionVisualiser(numericId);

      default: 
        await updateCollectionVisualiser({
            id: Number(id),
            name: formData.get("name") as string,
            status: formData.get("status") as StatusType
          },
          JSON.parse(formData.get("previousVisualisers") as string) as number[],
          JSON.parse(formData.get("updatedVisualisers") as string) as number[],
        )

        const selectedItemsRaw = formData.get("selectedItems");
        const selectedItems = selectedItemsRaw ? JSON.parse(selectedItemsRaw as string) as PageItem[] : []
        await updateConnectedPages(numericId, selectedItems as PageItem[])
        return redirect("/app/collection-visualisers");
    }
  } catch (error) {
    return Response.json(
      { error: "Error updating collection visualiser." },
      { status: 500 }
    );
  }
}

export default function CollectionVisualiser() {
  const submit = useSubmit();
  const navigation = useNavigation();
  const navigate = useNavigate();
  const isSubmitting = navigation.state === "submitting";
  const { 
    collectionVisualiser,  
    productVisualisers,
    pages,
    connectedPages
  } = useLoaderData<{ 
    collectionVisualiser: ICollectionVisualiser,
    productVisualisers: IProductVisualiser[],
    pages: PageItem[],
    connectedPages: PageItem[]
  }>();
  const [editedData, setEditedData] = useState<ICollectionVisualiser | null>(null);
  const [queryValue, setQueryValue] = useState<string | undefined>(undefined);
  const [confirmationModal, setConfirmationModal] = useState<boolean>(false);

  const [errorState, setErrorState] = useState<{
    name?: string;
  }>({});

  const [connectedItems, setConnectedItems] = useState<PageItem[]>(connectedPages);

  useEffect(() => {
    if (collectionVisualiser) {
      setEditedData(collectionVisualiser as ICollectionVisualiser)
    }
  }, [collectionVisualiser])

  const handleChange = useCallback((value: unknown, fieldName: string) => {
    setEditedData(prev => {
      if (!prev) return prev;
      return { ...prev, [fieldName]: value } as ICollectionVisualiser;
    });
  }, []);

  const handleErrorChange = useCallback((value: unknown, fieldName: string) => {
    setErrorState(prev => ({ ...prev, [fieldName]: value }));
  }, []);

  const handleSubmit = useCallback((status: StatusType) => {
    if (!editedData) return;
    const formData = new FormData();
    const { name, productVisualisers } = editedData;

    if (name.trim() === "") {
      handleErrorChange("Name is required!", "name")
    }

    formData.append("name", name);
    formData.append("status", status);
    formData.append("previousVisualisers", JSON.stringify(collectionVisualiser.productVisualisers.map(
        (item) => (item as any).productVisualiserId
    )));
    formData.append("updatedVisualisers", JSON.stringify(productVisualisers.map(
        (item) => ((item as any).productVisualiserId ?? item.id)
    )));
    formData.append("selectedItems", JSON.stringify(connectedItems));
    submit(formData, { method: "post" });
  }, [collectionVisualiser.productVisualisers, connectedItems, editedData, handleErrorChange, submit]);

  const handleDelete = useCallback(() => {
    const formData = new FormData();
    formData.append("formAction", 'delete-visualiser')
    submit(formData, { method: "post" });
  }, [submit]);

  const sectionOneMarkup = () => (
    <BlockStack gap={'1000'}>
      <CustomTextfield
        label="Name"
        currentValue={editedData?.name as string}
        onChange={(value) => handleChange(value, "name")}
        error={errorState.name ?? undefined}
        insideCard
      />
      <ConnectedVisualisers 
        visualisers={productVisualisers as IProductVisualiser[]}
        connectedVisualisers={
          (editedData?.productVisualisers as any[])?.map((pv) => {
            return productVisualisers.find((v) => {
              return (
                v.id === (pv.productVisualiserId ?? pv.id)
              )
            });
          }).filter(Boolean) as IProductVisualiser[]
        }
        isSubmitting={isSubmitting}
        onSave={(items) => {
          handleChange(items, "productVisualisers")
        }}
        onRemove={(id) => 
          handleChange(
            editedData?.productVisualisers.filter((visualiser) => (visualiser.id ?? (visualiser as any).productVisualiserId) !== Number(id)),
            "productVisualisers"
        )}
      />
      <ConnectedPages
        pages={pages}
        connectedPages={connectedItems}
        isSubmitting={false}
        query={{
          value: queryValue,
          onChange: setQueryValue
        }}
        action={{
          onRemove: (id) => setConnectedItems(connectedItems.filter(item => item.id !== id)),
          onSave: (items) => setConnectedItems(items as PageItem[]),
        }}
      />
    </BlockStack>
  );

  const sectionTwoMarkup = () => (
    <BlockStack gap={'1000'}>
      <StatusPreview
        options={Object.values(StatusType).filter((status) => status !== StatusType.Disabled)}
        currentValue={editedData?.status as StatusType} 
        onChange={(value) => handleChange(value, "status")}
      />
      <VisualiserPreview
        visualisers={
          Array.isArray(editedData?.productVisualisers) && editedData?.productVisualisers.length > 0
            ? editedData?.productVisualisers
                .map((connected) => {
                  return (
                    productVisualisers.find((vis) => vis.id === (connected.id ?? (connected as any).productVisualiserId))
                )})
                .filter((vis): vis is IProductVisualiser => vis !== undefined && vis.status === StatusType.Active)
                .map((vis) => ({
                  ...vis,
                  variants: vis.variants?.map((variant: Variant) => ({
                    ...variant,
                    glbFile:
                      typeof variant.glbFile === "string" ||
                      variant.glbFile === null ||
                      (typeof File !== "undefined" && variant.glbFile instanceof File)
                        ? variant.glbFile
                        : typeof variant.glbFile === "object" && variant.glbFile !== null && "name" in variant.glbFile
                          ? new File([], variant.glbFile.name)
                          : null,
                  })) ?? [],
                }))
            : []
        }
      />
    </BlockStack>
  );

   const actions = {
    back: { 
      content: 'Back to Visualisers', 
      url: '/app/collection-visualisers' 
    },
    primary: {
      content: 'Save',
      accessibilityLabel: 'Save action label',
      onAction: () => handleSubmit(editedData?.status ?? StatusType.Active),
      loading: isSubmitting
    },
    secondary: {
      header: [{
        content: 'Discard',
        accessibilityLabel: 'Discard action label',
        onAction: () => navigate('/app/collection-visualisers')
      }],
      footer: [
        { 
          content: 'Archive Collection Visualizer',
          accessibilityLabel: 'Archive action label',
          onAction: () => handleSubmit(StatusType.Archived),
          loading: isSubmitting 
        },
        { 
          content: 'Delete Collection Visualizer', 
          destructive: true,
          accessibilityLabel: 'Delete action label',
          onAction: () => setConfirmationModal(true),
          loading: isSubmitting
        }
      ]
    },
  }
  
  return (
    <Page
      fullWidth
      title={editedData?.name}
      backAction={actions.back}
      primaryAction={actions.primary}
      secondaryActions={actions.secondary.header}
    >
      <Divider />
      <CustomModal
        content={{
          title: "Delete Visualiser",
          subtitle: "Are you sure you want to delete this visualiser? This action cannot be undone."
        }}
        modal={{
          open: confirmationModal,
          setModal: setConfirmationModal
        }}
        actions={{
          primary: {
            tone: ToneValue.Critical,
            content: 'Delete',
            onAction: () => handleDelete()
          }
        }}
      />
      <TitleBar title={editedData?.name}/>
      <FormLayout>
        {editedData && 
          <Layout>
            <Layout.Section>{sectionOneMarkup()}</Layout.Section>
            <Layout.Section variant="oneThird">{sectionTwoMarkup()}</Layout.Section>
          </Layout>
        }
        <PageActions
          primaryAction={actions.primary}
          secondaryActions={actions.secondary.footer}
        />
      </FormLayout>
    </Page>
  )
}