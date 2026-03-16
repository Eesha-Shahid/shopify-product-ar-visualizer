import { useEffect, useState } from "react";
import {
  useLoaderData,
  useNavigate,
  useRouteLoaderData,
  LoaderFunctionArgs,
} from "react-router";
import {
  CustomEmptyState,
  CustomTabs,
  InlineBanner,
  PageLayout,
  Typography,
} from "app/components";
import {
  prepareFailedResponse,
  resolveAll,
  capitalize,
  getToneForLabel,
  getVisualiserSkuLimit,
} from "app/utils";
import { getProductVisualisers } from "app/api";
import { ToneValue, StatusType } from "app/constants/enums";
import { authenticate } from "app/shopify.server";
import { tableLabels } from "app/constants";

// Types
import type { IProductVisualiser, IRootData } from "app/models";

export const loader = async ({ request }: LoaderFunctionArgs) => {
  try {
    const { session } = await authenticate.admin(request);
    const [response] = await resolveAll([getProductVisualisers(session.shop)]);
    if (response.error) throw new Error(response.error);
    return { visualisers: response.data };
  } catch (error) {
    return prepareFailedResponse(
      error,
      "Failed to Fetch Product Visualisers Data",
    );
  }
};

export default function ProductVisualisersRoute() {
  const navigate = useNavigate();
  const { currentPlan } = useRouteLoaderData("routes/app") as IRootData;
  const [modalVisibility, setModalVisibility] = useState<boolean>(false);
  const { visualisers } = useLoaderData<{
    visualisers: IProductVisualiser[];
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

  useEffect(() => {
    if (modalVisibility) {
      const openBtn = document.getElementById(
        "open-error-modal",
      ) as HTMLButtonElement | null;
      openBtn?.click();
    }
  }, [modalVisibility]);

  const renderModal = () => (
    <>
      <div style={{ display: "none" }}>
        <s-button
          id="open-error-modal"
          commandFor="error-modal"
          command="--show"
        />
      </div>
      <s-modal
        id="error-modal"
        heading="Maximum Visualisers Limit Reached"
        onHide={() => setModalVisibility(false)}
      >
        <InlineBanner
          message={
            <s-stack>
              <Typography
                type="paragraph"
                size="sm"
                text="You have reached the limit of product visualisers for your current plan."
              />
              <Typography
                type="paragraph"
                size="sm"
                text={
                  <>
                    If you need more visualisers, please consider {""}
                    <s-link href="/app/plans">upgrading your plan</s-link>.
                  </>
                }
              />
            </s-stack>
          }
          tone={ToneValue.Critical}
        />
      </s-modal>
    </>
  );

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
          <s-table-header>Linked Products</s-table-header>
        </s-table-header-row>

        <s-table-body>
          {filteredVisualisers.map((visualiser) => {
            const rowDelegateId = `product-visualiser-${visualiser.id}-link`;
            return (
              <s-table-row key={visualiser.id} clickDelegate={rowDelegateId}>
                <s-table-cell>
                  <s-link
                    id={rowDelegateId}
                    href={`/app/product-visualiser/${visualiser.id}`}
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
                  {visualiser.connectedProducts.length}
                </s-table-cell>
              </s-table-row>
            );
          })}
        </s-table-body>
      </s-table>
      {filteredVisualisers.length === 0 && (
        <CustomEmptyState
          keyword="product visualisers"
          message="Try adjusting the filters or create a new product visualiser."
        />
      )}
    </s-section>
  );

  const actions = {
    primary: {
      content: "Create New Product Visualiser",
      accessibilityLabel: "Create New Product Visualiser",
      onClick: () => {
        const skuLimit = currentPlan ? getVisualiserSkuLimit(currentPlan) : 1;
        if (skuLimit && skuLimit !== -1 && visualisers.length >= skuLimit) {
          setModalVisibility(true);
          return;
        }
        navigate("/app/create-product-visualiser");
      },
    },
  };

  return (
    <PageLayout
      title="3D & AR Product Visualisers"
      primaryAction={actions.primary}
    >
      {renderModal()}
      {renderTable()}
    </PageLayout>
  );
}
