import { useState } from "react";
import { useLoaderData } from "react-router";
import { getAllCollectionVisualisers } from "app/api";
import { authenticate } from "app/shopify.server";
import {
  prepareFailedResponse,
  resolveAll,
  capitalize,
  getToneForLabel,
} from "app/utils";
import { CustomEmptyState, CustomTabs, PageLayout } from "app/components";
import { tableLabels } from "app/constants";
import { StatusType, ToneValue } from "app/constants/enums";

// Types
import type { ICollectionVisualiser } from "app/models";
import type { LoaderFunctionArgs } from "react-router";

export const loader = async ({ request }: LoaderFunctionArgs) => {
  try {
    const { session } = await authenticate.admin(request);
    const [response] = await resolveAll([
      getAllCollectionVisualisers(session.shop),
    ]);
    if (response.error) throw new Error(response.error);
    return { visualisers: response.data };
  } catch (error) {
    return prepareFailedResponse(
      error,
      "Failed to Fetch Collection Visualisers Data",
    );
  }
};

export default function CollectionVisualisersRoute() {
  const { visualisers } = useLoaderData<{
    visualisers: ICollectionVisualiser[];
  }>();
  const [filterValue, setFilterValue] =
    useState<keyof typeof tableLabels>("ALL");

  // FILTERING
  const filteredVisualisers = [...visualisers].filter((v) => {
    if (filterValue === "ALL") return true;
    if (filterValue === "ACTIVE") return v.status === StatusType.Active;
    if (filterValue === "DRAFT") return v.status === StatusType.Draft;
    if (filterValue === "ARCHIVED") return v.status === StatusType.Archived;
    return true;
  });

  const renderTable = () => (
    <s-section padding="none">
      <s-table>
        <s-grid slot="filters" gap="small-200" gridTemplateColumns="1fr auto">
          <CustomTabs
            interestFor="table"
            currentValue={filterValue}
            onChange={(value) =>
              setFilterValue(value as keyof typeof tableLabels)
            }
            options={Object.entries(tableLabels).map(([key, item]) => ({
              label: capitalize(item.label),
              value: key,
            }))}
          />
        </s-grid>

        {/* Table Headers */}
        <s-table-header-row>
          <s-table-header listSlot="primary">Name</s-table-header>
          <s-table-header>Status</s-table-header>
          <s-table-header>Linked Product Visualisers</s-table-header>
          <s-table-header>Linked Pages / Products</s-table-header>
        </s-table-header-row>

        <s-table-body>
          {filteredVisualisers.map((visualiser) => {
            const rowDelegateId = `collection-visualiser-${visualiser.id}-link`;
            return (
              <s-table-row key={visualiser.id} clickDelegate={rowDelegateId}>
                <s-table-cell>
                  <s-link
                    id={rowDelegateId}
                    href={`/app/collection-visualiser/${visualiser.id}`}
                    tone="neutral"
                  >
                    <s-text>{visualiser.name}</s-text>
                  </s-link>
                </s-table-cell>
                <s-table-cell>
                  <s-badge
                    color="base"
                    tone={
                      (getToneForLabel(
                        visualiser.status as string,
                      ) as `${ToneValue}`) ?? "info"
                    }
                  >
                    {capitalize(visualiser.status)}
                  </s-badge>
                </s-table-cell>
                <s-table-cell>
                  {visualiser.productVisualisers.length}
                </s-table-cell>
                <s-table-cell>{visualiser.pages?.length}</s-table-cell>
              </s-table-row>
            );
          })}
        </s-table-body>
      </s-table>
      {filteredVisualisers.length === 0 && (
        <CustomEmptyState
          keyword="collection visualisers"
          message="Try adjusting the filters or create a new collection visualiser."
        />
      )}
    </s-section>
  );

  const actions = {
    primary: {
      content: "Create New Collection Visualiser",
      accessibilityLabel: "Create New Collection Visualiser",
      href: "/app/create-collection-visualiser",
    },
  };

  return (
    <PageLayout title="Collection Visualisers" primaryAction={actions.primary}>
      {renderTable()}
    </PageLayout>
  );
}
