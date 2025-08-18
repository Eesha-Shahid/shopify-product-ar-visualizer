import { useLoaderData } from "@remix-run/react";
import { Page } from "@shopify/polaris";
import { CustomTable } from "app/components";
import { getAllCollectionVisualisers } from "app/api";
import { ICollectionVisualiser } from "app/models";
import {
  prepareFailedResponse,
  prepareSuccessResponse,
  resolveAll,
  ResponsePayload,
} from "app/utils";
import { useEffect } from "react";

export const loader = async() => {
  try {
    const [ visualisers ] = await resolveAll([ getAllCollectionVisualisers() ]);
    if (visualisers.error) {
      throw new Error(visualisers.error)
    }
    return prepareSuccessResponse(
      { visualisers: visualisers.data },
      "Fetched Collection Visualisers Data Successfully",
    );
  } catch (error) {
    return prepareFailedResponse(
      error,
      "Failed to Fetch Collection Visualisers Data",
    );
  }
}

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
      shopify.toast.show(message)
    }
  }, [error])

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
          pages: (value: any[]) => 
            Array.isArray(value) ? value.length : "-",
        }}
        primaryRoute={"collection-visualiser"}
        actions={actions}
      />
    </Page>
  );
}
