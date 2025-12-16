import { useEffect, useState } from "react";

import {
  useLoaderData,
  useNavigate,
  useRouteLoaderData,
} from "@remix-run/react";

import { Page, Text, Link, Box } from "@shopify/polaris";

import { CustomModal, InlineBanner, CustomTable } from "app/components";

import {
  getVisualiserSkuLimit,
  prepareFailedResponse,
  prepareSuccessResponse,
  resolveAll,
} from "app/utils";
import { getProductVisualisers } from "app/api";
import { ToneValue } from "app/constants/enums";
import { authenticate } from "app/shopify.server";

// Types
import type { IProductVisualiser, IRootData } from "app/models";
import type { ResponsePayload } from 'app/utils';
import type { LoaderFunctionArgs } from "@remix-run/node";

export const loader = async({ request }: LoaderFunctionArgs) => {
  try {
    const { session } = await authenticate.admin(request);
    const [ response ] = await resolveAll([getProductVisualisers(session.shop)]);
    if (response.error) throw new Error(response.error);
    return prepareSuccessResponse(
      { visualisers: response.data },
      "Fetched Product Visualisers Data Successfully",
    );
  } catch (error) {
    return prepareFailedResponse(
      error,
      "Failed to Fetch Product Visualisers Data",
    );
  }
}

export default function ProductVisualisersList() {
  const navigate = useNavigate();
  const { currentPlan } = useRouteLoaderData("routes/app") as IRootData;
  const { data } = useLoaderData<ResponsePayload<{ visualisers: IProductVisualiser[] }>>();
  const { visualisers } = data;
  const [modalVisibility, setModalVisibility] = useState<boolean>(false);

  const actions = {
    primary: {
      content: "Create New Product Visualiser",
      accessibilityLabel: "Create New Product Visualiser action label",
      onAction: () => {
        const skuLimit = currentPlan ? getVisualiserSkuLimit(currentPlan) : 1;
        if (skuLimit && skuLimit !== -1 && visualisers.length >= skuLimit) {
          setModalVisibility(true);
          return;
        }
        navigate("/app/create-product-visualiser");
      },
    },
    cancel: {
      onAction: () => {},
      disabled: false,
      loading: false,
    },
  };

  const renderModal = () => {
    return (
      <CustomModal
        content={{
          title: "Maximum Visualisers Limit Reached",
        }}
        modal={{
          open: modalVisibility,
          setModal: () => setModalVisibility(false),
        }}
      >
        <Box paddingInline="400" paddingBlockStart="400">
          <InlineBanner
            message={`You have reached the limit of product visualisers for your current plan.`}
            tone={ToneValue.Critical}
          >
            <Text variant="bodyMd" as="p">
              If you need more visualisers, please consider {""}
              <Link removeUnderline url="/app/plans">
                upgrading your plan
              </Link>
              .
            </Text>
          </InlineBanner>
        </Box>
      </CustomModal>
    );
  };

  const renderTable = () => (
    <CustomTable
      includeFilters
      data={visualisers}
      resourceName={{
        singular: "product visualiser",
        plural: "product visualisers",
      }}
      columns={[{ title: "Linked Products", key: "connectedProducts" }]}
      renderers={{
        connectedProducts: (value: any[]) =>
          Array.isArray(value) ? value.length : "-",
      }}
      primaryRoute={"product-visualiser"}
      actions={actions}
    />
  );

  return (
    <Page
      fullWidth
      title="3D & AR Product Visualisers"
      primaryAction={actions.primary}
    >
      {renderModal()}
      {renderTable()}
    </Page>
  );
}
