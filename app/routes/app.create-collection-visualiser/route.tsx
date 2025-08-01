import { useNavigation, useNavigate, useSubmit,  Form as RemixForm, useLoaderData, redirect } from "@remix-run/react";
import { BlockStack, Divider, FormLayout, Layout, Page, PageActions } from "@shopify/polaris";
import { ConnectedPages, ConnectedVisualisers, CustomTextfield, StatusPreview, VisualiserPreview } from "app/components";
import { StatusType } from "app/constants/enums";
import { useCallback, useState } from "react";
import type { IProductVisualiser, Variant } from "app/models";
import type { ActionFunction, LoaderFunction } from "@remix-run/node";
import { createCollectionVisualier, fetchProductVisualisers, getAllPages, updateConnectedPages } from "app/api";
import type { PageItem } from "app/components/collection-visualiser/connectedPages";

export const loader: LoaderFunction = async ({ request }) => {
  const [productVisualisers, pagesResponse] = await Promise.all([
    fetchProductVisualisers(),
    getAllPages(request)
  ]);

  const pages = await pagesResponse.json();
  
  return Response.json({
    productVisualisers,
    pages: pages.data,
  });
}

export const action: ActionFunction = async ({ request }) => {
  const formData = await request.formData();
  try{
    const response = await createCollectionVisualier({
      name: formData.get("name") as string,
      status: formData.get("status") as StatusType,
    }, JSON.parse(formData.get("connectedVisualisers") as string) as number[])
    const visualiser = await response.json();
    console.log({ visualiser: visualiser.data })

    const selectedItemsRaw = formData.get("selectedItems");
    const selectedItems = selectedItemsRaw ? JSON.parse(selectedItemsRaw as string) as PageItem[] : []
    await updateConnectedPages(visualiser.data.id, selectedItems)
    return redirect("/app/collection-visualisers");
  } catch(error) { 
    return Response.json(
      { error: error instanceof Error ? error.message : String(error) },
      { status: 500 }
    );
  }
}

const CreateCollectionVisualiser = () => {

  const { 
    productVisualisers,
    pages
  } = useLoaderData<{ 
    productVisualisers: IProductVisualiser[],
    pages: PageItem[],
  }>();

  const navigation = useNavigation();
  const navigate = useNavigate();
  const submit = useSubmit();
  const isSubmitting = navigation.state === "submitting";

  const [formState, setFormState] = useState<{
    name: string;
    status: StatusType;
    connectedVisualisers: { id: number }[];
    connectedItems: PageItem[];
  }>({
    name: "",
    status: StatusType.Active,
    connectedVisualisers: [],
    connectedItems: []
  });

  const [queryValue, setQueryValue] = useState<string | undefined>(undefined);

  const [errorState, setErrorState] = useState<{
    name?: string;
  }>({});

  const handleChange = useCallback((value: unknown, fieldName: string) => {
    setFormState(prev => ({ ...prev, [fieldName]: value }));
  }, []);

  const handleErrorChange = useCallback((value: unknown, fieldName: string) => {
    setErrorState(prev => ({ ...prev, [fieldName]: value }));
  }, []);

  const handleSubmit = useCallback((status: StatusType) => {
    const { name, connectedVisualisers, connectedItems } = formState;
    const formData = new FormData();
    formData.append("name", name);

    if (formState.name.trim() === "") {
        handleErrorChange("Name is required!", "name")
      }

    formData.append("status", status);
    formData.append("connectedVisualisers", JSON.stringify((connectedVisualisers).map(({ id }) => id)));
    formData.append("selectedItems", JSON.stringify(connectedItems));
    submit(formData, { method: "post" });
  }, [formState, handleErrorChange, submit]);

  const actions = {
    back: { 
      content: 'Back to Visualisers', 
      url: '/app/collection-visualisers'
    },
    primary: {
      content: 'Save',
      accessibilityLabel: 'Save action label',
      onAction: () => handleSubmit(formState.status),
      loading: isSubmitting
    },
    secondary: {
      header: [{
        content: 'Discard',
        accessibilityLabel: 'Discard action label',
        onAction: () => navigate('/app/product-visualisers')
      }],
      footer: [{
        content: 'Archive Product Visualizer',
        accessibilityLabel: 'Archive action label',
        onAction: () => handleSubmit(StatusType.Archived),
        loading: isSubmitting
      }]
    },
  }

  const sectionOneMarkup = () => (
    <BlockStack gap={'1000'}>
      <CustomTextfield
        label="Name"
        currentValue={formState.name}
        onChange={(value) => handleChange(value, "name")}
        error={errorState.name ?? undefined}
        insideCard
      />
      <ConnectedVisualisers 
        visualisers={productVisualisers as IProductVisualiser[]}
        connectedVisualisers={formState.connectedVisualisers as IProductVisualiser[]}
        isSubmitting={isSubmitting}
        onSave={(items) => {
          handleChange(items, "connectedVisualisers")
        }}
        onRemove={(id) => handleChange(
          formState.connectedVisualisers.filter((visualiser) => visualiser.id !== Number(id)),
          "connectedVisualisers"
        )}
      />
      <ConnectedPages
        pages={pages}
        connectedPages={formState.connectedItems}
        isSubmitting={false}
        query={{
          value: queryValue,
          onChange: setQueryValue
        }}
        action={{
          onRemove: (id) => handleChange(
            formState.connectedItems.filter(item => item.id !== id),
            'connectedItems'
          ),
          onSave: (items) => handleChange(items as PageItem[], 'connectedItems'),
        }}
      />
    </BlockStack>
  );

  const sectionTwoMarkup = () => (
    <BlockStack gap={'1000'}>
      <StatusPreview
        options={Object.values(StatusType).filter((status) => status !== StatusType.Disabled)}
        currentValue={formState.status} 
        onChange={(value) => handleChange(value, "status")}
      />
      <VisualiserPreview
        visualisers={
          Array.isArray(formState.connectedVisualisers) && formState.connectedVisualisers.length > 0
            ? formState.connectedVisualisers
                .map((connected) => 
                  productVisualisers.find((vis) => vis.id === connected.id)
                )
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

  return (
    <Page 
      fullWidth
      title='Create New Visualiser'
      backAction={actions.back}
      primaryAction={actions.primary}
      secondaryActions={actions.secondary.header}
    >
      <Divider />
      <RemixForm method="post">
        <FormLayout>
          <Layout>
            <Layout.Section>{sectionOneMarkup()}</Layout.Section>
            <Layout.Section variant="oneThird">{sectionTwoMarkup()}</Layout.Section>
          </Layout>
          <PageActions
            primaryAction={actions.primary}
            secondaryActions={actions.secondary.footer}
          />
        </FormLayout>
      </RemixForm>
      </Page>
  );
}

export default CreateCollectionVisualiser;