import { useEffect } from "react";
import { useLoaderData } from "@remix-run/react";
import { Page } from "@shopify/polaris";
import { CustomTable } from "app/components";
import { getAllCollectionVisualisers } from "app/api";
import { authenticate } from "app/shopify.server";
import {
  prepareFailedResponse,
  prepareSuccessResponse,
  resolveAll,
} from "app/utils";

// Types
import type { ICollectionVisualiser } from "app/models";
import type { ResponsePayload } from "app/utils";
import type { LoaderFunctionArgs } from "@remix-run/node";

export const loader = async ({ request }: LoaderFunctionArgs) => {
  try {
    const { session } = await authenticate.admin(request);
    const [response] = await resolveAll([
      getAllCollectionVisualisers(session.shop),
    ]);
    if (response.error) throw new Error(response.error);
    return prepareSuccessResponse(
      { visualisers: response.data },
      "Fetched Collection Visualisers Data Successfully",
    );
  } catch (error) {
    return prepareFailedResponse(
      error,
      "Failed to Fetch Collection Visualisers Data",
    );
  }
};

export default function CollectionVisualisersRoute() {
  const { data, error, message } =
    useLoaderData<ResponsePayload<{ visualisers: ICollectionVisualiser[] }>>();
  const { visualisers } = data;

  const actions = {
    primary: {
      content: "Create New Collection Visualiser",
      accessibilityLabel: "Create New Collection Visualiser action label",
      url: "/app/create-collection-visualiser",
    },
    cancel: {
      onAction: () => {},
      disabled: false,
      loading: false,
    },
  };

  useEffect(() => {
    if (error && message) {
      shopify.toast.show(message);
    }
  }, [error, message]);

  return (
    <Page
      fullWidth
      title="3D & AR Collection Visualisers"
      primaryAction={actions.primary}
    >
      <CustomTable
        includeFilters
        data={visualisers}
        resourceName={{
          singular: "collection visualiser",
          plural: "collection visualisers",
        }}
        columns={[
          { title: "Linked Product Visualisers", key: "productVisualisers" },
          { title: "Linked Pages / Products", key: "pages" },
        ]}
        renderers={{
          productVisualisers: (value: any[]) =>
            Array.isArray(value) ? value.length : "-",
          pages: (value: any[]) => (Array.isArray(value) ? value.length : "-"),
        }}
        primaryRoute={"collection-visualiser"}
        actions={actions}
      />
    </Page>
  );
}
