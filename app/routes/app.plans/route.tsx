import { useCallback, useEffect, useMemo, useState } from "react";
import { useFetcher, useLoaderData } from "react-router";

import {
  disableProductVisualisers,
  getProductVisualisers,
  cancelSubscription,
  sendCustomConfiguratorEmail,
} from "app/api";
import {
  CustomConfiguratorForm,
  InlineBanner,
  PricingCard,
  CustomTextfield,
  PageLayout,
} from "app/components";
import {
  getVisualiserSkuLimit,
  prepareFailedResponse,
  resolveAll,
  capitalize,
  getToneForLabel,
} from "app/utils";
import { planDetails } from "app/constants";
import { PlanType, ToneValue, ButtonVariant } from "app/constants/enums";
import { authenticate } from "app/shopify.server";
import { HttpError } from "app/utils/error";

// Types
import type { ActionFunctionArgs, LoaderFunctionArgs } from "react-router";
import type {
  ConfiguratorFormType,
  IProductVisualiser,
  Tone,
} from "app/models";

export const loader = async ({ request }: LoaderFunctionArgs) => {
  try {
    const { session, billing } = await authenticate.admin(request);
    const billingRes = await billing.check();
    const { appSubscriptions } = billingRes;

    const currentPlan =
      appSubscriptions.length > 0 ? appSubscriptions[0].name : null;
    const [productVisualisers] = await resolveAll([
      getProductVisualisers(session.shop),
    ]);

    return {
      currentPlan,
      productVisualisers: productVisualisers.data,
    };
  } catch (error) {
    prepareFailedResponse(error, "Failed to Fetch Plans Data");
  }
};

export const action = async ({ request }: ActionFunctionArgs) => {
  const { billing, session, redirect } = await authenticate.admin(request);
  const formData = Object.fromEntries(await request.formData());
  const { formAction, ...data } = formData;
  try {
    switch (formAction) {
      case "custom-configurator-request": {
        const [response] = await resolveAll([
          sendCustomConfiguratorEmail({
            ...(data as unknown as ConfiguratorFormType),
            shop: `https://${session.shop}`,
          }),
        ]);
        if (response.error) throw new Error(response.error);
        break;
      }
      case "change-plan": {
        const selectedPlan = data.plan as PlanType;
        const selectedIds = JSON.parse(
          data.selectedItems as string,
        ) as number[];

        if (!selectedPlan || !Object.values(PlanType).includes(selectedPlan)) {
          throw new HttpError("Invalid Plan Selected", 400);
        }

        if (selectedPlan === PlanType.STARTER_PLAN) {
          await Promise.all([
            disableProductVisualisers(session.shop, selectedIds),
            cancelSubscription(billing),
          ]);
          return redirect("/app/plans");
        }

        const shop = session.shop.replace(".myshopify.com", "");
        await Promise.all([
          disableProductVisualisers(session.shop, selectedIds),
          billing.request({
            plan: selectedPlan,
            isTest: true,
            returnUrl: `https://admin.shopify.com/store/${shop}/apps/product-ar-visualizer/app/plans`,
          }),
        ]);
        return null;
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
        return prepareFailedResponse(
          error,
          "Failed to Send Configurator Request",
        );
      case "change-plan":
        if (error instanceof Response) {
          const reauthUrl = error.headers.get(
            "x-shopify-api-request-failure-reauthorize-url",
          );
          if (reauthUrl) {
            return new Response(
              JSON.stringify({ confirmationUrl: reauthUrl, plan: data.plan }),
              {
                headers: { "Content-Type": "application/json" },
              },
            );
          }
        }
        return prepareFailedResponse(error, "Failed to Change Plan");
      default:
        return prepareFailedResponse(error, "Invalid Form Action");
    }
  }
};

interface PlanMapItem {
  id: number;
  key: PlanType;
  confirmationUrl: string | null;
  isCurrent: boolean;
  price: number;
  features: string[];
  period: string;
  featuredText?: string;
  isLoading: boolean;
}

export default function Plans() {
  const fetcher = useFetcher<{ confirmationUrl?: string; plan?: PlanType }>();
  const { currentPlan, productVisualisers } = useLoaderData<{
    currentPlan: string | null;
    productVisualisers: IProductVisualiser[];
  }>();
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

  const [planMap, setPlanMap] = useState<PlanMapItem[]>([
    {
      id: 1,
      key: PlanType.STARTER_PLAN,
      confirmationUrl: null,
      isCurrent: currentPlan === null,
      price: planDetails[PlanType.STARTER_PLAN].price,
      features: planDetails[PlanType.STARTER_PLAN].features,
      period: planDetails[PlanType.STARTER_PLAN].period,
      featuredText: planDetails[PlanType.STARTER_PLAN].featuredText,
      isLoading: false,
    },
    {
      id: 2,
      key: PlanType.BASIC_PLAN,
      confirmationUrl: null,
      isCurrent: currentPlan === PlanType.BASIC_PLAN,
      price: planDetails[PlanType.BASIC_PLAN].price,
      features: planDetails[PlanType.BASIC_PLAN].features,
      period: planDetails[PlanType.BASIC_PLAN].period,
      featuredText: planDetails[PlanType.BASIC_PLAN].featuredText,
      isLoading: false,
    },
    {
      id: 3,
      key: PlanType.PRO_PLAN,
      confirmationUrl: null,
      isCurrent: currentPlan === PlanType.PRO_PLAN,
      price: planDetails[PlanType.PRO_PLAN].price,
      features: planDetails[PlanType.PRO_PLAN].features,
      period: planDetails[PlanType.PRO_PLAN].period,
      featuredText: planDetails[PlanType.PRO_PLAN].featuredText,
      isLoading: false,
    },
    {
      id: 4,
      key: PlanType.ADVANCED_PLAN,
      confirmationUrl: null,
      isCurrent: currentPlan === PlanType.ADVANCED_PLAN,
      price: planDetails[PlanType.ADVANCED_PLAN].price,
      features: planDetails[PlanType.ADVANCED_PLAN].features,
      period: planDetails[PlanType.ADVANCED_PLAN].period,
      featuredText: planDetails[PlanType.ADVANCED_PLAN].featuredText,
      isLoading: false,
    },
  ]);

  const handleChange = useCallback((value: unknown, fieldName: string) => {
    setModal((prev) => ({ ...prev, [fieldName]: value }));
  }, []);

  const handleReset = useCallback(() => {
    setModal((prev) => ({
      ...initialModalState,
      filteredVisualisers: prev.filteredVisualisers,
    }));
  }, [initialModalState]);

  const isRemoveDisabled = () => {
    const totalVisualisers = productVisualisers.length;
    const remaining = totalVisualisers - modal.selectedItems.length;
    return remaining > modal.skuLimit && modal.skuLimit !== -1;
  };

  const onSave = useCallback(
    (
      selectedItems: IProductVisualiser[],
      selectedPlan: PlanType,
      skuLimit: number,
    ) => {
      const totalVisualisers = productVisualisers.length;
      const remaining = totalVisualisers - selectedItems.length;
      if (remaining > skuLimit && skuLimit !== -1) {
        const error = `You need to remove at least ${remaining - skuLimit} more ${remaining - skuLimit > 1 ? "visualisers" : "visualiser"} to proceed.`;
        handleChange(error, "error");
        setTimeout(() => {
          handleChange(undefined, "error");
        }, 3000);
        return;
      }

      setPlanMap((prev) =>
        prev.map((plan) =>
          plan.key === selectedPlan
            ? { ...plan, isLoading: true, }
            : { ...plan, isLoading: false },
        ),
      );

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
    [productVisualisers.length],
  );

  useEffect(() => {
    if (fetcher.data?.confirmationUrl && fetcher.data?.plan) {
      setPlanMap((prev) =>
        prev.map((plan) =>
          plan.key === fetcher.data!.plan
            ? { ...plan, confirmationUrl: fetcher.data!.confirmationUrl!, isLoading: false, }
            : { ...plan, confirmationUrl: null, isLoading: false },
        ),
      );
    }
  }, [fetcher.data]);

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

  const renderPlans = () => (
    <s-grid
      gap="base"
      gridTemplateColumns="repeat(auto-fit, minmax(220px, 1fr))"
    >
      {planMap.map((plan) => (
        <PricingCard
          key={plan.id}
          title={plan.key}
          price={plan.price}
          features={plan.features}
          period={plan.period}
          featuredText={plan.featuredText}
          isCurrent={plan.isCurrent}
          confirmationUrl={plan.confirmationUrl ?? null}
          isLoading={plan.isLoading}
          onClick={() => {
            const skuLimit = Number(getVisualiserSkuLimit(plan.key));
            setPlanMap((prev) =>
              prev.map((p) =>
                p.key === plan.key
                  ? { ...p, isClicked: true }
                  : { ...p, isClicked: false, confirmationUrl: null },
              ),
            );
            setModal((prev) => ({
              ...prev,
              skuLimit,
              selectedPlan: plan.key,
            }));
            const totalVisualisers = modal.filteredVisualisers.length;
            if (totalVisualisers > skuLimit && skuLimit !== -1) {
              const openBtn = document.getElementById(
                "open-remove-modal",
              ) as HTMLButtonElement | null;
              openBtn?.click();
            } else {
              handleChange(modal.filteredVisualisers, "selectedItems");
              onSave([], plan.key, skuLimit);
            }
          }}
        />
      ))}
    </s-grid>
  );

  return (
    <PageLayout title="Plans">
      <div style={{ display: "none" }}>
        <s-button
          id="open-remove-modal"
          commandFor="remove-modal-settings"
          command="--show"
        />
      </div>
      <s-modal
        id="remove-modal-settings"
        heading="Remove Product Visualisers"
        onHide={() => handleReset()}
      >
        <s-stack gap="base">
          <InlineBanner
            tone={ToneValue.Critical}
            message={`${modal.selectedPlan} supports only ${modal.skuLimit} product ${modal.skuLimit === 1 ? "visualiser" : "visualisers"}. Please select the visualisers you want to remove. Keep in mind, once removed, they will be permanently deleted and cannot be recovered.`}
          />
          <CustomTextfield
            icon="search"
            placeholder="Search product visualisers"
            currentValue={modal.query}
            onInput={(value) => handleChange(value, "query")}
          />
          <s-stack>
            {modal.filteredVisualisers.map((item, index) => (
              <s-clickable
                key={index}
                borderStyle={
                  index === 0 ? `none none none none` : `solid none none none`
                }
                border="base"
                paddingInline="base"
                paddingBlock="small"
                onClick={() => {
                  const checked =
                    modal.selectedItems.find(
                      (selectedItem) => selectedItem.id === item.id,
                    ) !== undefined;
                  setModal((prev) => {
                    const selected = prev.selectedItems ?? [];
                    return {
                      ...prev,
                      selectedItems: !checked
                        ? [...selected, item]
                        : selected.filter((i) => i.id !== item.id),
                    };
                  });
                }}
              >
                <s-grid
                  gridTemplateColumns="1fr auto"
                  gap="base"
                  alignItems="center"
                >
                  <s-stack direction="inline" gap="small" alignItems="center">
                    <s-checkbox
                      checked={
                        modal.selectedItems.find(
                          (selectedItem) => selectedItem.id === item.id,
                        ) !== undefined
                      }
                      onInput={(e) => {
                        e.stopPropagation(); // prevent bubbling to s-clickable

                        const checked = e.currentTarget.checked;
                        setModal((prev) => {
                          const selected = prev.selectedItems ?? [];
                          const isAlreadySelected = selected.some(
                            (i) => i.id === item.id,
                          );

                          if (checked && !isAlreadySelected) {
                            // only add if not already selected
                            return {
                              ...prev,
                              selectedItems: [...selected, item],
                            };
                          }

                          if (!checked && isAlreadySelected) {
                            // remove if unchecked
                            return {
                              ...prev,
                              selectedItems: selected.filter(
                                (i) => i.id !== item.id,
                              ),
                            };
                          }

                          // no change needed
                          return prev;
                        });
                      }}
                    />
                    <s-text>{index + 1}.</s-text>
                    <s-thumbnail
                      alt={`Thumbnail for ${item.name}`}
                      src={
                        (item.thumbnailFile?.url as string) ??
                        "/image-placeholder.jpeg"
                      }
                    ></s-thumbnail>
                    <s-heading>{item.name}</s-heading>
                    {item.status && (
                      <s-badge
                        tone={
                          (getToneForLabel(item.status as string) as Tone) ??
                          "info"
                        }
                      >
                        {capitalize(item.status as string)}
                      </s-badge>
                    )}
                  </s-stack>
                </s-grid>
              </s-clickable>
            ))}
          </s-stack>
        </s-stack>
        <s-button
          commandFor="remove-modal-settings"
          slot="secondary-actions"
          command="--hide"
          onClick={() => handleReset()}
        >
          Cancel
        </s-button>
        <s-button
          commandFor="remove-modal-settings"
          slot="primary-action"
          tone={ToneValue.Critical}
          variant={ButtonVariant.Primary}
          disabled={isRemoveDisabled()}
          onClick={() =>
            onSave(
              modal.selectedItems,
              modal.selectedPlan as PlanType,
              modal.skuLimit,
            )
          }
          command="--hide"
        >
          Remove
        </s-button>
      </s-modal>
      <s-stack gap="large-500">
        {renderPlans()}
        <CustomConfiguratorForm />
      </s-stack>
    </PageLayout>
  );
}
