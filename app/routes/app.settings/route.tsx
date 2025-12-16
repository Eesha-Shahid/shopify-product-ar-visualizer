import { useCallback, useState } from "react";
import { BlockStack, Box, Card, FormLayout, InlineStack, Page, Select, Text } from "@shopify/polaris";
import { CustomColourPicker, CustomTabs, Knob } from "app/components";
import { metricLabels, imperialLabels } from "app/constants";
import { ImperialUnit, MetricUnit, PlanType } from "app/constants/enums";
import { useSubmit, useNavigation, useLoaderData, useRouteLoaderData } from "@remix-run/react";
import { createGeneralSettings, getGeneralSettings, updateGeneralSettings } from "app/api";
import { prepareFailedResponse, prepareSuccessResponse, resolveAll } from "app/utils";
import { authenticate } from "app/shopify.server";

// Types
import type { ActionFunction, ActionFunctionArgs, LoaderFunction, LoaderFunctionArgs } from "@remix-run/node";
import type { IRootData, IGeneralSettings } from "app/models";
import type { ResponsePayload } from "app/utils";
import type { GeneralSettings } from "@prisma/client";

export const loader: LoaderFunction = async ({ request }: LoaderFunctionArgs) => {
  try {
    const { session } = await authenticate.admin(request);
    const [ generalSettings ] = await resolveAll([ getGeneralSettings(session.shop) ]);
    return prepareSuccessResponse({ generalSettings: generalSettings.data }, "Fetched Settings Data Successfully")
  } catch (error) {
    return prepareFailedResponse(error, "Failed to Fetch Settings Data")
  }
}

export const action: ActionFunction = async ({ request }: ActionFunctionArgs) => {
  try {
    const { session } = await authenticate.admin(request);
    const formData = Object.fromEntries(await request.formData());
  
    const {
      id,
      metricUnit,
      imperialUnit,
      decimalUnit,
      buttonBgColor,
      buttonTextColour,
      displayBranding,
    } = formData;
  
    const parsedSettings: Omit<GeneralSettings, 'id'> = {
      shop: session.shop,
      metricUnit: String(metricUnit) as MetricUnit,
      imperialUnit: String(imperialUnit) as ImperialUnit,
      decimalUnit: Number(decimalUnit) as 0 | 1 | 2 | 3,
      buttonBgColor: String(buttonBgColor),
      buttonTextColour: String(buttonTextColour),
      displayBranding: displayBranding === "true",
    };
    if (id) {
      await updateGeneralSettings(Number(id), parsedSettings);
    } else {
      await createGeneralSettings(parsedSettings);
    }

    return prepareSuccessResponse(null, "General Settings Updated Successfully")
  } catch (error) {
    return prepareFailedResponse(error, "Failed to Update General Settings")
  }
};

export default function Settings() {
  const submit = useSubmit();
  const navigation = useNavigation();

  const { currentPlan } = useRouteLoaderData("routes/app") as IRootData;
  const { data } = useLoaderData<ResponsePayload<{ generalSettings: IGeneralSettings }>>();
  const { generalSettings } = data;
  
  const [formState, setFormState] = useState<Omit<IGeneralSettings, 'id'>>(generalSettings ?? {
    metricUnit: MetricUnit.Milimeter,
    imperialUnit: ImperialUnit.Inches,
    decimalUnit: 1,
    buttonBgColor: '#000000',
    buttonTextColour: '#ffffff',
    displayBranding: true
  });

  const handleSubmit = () => {
    const formData = new FormData();
    for (const [key, value] of Object.entries(formState)) {
      formData.append(key, String(value));
    }
    if (generalSettings) {
      formData.append("id", String((generalSettings as IGeneralSettings).id))
    }
    submit(formData, { method: "post" });
  }

  const handleChange = useCallback((value: unknown, fieldName: string) => {
    setFormState(prev => ({ ...prev, [fieldName]: value }));
  }, []);

  const renderMeasurementUnits = () => (
    <FormLayout.Group>
      <CustomTabs
        title="Metric Units"
        options={Object.keys(metricLabels).map((unit, i) => ({
          id: String(i + 1),
          content: unit,
          accessibilityLabel: metricLabels[unit as keyof typeof metricLabels],
        }))}
        currentValue={formState?.metricUnit.toUpperCase() as string}
        onChange={(value) => handleChange(value, 'metricUnit')}
      />
      <CustomTabs
        title="Imperial Units"
        options={Object.keys(imperialLabels).map((unit, i) => ({
          id: String(i + 1),
          content: unit,
          accessibilityLabel: imperialLabels[unit as keyof typeof imperialLabels],
        }))}
        currentValue={formState?.imperialUnit.toUpperCase() as string}
        onChange={(value) => handleChange(value, 'imperialUnit')}
      />
       <Select
          id={'decimal unit'}
          label="Decimal Units"
          placeholder="Select"
          options={['0','1','2','3']}
          value={formState.decimalUnit.toString()}
          onChange={(value) => handleChange(Number(value), 'decimalUnit')}
        />
    </FormLayout.Group>
  )  

  const renderButtonSettings = () => (
    <BlockStack gap={'400'}>
      <Text as='p' variant='bodyLg'>Background Colour</Text>
      <CustomColourPicker
        value={formState.buttonBgColor}
        onChange={(value) => handleChange(value, 'buttonBgColor')}
      />
      <Text as='p' variant='bodyLg'>Text Colour</Text>
      <CustomColourPicker
        value={formState.buttonTextColour}
        onChange={(value) => handleChange(value, 'buttonTextColour')}
      />
    </BlockStack>
  )

  const renderBrandingSettings = () => (
    <InlineStack align='space-between'>
      <Text as='p' variant='bodyLg'>Display “Powered By ShopXR” branding on the 3D & AR visualiser interface.</Text>
      <Knob
        selected={formState.displayBranding}
        ariaLabel='Show Branding Toggle'
        onClick={() => handleChange(!formState.displayBranding, 'displayBranding')}
      />
    </InlineStack>
  )
  
  return (
    <Page
      fullWidth
      title="Settings"
      primaryAction={{
        content: "Save",
        accessibilityLabel: "Save action label",
        onAction: handleSubmit,
        loading: navigation.state === "submitting",
      }}
    >
      <Box paddingBlockEnd={'1000'}>
        <BlockStack gap="800">
          {[
            {
              title: "Measurement Units",
              content: renderMeasurementUnits,
            },
            {
              title: "Button Colour",
              content: renderButtonSettings,
            },
            currentPlan === PlanType.ADVANCED_PLAN
            ? {
                title: "ShopXR Branding",
                content: renderBrandingSettings,
              }
            : null,
          ]
          .filter((section): section is { title: string; content: () => JSX.Element } => section !== null)
          .map(({ title, content }, index) => (
            <BlockStack gap="500" key={index}>
              <Text as="h2" variant="headingLg" fontWeight="medium">
                {title}
              </Text>
              <Card padding="800" roundedAbove="sm">
                {content()}
              </Card>
            </BlockStack>
          ))}
        </BlockStack>
      </Box>
    </Page>
  )
}