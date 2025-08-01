import { useCallback, useEffect, useMemo, useState } from "react";
import { useFetcher, useLoaderData } from "@remix-run/react";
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
  InlineError 
} from "@shopify/polaris";

import { sendCustomConfiguratorEmail } from "app/api/sendgrid/sendgrid.server";
import { disableProductVisualisers, fetchProductVisualisers } from "app/api/product-visualiser.server";
import { CustomConfiguratorForm, InlineBanner, PricingCard } from "app/components";
import { planDetails } from "app/constants";
import { getAllowedVisualiserCounts } from "app/utils";
import { PlanType, ToneValue } from "app/constants/enums";
import { authenticate } from "app/shopify.server";
import { cancelSubscription } from "app/api/subscription.server";

import type { LoaderFunctionArgs } from "@remix-run/node";
import type { ConfiguratorFormType, IProductVisualiser } from "app/models";

export const loader = async ({ request }: LoaderFunctionArgs) => {
  const { billing } =  await authenticate.admin(request);
  const billingRes = await billing.check();
  const { appSubscriptions, hasActivePayment } = billingRes;
  const productVisualisers = await fetchProductVisualisers();
  return { 
    isSubscribed: hasActivePayment, 
    currentPlan: appSubscriptions.length > 0 ? appSubscriptions[0].name : null,
    productVisualisers
  };
};

export const action = async({ request }: { request: Request }) => {
  const { billing, session } = await authenticate.admin(request);
  const formData = Object.fromEntries(await request.formData());
  const { formAction, ...data } = formData;

  switch (formAction) {
    case 'custom-configurator-request':
      return await sendCustomConfiguratorEmail({
        ...data as unknown as ConfiguratorFormType, 
        shop: `https://${session.shop}`
      });
    case 'change-plan': {
      const selectedPlan = data.plan as PlanType;
      const selectedIds = JSON.parse(data.selectedItems as string) as number[];

      if (!selectedPlan || !Object.values(PlanType).includes(selectedPlan)) {
        return Response.json({ error: 'Invalid plan selected' }, { status: 400 });
      }

      console.log({ selectedPlan })

      if (selectedPlan === PlanType.STARTER_PLAN) {
        return cancelSubscription(billing);
      }

      await disableProductVisualisers(selectedIds);
      const shop = session.shop.replace(".myshopify.com", "");
      await billing.request({
        plan: selectedPlan,
        isTest: true,
        returnUrl: `https://admin.shopify.com/store/${shop}/apps/product-ar-visualizer/app`,
      });
      return null;
    }
    default:
      return Response.json({ error: 'Invalid form action' }, { status: 400 });
  }
}

export default function Plans() {
  const fetcher = useFetcher<typeof action>();
  const { currentPlan, productVisualisers } = useLoaderData<typeof loader>();
  const initialModalState = useMemo(() => ({
    isOpen: false,
    query: '',
    selectedItems: [],
    selectedPlan: undefined,
    maxItems: 0,
    filteredVisualisers: [],
    error: undefined,
  }), []);

  const [modal, setModal] = useState<{
    isOpen: boolean;
    query: string;  
    selectedItems: IProductVisualiser[];
    selectedPlan?: PlanType;
    maxItems: number;
    filteredVisualisers: IProductVisualiser[];
    error: string | undefined;
  }>(initialModalState);

  const handleChange = useCallback((value: unknown, fieldName: string) => {
    setModal(prev => ({ ...prev, [fieldName]: value }));
  }, []);

  const handleReset = useCallback(() => {
    setModal(prev => ({
      ...initialModalState,
      filteredVisualisers: prev.filteredVisualisers,
    }));
  }, []);

  const onSave = useCallback((selectedItems: IProductVisualiser[], selectedPlan: PlanType, maxItems: number) => {
    const totalVisualisers = modal.filteredVisualisers.length;
    const remaining = totalVisualisers - selectedItems.length;
    if (remaining > maxItems && maxItems !== -1) {
      const error = `You need to remove at least ${remaining - maxItems} more ${remaining - maxItems > 1 ? 'visualisers' : 'visualiser'} to proceed.`;
      handleChange(error, 'error');
      setTimeout(() => {
        handleChange(undefined, 'error');
      }, 3000);
      return;
    }
    
    const formData = new FormData();
    formData.append("formAction", `change-plan`);
    formData.append("plan", selectedPlan as PlanType);
    formData.append("selectedItems", JSON.stringify(selectedItems.map(item => item.id)));
    fetcher.submit(formData, {
      method: "POST"
    });
    handleReset();
  },[]);

  useEffect(() => {
    if (productVisualisers) {
      const filteredVisualisers = productVisualisers.filter(visualiser =>
        modal.query.trim() === '' ||
        visualiser.name.toLowerCase().includes(modal.query.toLowerCase())
      );
      handleChange(filteredVisualisers, 'filteredVisualisers')
    }
  }, [handleChange, modal.query, productVisualisers])
  
  const renderPlans = () => {
    return (
      <InlineStack gap="600" align="center" blockAlign="start">
        {Object.values(PlanType).map((plan) => {
          const details = planDetails[plan];
          const isSelected = (plan === PlanType.STARTER_PLAN && !currentPlan) ||currentPlan === plan;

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
                    const visualiserCount = getAllowedVisualiserCounts(plan);
                    handleChange(visualiserCount, 'maxItems');
                    handleChange(plan as PlanType, 'selectedPlan');
                    if (modal.filteredVisualisers.length > Number(visualiserCount)) {
                      handleChange(true, 'isOpen');
                    }
                    else {
                      handleChange(modal.filteredVisualisers, 'selectedItems');
                      onSave(modal.filteredVisualisers, plan as PlanType, Number(visualiserCount));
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
        resourceName={{ singular: 'product', plural: 'products' }}
        items={modal.filteredVisualisers}
        renderItem={(item, _id, index) => {
          const {id, thumbnail, name} = item;

          return (
            <ResourceItem
              id={id.toString()}
              onClick={()=>{}}
              accessibilityLabel={`View details for ${name}`}
            >
              <InlineStack gap='500' blockAlign='center'>
                <Thumbnail 
                  size='small' 
                  alt={name}
                  source={thumbnail as string} />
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
            selectedItems = newSelectedItems.map((item: number | string) => String(item));
          } else if (newSelectedItems === "All") {
            selectedItems = productVisualisers.map((product) => product.id.toString());
          }
          const data = productVisualisers
            .filter((product) => selectedItems.includes(product.id.toString()));
          handleChange(data, 'selectedItems');
        }}
        resolveItemId={(item) => String(item.id)}
      />
    )
  }

  const renderModal = () => {
    return (
      <Modal open={modal.isOpen} onHide={() => handleReset()}>
        <TitleBar title={'Remove Product Visualisers'}/>
        <div style={{ height: '600px', display: 'flex', flexDirection: 'column' }}>
          <div style={{ flex: 1, overflowY: 'auto' }}>
            <BlockStack gap="400">
              <Box paddingInline="400" paddingBlockStart="400">
                <BlockStack gap="400">
                  <InlineBanner
                    tone={ToneValue.Critical}
                    message={`${modal.selectedPlan} supports only ${modal.maxItems} product ${modal.maxItems === 1 ? 'visualiser': 'visualisers'}. Please select the visualisers you want to remove. Keep in mind, once removed, they will be permanently deleted and cannot be recovered.`}
                  />
                  <Box width="70%">
                    <BlockStack gap="200">
                      <TextField
                        label="Search"
                        labelHidden
                        placeholder="Search product visualisers"
                        value={modal.query}
                        onChange={(value: string) => handleChange(value, 'query')}
                        autoComplete="off"
                      />
                      {modal.error && (
                        <InlineError message={modal.error} fieldID="search-visualiser" />
                      )}
                    </BlockStack>
                  </Box>
                </BlockStack>
              </Box>
              {renderProductvisualisers()}
            </BlockStack>
          </div>
        </div>
        <Box paddingBlock={'400'} paddingInline="400">
          <InlineStack align="end" gap="400">
            <Button 
              onClick={() => handleReset()}>
              Cancel
            </Button>
            <Button
              loading={fetcher.state === "submitting"}
              onClick={() => onSave(modal.selectedItems, modal.selectedPlan as PlanType, modal.maxItems)}
              variant="primary"
            >
              Remove
            </Button>
          </InlineStack>
        </Box>
      </Modal>
    )
  }

  return (
    <Page
      fullWidth
      title="Plans">
        {renderModal()}
        <Box paddingBlockEnd={'1000'}>
          <BlockStack gap={'800'}>
            {renderPlans()}
            <CustomConfiguratorForm />
          </BlockStack>
        </Box>
    </Page>
  )
}