import { useCallback, useEffect, useMemo, useState } from "react";
import { redirect, useFetcher, useLoaderData } from "@remix-run/react";
import { Modal, TitleBar } from "@shopify/app-bridge-react";
import {
  BlockStack,
  Box,
  InlineStack,
  Text,
  Page,
  ResourceItem,
  ResourceList,
  TextField,
  Thumbnail,
  Button,
  Divider,
} from "@shopify/polaris";

import {
  disableProductVisualisers,
  getProductVisualisers,
} from "app/api/product-visualiser.server";

import {
  CustomConfiguratorForm,
  CustomInlineError,
  InlineBanner,
  PricingCard,
} from "app/components";

import {
  getFileUrl,
  getVisualiserSkuLimit,
  prepareFailedResponse,
  prepareSuccessResponse,
  resolveAll
} from "app/utils";

import { planDetails } from "app/constants";
import { PlanType, ToneValue } from "app/constants/enums";
import { authenticate } from "app/shopify.server";
import { cancelSubscription } from "app/api/subscription.server";
import { HttpError } from "app/utils/error";

// Types
import type { ActionFunctionArgs, LoaderFunctionArgs } from "@remix-run/node";
import type { ConfiguratorFormType, IProductVisualiser } from "app/models";
import type { ResponsePayload } from 'app/utils';
import { sendCustomConfiguratorEmail } from "app/api";

export const loader = async ({ request }: LoaderFunctionArgs) => {
  try {
    const { session, billing } = await authenticate.admin(request);
    const billingRes = await billing.check();
    const { appSubscriptions } = billingRes;
    const [ productVisualisers ] = await resolveAll([ getProductVisualisers(session.shop) ]);
    return prepareSuccessResponse({
        currentPlan:
          appSubscriptions.length > 0 ? appSubscriptions[0].name : null,
        productVisualisers: productVisualisers.data,
      },
      "Fetched Plans Data Successfully",
    );
  } catch (error) {
    prepareFailedResponse(error, "Failed to Fetch Plans Data");
  }
};

export const action = async ({ request }: ActionFunctionArgs) => {
  const { billing, session } = await authenticate.admin(request);
  const formData = Object.fromEntries(await request.formData());
  const { formAction, ...data } = formData;
  try {
    switch (formAction) {
      case "custom-configurator-request":
        const [ response ] = await resolveAll([
          sendCustomConfiguratorEmail({
            ...(data as unknown as ConfiguratorFormType),
            shop: `https://${session.shop}`,
          })
        ])
        if (response.error) throw new Error(response.error);
      case "change-plan": {
        const selectedPlan = data.plan as PlanType;
        const selectedIds = JSON.parse(data.selectedItems as string) as number[];
  
        if (!selectedPlan || !Object.values(PlanType).includes(selectedPlan)) {
          throw new HttpError("Invalid Plan Selected", 400)
        }
  
        if (selectedPlan === PlanType.STARTER_PLAN) {
          await Promise.all([
            disableProductVisualisers(session.shop, selectedIds),
            cancelSubscription(billing)
          ])
          return redirect("/app/plans")
        }
  
        const shop = session.shop.replace(".myshopify.com", "");
        await Promise.all([
          disableProductVisualisers(session.shop, selectedIds),
          billing.request({
            plan: selectedPlan,
            isTest: true,
            returnUrl: `https://admin.shopify.com/store/${shop}/apps/product-ar-visualizer/app/plans`,
          })
        ])
        return prepareSuccessResponse(null, "Plan Updated Successfully");
      }
      default:
        throw new HttpError("Invalid Form Action", 400);
    }
  } catch (error) {
    if (error instanceof HttpError) {
      return prepareFailedResponse(error.message, null, error.status);
    }
    switch (formAction) {
      case "custom-configurator-request":
        return prepareFailedResponse(error, "Failed to Send Configurator Request");
      case "change-plan":
        return prepareFailedResponse(error, "Failed to Change Plan");
      default:
        return prepareFailedResponse(error, "Invalid Form Action");
    }
  }

};

export default function Plans() {
  const fetcher = useFetcher<typeof action>();
  const { data } = useLoaderData<
    ResponsePayload<{
      currentPlan: string | null;
      productVisualisers: IProductVisualiser[];
    }>
  >();
  const { currentPlan, productVisualisers } = data;
  const initialModalState = useMemo(
    () => ({
      isOpen: false,
      query: "",
      selectedItems: [],
      selectedPlan: undefined,
      skuLimit: 0,
      filteredVisualisers: [],
      error: undefined,
    }),
    [],
  );

  const [modal, setModal] = useState<{
    isOpen: boolean;
    query: string;
    selectedItems: IProductVisualiser[];
    selectedPlan?: PlanType;
    skuLimit: number;
    filteredVisualisers: IProductVisualiser[];
    error: string | undefined;
  }>(initialModalState);

  const handleChange = useCallback((value: unknown, fieldName: string) => {
    setModal((prev) => ({ ...prev, [fieldName]: value }));
  }, []);

  const handleReset = useCallback(() => {
    setModal(initialModalState);
  }, []);

  const onSave = useCallback(
    (
      selectedItems: IProductVisualiser[],
      selectedPlan: PlanType,
      skuLimit: number,
    ) => {
      const totalVisualisers = modal.filteredVisualisers.length;
      const remaining = totalVisualisers - selectedItems.length;
      if (remaining > skuLimit && skuLimit !== -1) {
        const error = `You need to remove at least ${remaining - skuLimit} more ${remaining - skuLimit > 1 ? "visualisers" : "visualiser"} to proceed.`;
        handleChange(error, "error");
        setTimeout(() => {
          handleChange(undefined, "error");
        }, 3000);
        return;
      }

      const formData = new FormData();
      formData.append("formAction", `change-plan`);
      formData.append("plan", selectedPlan as PlanType);
      formData.append(
        "selectedItems",
        JSON.stringify(selectedItems.map((item) => item.id)),
      );
      fetcher.submit(formData, {
        method: "POST",
      });
      handleReset();
    },
    [],
  );

  useEffect(() => {
    if (productVisualisers) {
      const filteredVisualisers = (
        productVisualisers as IProductVisualiser[]
      ).filter(
        (visualiser) =>
          modal.query.trim() === "" ||
          visualiser.name.toLowerCase().includes(modal.query.toLowerCase()),
      );
      handleChange(filteredVisualisers, "filteredVisualisers");
    }
  }, [handleReset, handleChange, modal.query, productVisualisers]);

  const renderPlans = () => {
    return (
      <InlineStack gap="600" align="center" blockAlign="start">
        {Object.values(PlanType).map((plan) => {
          const details = planDetails[plan];
          const isSelected =
            (plan === PlanType.STARTER_PLAN && !currentPlan) ||
            currentPlan === plan;

          return (
            <PricingCard
              key={plan}
              title={plan}
              featuredText={details.featuredText}
              features={details.features}
              price={details.price.toString()}
              frequency={details.frequency}
              button={{
                content: isSelected ? "Current Plan" : "Select Plan",
                props: {
                  variant: isSelected ? "secondary" : "primary",
                  disabled: isSelected,
                  onClick: () => {
                    const skuLimit = Number(getVisualiserSkuLimit(plan));
                    handleChange(skuLimit, "skuLimit");
                    handleChange(plan as PlanType, "selectedPlan");
                    if (
                      modal.filteredVisualisers.length > skuLimit &&
                      skuLimit !== -1
                    ) {
                      handleChange(true, "isOpen");
                    } else {
                      handleChange(modal.filteredVisualisers, "selectedItems");
                      onSave([], plan as PlanType, skuLimit);
                    }
                  },
                },
              }}
            />
          );
        })}
      </InlineStack>
    );
  };

  const renderProductvisualisers = () => {
    return (
      <ResourceList
        selectable
        resourceName={{ singular: "product", plural: "products" }}
        items={modal.filteredVisualisers}
        renderItem={(item, _id, index) => {
          const { id, thumbnailFile, name } = item;

          return (
            <ResourceItem
              id={id.toString()}
              onClick={() => {}}
              accessibilityLabel={`View details for ${name}`}
            >
              <InlineStack gap="500" blockAlign="center">
                <Thumbnail
                  size="small"
                  alt={name}
                  source={getFileUrl(thumbnailFile) as string}
                />
                <Text variant="bodyMd" fontWeight="bold" as="h3">
                  {name}
                </Text>
              </InlineStack>
              {index === modal.filteredVisualisers.length - 1 && <Divider />}
            </ResourceItem>
          );
        }}
        selectedItems={modal.selectedItems.map((item) => String(item.id))}
        onSelectionChange={(newSelectedItems) => {
          let selectedItems: string[] = [];
          if (Array.isArray(newSelectedItems)) {
            selectedItems = newSelectedItems.map((item: number | string) =>
              String(item),
            );
          } else if (newSelectedItems === "All") {
            selectedItems = (productVisualisers as IProductVisualiser[]).map(
              (product) => product.id.toString(),
            );
          }
          const data = (productVisualisers as IProductVisualiser[]).filter(
            (product) => selectedItems.includes(product.id.toString()),
          );
          handleChange(data, "selectedItems");
        }}
        resolveItemId={(item) => String(item.id)}
      />
    );
  };

  const renderModal = () => {
    return (
      <Modal open={modal.isOpen} onHide={() => handleReset()}>
        <TitleBar title={"Remove Product Visualisers"} />
        <div
          style={{ height: "600px", display: "flex", flexDirection: "column" }}
        >
          <div style={{ flex: 1, overflowY: "auto" }}>
            <BlockStack gap="400">
              <Box paddingInline="400" paddingBlockStart="400">
                <BlockStack gap="400">
                  <InlineBanner
                    tone={ToneValue.Critical}
                    message={`${modal.selectedPlan} supports only ${modal.skuLimit} product ${modal.skuLimit === 1 ? "visualiser" : "visualisers"}. Please select the visualisers you want to remove. Keep in mind, once removed, they will be permanently deleted and cannot be recovered.`}
                  />
                  <Box width="70%">
                    <BlockStack gap="200">
                      <TextField
                        label="Search"
                        labelHidden
                        placeholder="Search product visualisers"
                        value={modal.query}
                        onChange={(value: string) =>
                          handleChange(value, "query")
                        }
                        autoComplete="off"
                      />
                      <CustomInlineError error={modal.error} />
                    </BlockStack>
                  </Box>
                </BlockStack>
              </Box>
              {renderProductvisualisers()}
            </BlockStack>
          </div>
        </div>
        <Box paddingBlock={"400"} paddingInline="400">
          <InlineStack align="end" gap="400">
            <Button onClick={() => handleReset()}>Cancel</Button>
            <Button
              loading={fetcher.state === "submitting"}
              onClick={() =>
                onSave(
                  modal.selectedItems,
                  modal.selectedPlan as PlanType,
                  modal.skuLimit,
                )
              }
              variant="primary"
            >
              Remove
            </Button>
          </InlineStack>
        </Box>
      </Modal>
    );
  };

  return (
    <Page fullWidth title="Plans">
      {renderModal()}
      <Box paddingBlockEnd={"1000"}>
        <BlockStack gap={"800"}>
          {renderPlans()}
          <CustomConfiguratorForm />
        </BlockStack>
      </Box>
    </Page>
  );
}
