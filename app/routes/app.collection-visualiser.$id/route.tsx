import { StatusType, ToneValue } from "app/constants/enums";
import { useCallback, useEffect, useState } from "react";
import { TitleBar } from "@shopify/app-bridge-react";
import { HttpError } from "app/utils/error";
import {
  BlockStack,
  Divider,
  FormLayout,
  Layout,
  Page,
  PageActions,
} from "@shopify/polaris";

import {
  redirect,
  useLoaderData,
  useNavigate,
  useNavigation,
  useSubmit,
} from "@remix-run/react";

import {
  ConnectedVisualisers,
  CustomModal,
  CustomTextfield,
  StatusPreview,
  VisualiserPreview,
  ConnectedPages,
} from "app/components";

import {
  getProductVisualisers,
  deleteCollectionVisualiserbyProductVisualiserID,
  getCollectionVisualiser,
  updateCollectionVisualiser,
  getAllPages,
  getConnectedPages,
  updateConnectedPages,
} from "app/api";

import {
  prepareFailedResponse,
  prepareSuccessResponse,
  resolveAll,
  ResponsePayload,
} from "app/utils";

// Types
import type {
  ActionFunction,
  LoaderFunction,
  LoaderFunctionArgs,
} from "@remix-run/node";
import type { ICollectionVisualiser, IProductVisualiser } from "app/models";
import type { PageItem } from "app/components/collection-visualiser/connectedPages";
import { authenticate } from "app/shopify.server";

export const loader: LoaderFunction = async ({
  params,
  request,
}: LoaderFunctionArgs) => {
  try {
    const { session } = await authenticate.admin(request);
    const { id } = params;
    const numericId = Number(id);
    const [collectionVisualiser, productVisualisers, pages, connectedPages] =
      await resolveAll([
        getCollectionVisualiser(session.shop, numericId),
        getProductVisualisers(session.shop),
        getAllPages(request, session.shop, numericId),
        getConnectedPages(request, session.shop, numericId),
      ]);
    return prepareSuccessResponse(
      {
        collectionVisualiser: collectionVisualiser.data,
        productVisualisers: productVisualisers.data,
        pages: pages.data,
        connectedPages: connectedPages.data,
      },
      "Fetched Collection Visualiser Data Successfully",
    );
  } catch (error) {
    return prepareFailedResponse(
      error,
      "Failed to Fetch Collection Visualiser Data",
    );
  }
};

export const action: ActionFunction = async ({ request, params }) => {
  try {
    const { session } = await authenticate.admin(request);
    const formData = Object.fromEntries(await request.formData());
    const { id } = params;
    const numericId = Number(id);

    if (!id) {
      throw new HttpError("Missing Visualiser ID", 400);
    }

    switch (formData.formAction) {
      case "delete-visualiser":
        await deleteCollectionVisualiserbyProductVisualiserID(session.shop, numericId);
        return redirect("/app/collection-visualisers");

      default:
        await updateCollectionVisualiser(
          {
            id: Number(id),
            shop: session.shop,
            name: formData.name as string,
            status: formData.status as StatusType,
          },
          JSON.parse(formData.previousVisualisers as string) as number[],
          JSON.parse(formData.updatedVisualisers as string) as number[],
        );

        const selectedItemsRaw = formData.selectedItems;
        const selectedItems = selectedItemsRaw
          ? (JSON.parse(selectedItemsRaw as string) as PageItem[])
          : [];
        await updateConnectedPages(session.shop, numericId, selectedItems as PageItem[]);
        return redirect("/app/collection-visualisers");
    }
  } catch (error) {
    if (error instanceof HttpError) {
      return prepareFailedResponse(error.message, null, error.status);
    }
    return prepareFailedResponse(
      error,
      "Failed to Update Collection Visualiser",
    );
  }
};

export default function CollectionVisualiser() {
  const submit = useSubmit();
  const navigation = useNavigation();
  const navigate = useNavigate();
  const isSubmitting = navigation.state === "submitting";
  const { data } = useLoaderData<
    ResponsePayload<{
      collectionVisualiser: ICollectionVisualiser;
      productVisualisers: IProductVisualiser[];
      pages: PageItem[];
      connectedPages: PageItem[];
    }>
  >();
  const { collectionVisualiser, productVisualisers, pages, connectedPages } =
    data;
  const [editedData, setEditedData] = useState<ICollectionVisualiser | null>(
    null,
  );

  const [state, setState] = useState<{
    modalVisibility: boolean;
    error?: string;
    queryValue: string | undefined;
    connectedItems: PageItem[];
  }>({
    modalVisibility: false,
    error: undefined,
    queryValue: undefined,
    connectedItems: connectedPages,
  });

  useEffect(() => {
    if (collectionVisualiser) {
      setEditedData(collectionVisualiser as ICollectionVisualiser);
    }
  }, [collectionVisualiser]);

  const handleDataChange = useCallback((value: unknown, fieldName: string) => {
    setEditedData((prev) => {
      if (!prev) return prev;
      return { ...prev, [fieldName]: value } as ICollectionVisualiser;
    });
  }, []);

  const handleChange = useCallback((value: unknown, fieldName: string) => {
    setState((prev) => {
      if (!prev) return prev;
      return { ...prev, [fieldName]: value };
    });
  }, []);

  const handleSubmit = useCallback(
    (status: StatusType) => {
      if (!editedData) return;
      const formData = new FormData();
      const { name, productVisualisers } = editedData;

      if (name.trim() === "") {
        handleChange("Name is required!", "error");
        setTimeout(() => handleChange(undefined, "error"), 3000);
        return;
      }

      formData.append("name", name);
      formData.append("status", status);
      formData.append(
        "previousVisualisers",
        JSON.stringify(
          collectionVisualiser.productVisualisers.map(
            (item) => (item as any).productVisualiserId,
          ),
        ),
      );
      formData.append(
        "updatedVisualisers",
        JSON.stringify(
          productVisualisers.map(
            (item) => (item as any).productVisualiserId ?? item.id,
          ),
        ),
      );
      formData.append("selectedItems", JSON.stringify(state.connectedItems));
      submit(formData, { method: "post" });
    },
    [
      collectionVisualiser.productVisualisers,
      state.connectedItems,
      editedData,
      handleChange,
      submit,
    ],
  );

  const handleDelete = useCallback(() => {
    const formData = new FormData();
    formData.append("formAction", "delete-visualiser");
    submit(formData, { method: "post" });
  }, [submit]);

  const sectionOneMarkup = () => (
    <BlockStack gap={"1000"}>
      <CustomTextfield
        label="Name"
        currentValue={editedData?.name as string}
        onChange={(value) => handleDataChange(value, "name")}
        error={state.error ?? undefined}
        insideCard
      />
      <ConnectedVisualisers
        visualisers={productVisualisers as IProductVisualiser[]}
        connectedVisualisers={
          (editedData?.productVisualisers as any[])
            ?.map((pv) => {
              return productVisualisers.find((v) => {
                return v.id === (pv.productVisualiserId ?? pv.id);
              });
            })
            .filter(Boolean) as IProductVisualiser[]
        }
        isSubmitting={isSubmitting}
        onSave={(items) => {
          handleDataChange(items, "productVisualisers");
        }}
        onRemove={(id) =>
          handleDataChange(
            editedData?.productVisualisers.filter(
              (visualiser) =>
                (visualiser.id ?? (visualiser as any).productVisualiserId) !==
                Number(id),
            ),
            "productVisualisers",
          )
        }
      />
      <ConnectedPages
        pages={pages}
        connectedPages={state.connectedItems}
        isSubmitting={false}
        query={{
          value: state.queryValue,
          onChange: (value) => handleChange(value, "queryValue"),
        }}
        action={{
          onRemove: (id) =>
            handleChange(
              state.connectedItems.filter((item) => item.id !== id),
              "connectedItems",
            ),
          onSave: (items) =>
            handleChange(items as PageItem[], "connectedItems"),
        }}
      />
    </BlockStack>
  );

  const sectionTwoMarkup = () => (
    <BlockStack gap={"1000"}>
      <StatusPreview
        options={Object.values(StatusType).filter(
          (status) => status !== StatusType.Disabled,
        )}
        currentValue={editedData?.status as StatusType}
        onChange={(value) => handleDataChange(value, "status")}
      />
      <VisualiserPreview
        visualisers={
          Array.isArray(editedData?.productVisualisers) &&
          editedData?.productVisualisers.length > 0
            ? editedData?.productVisualisers
                .map((connected) => {
                  return productVisualisers.find(
                    (vis) =>
                      vis.id ===
                      (connected.id ?? (connected as any).productVisualiserId),
                  );
                })
                .filter(
                  (vis): vis is IProductVisualiser =>
                    vis !== undefined && vis.status === StatusType.Active,
                )
            : []
        }
      />
    </BlockStack>
  );

  const actions = {
    back: {
      content: "Back to Visualisers",
      url: "/app/collection-visualisers",
    },
    primary: {
      content: "Save",
      accessibilityLabel: "Save action label",
      onAction: () => handleSubmit(editedData?.status ?? StatusType.Active),
      loading: isSubmitting,
    },
    secondary: {
      header: [
        {
          content: "Discard",
          accessibilityLabel: "Discard action label",
          onAction: () => navigate("/app/collection-visualisers"),
          loading: isSubmitting,
        },
      ],
      footer: [
        {
          content: "Archive Collection Visualizer",
          accessibilityLabel: "Archive action label",
          onAction: () => handleSubmit(StatusType.Archived),
          loading: isSubmitting,
        },
        {
          content: "Delete Collection Visualizer",
          destructive: true,
          accessibilityLabel: "Delete action label",
          onAction: () => handleChange(true, "modalVisibility"),
          loading: isSubmitting,
        },
      ],
    },
  };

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
          subtitle:
            "Are you sure you want to delete this visualiser? This action cannot be undone.",
        }}
        modal={{
          open: state.modalVisibility,
          setModal: (value) => handleChange(value, "modalVisibility"),
        }}
        actions={{
          primary: {
            tone: ToneValue.Critical,
            content: "Delete",
            onAction: () => handleDelete(),
          },
        }}
      />
      <TitleBar title={editedData?.name} />
      <FormLayout>
        {editedData && (
          <Layout>
            <Layout.Section>{sectionOneMarkup()}</Layout.Section>
            <Layout.Section variant="oneThird">
              {sectionTwoMarkup()}
            </Layout.Section>
          </Layout>
        )}
        <PageActions
          primaryAction={actions.primary}
          secondaryActions={actions.secondary.footer}
        />
      </FormLayout>
    </Page>
  );
}
