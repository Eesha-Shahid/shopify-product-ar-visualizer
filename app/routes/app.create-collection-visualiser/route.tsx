import { useCallback, useState } from "react";
import {
  useNavigation,
  useNavigate,
  useSubmit,
  Form as RemixForm,
  useLoaderData,
  redirect,
} from "@remix-run/react";

import {
  BlockStack,
  Divider,
  FormLayout,
  Layout,
  Page,
  PageActions,
} from "@shopify/polaris";

import {
  ConnectedPages,
  ConnectedVisualisers,
  CustomTextfield,
  StatusPreview,
  VisualiserPreview,
} from "app/components";

import {
  createCollectionVisualier,
  getProductVisualisers,
  getAllPages,
  updateConnectedPages,
} from "app/api";

import {
  prepareFailedResponse,
  prepareSuccessResponse,
  resolveAll,
} from "app/utils";

import { StatusType } from "app/constants/enums";

// Types
import type { IProductVisualiser } from "app/models";
import type {
  ActionFunction,
  ActionFunctionArgs,
  LoaderFunction,
  LoaderFunctionArgs,
} from "@remix-run/node";
import type { PageItem } from "app/components/collection-visualiser/connectedPages";
import type { ResponsePayload } from "app/utils";
import { authenticate } from "app/shopify.server";

export const loader: LoaderFunction = async ({
  request,
}: LoaderFunctionArgs) => {
  try {
    const { session } = await authenticate.admin(request);
    const [visualisersResponse, pagesResponse] = await resolveAll([
      getProductVisualisers(session.shop),
      getAllPages(request, session.shop),
    ]);
    if (visualisersResponse.error) throw new Error(visualisersResponse.error);
    if (pagesResponse.error) throw new Error(pagesResponse.error);
    return prepareSuccessResponse(
      {
        productVisualisers: visualisersResponse.data,
        pages: pagesResponse.data,
      },
      "Fetched Create Collection Visualiser Data Successfully",
    );
  } catch (error) {
    return prepareFailedResponse(
      error,
      "Failed to Fetch Create Collection Visualiser Data",
    );
  }
};

export const action: ActionFunction = async ({
  request,
}: ActionFunctionArgs) => {
  const { session } = await authenticate.admin(request);
  const formData = Object.fromEntries(await request.formData());
  try {
    const [visualiserResponse] = await resolveAll([
      createCollectionVisualier(
        {
          name: formData.name as string,
          shop: session.shop,
          status: formData.status as StatusType,
        },
        JSON.parse(formData.connectedVisualisers as string) as number[],
      ),
    ]);
    if (visualiserResponse.error) throw new Error(visualiserResponse.error);
    const selectedItemsRaw = formData.selectedItems;
    const selectedItems = selectedItemsRaw
      ? (JSON.parse(selectedItemsRaw as string) as PageItem[])
      : [];
    const [updateResponse] = await resolveAll([
      updateConnectedPages(
        session.shop,
        visualiserResponse.data.id,
        selectedItems,
      )
    ]);
    if (updateResponse.error) throw new Error(updateResponse.error);
    return redirect("/app/collection-visualisers");
  } catch (error) {
    return prepareFailedResponse(
      error,
      "Failed to Update Collection Visualiser",
    );
  }
};

const CreateCollectionVisualiser = () => {
  const { data } = useLoaderData<
    ResponsePayload<{
      productVisualisers: IProductVisualiser[];
      pages: PageItem[];
    }>
  >();

  const { productVisualisers, pages } = data;

  const navigation = useNavigation();
  const navigate = useNavigate();
  const submit = useSubmit();
  const isSubmitting = navigation.state === "submitting";

  const [state, setState] = useState<{
    name: string;
    status: StatusType;
    connectedVisualisers: { id: number }[];
    connectedItems: PageItem[];
    queryValue: string | undefined;
    error?: string;
  }>({
    name: "",
    status: StatusType.Active,
    connectedVisualisers: [],
    connectedItems: [],
    queryValue: undefined,
    error: undefined,
  });

  const handleChange = useCallback((value: unknown, fieldName: string) => {
    setState((prev) => ({ ...prev, [fieldName]: value }));
  }, []);

  const handleSubmit = useCallback(
    (status: StatusType) => {
      const { name, connectedVisualisers, connectedItems } = state;
      const formData = new FormData();
      formData.append("name", name);

      if (state.name.trim() === "") {
        handleChange("Name is required!", "error");
      }

      formData.append("status", status);
      formData.append(
        "connectedVisualisers",
        JSON.stringify(connectedVisualisers.map(({ id }) => id)),
      );
      formData.append("selectedItems", JSON.stringify(connectedItems));
      submit(formData, { method: "post" });
    },
    [state, handleChange, submit],
  );

  const actions = {
    back: {
      content: "Back to Visualisers",
      url: "/app/collection-visualisers",
    },
    primary: {
      content: "Save",
      accessibilityLabel: "Save action label",
      onAction: () => handleSubmit(state.status),
      loading: isSubmitting,
    },
    secondary: {
      header: [
        {
          content: "Discard",
          accessibilityLabel: "Discard action label",
          onAction: () => navigate("/app/product-visualisers"),
          loading: isSubmitting,
        },
      ],
      footer: [
        {
          content: "Archive Product Visualizer",
          accessibilityLabel: "Archive action label",
          onAction: () => handleSubmit(StatusType.Archived),
          loading: isSubmitting,
        },
      ],
    },
  };

  const sectionOneMarkup = () => (
    <BlockStack gap={"1000"}>
      <CustomTextfield
        label="Name"
        currentValue={state.name}
        onChange={(value) => handleChange(value, "name")}
        error={state.error ?? undefined}
        insideCard
      />
      <ConnectedVisualisers
        visualisers={productVisualisers as IProductVisualiser[]}
        connectedVisualisers={
          state.connectedVisualisers as IProductVisualiser[]
        }
        isSubmitting={isSubmitting}
        onSave={(items) => {
          handleChange(items, "connectedVisualisers");
        }}
        onRemove={(id) =>
          handleChange(
            state.connectedVisualisers.filter(
              (visualiser) => visualiser.id !== Number(id),
            ),
            "connectedVisualisers",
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
        currentValue={state.status}
        onChange={(value) => handleChange(value, "status")}
      />
      <VisualiserPreview
        visualisers={
          Array.isArray(state.connectedVisualisers) &&
          state.connectedVisualisers.length > 0
            ? state.connectedVisualisers
                .map((connected) =>
                  productVisualisers.find((vis) => vis.id === connected.id),
                )
                .filter(
                  (vis): vis is IProductVisualiser =>
                    vis !== undefined && vis.status === StatusType.Active,
                )
            : []
        }
      />
    </BlockStack>
  );

  return (
    <Page
      fullWidth
      title="Create New Visualiser"
      backAction={actions.back}
      primaryAction={actions.primary}
      secondaryActions={actions.secondary.header}
    >
      <Divider />
      <RemixForm method="post">
        <FormLayout>
          <Layout>
            <Layout.Section>{sectionOneMarkup()}</Layout.Section>
            <Layout.Section variant="oneThird">
              {sectionTwoMarkup()}
            </Layout.Section>
          </Layout>
          <PageActions
            primaryAction={actions.primary}
            secondaryActions={actions.secondary.footer}
          />
        </FormLayout>
      </RemixForm>
    </Page>
  );
};

export default CreateCollectionVisualiser;
