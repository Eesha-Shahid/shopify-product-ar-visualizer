import { useCallback, useState } from "react";
import { CustomColorPicker, CustomSelect, CustomTabs, PageLayout, SectionLayout } from "app/components";
import { metricLabels, imperialLabels } from "app/constants";
import { createGeneralSettings, getGeneralSettings, updateGeneralSettings } from "app/api";
import { ImperialUnit, MetricUnit, PlanType } from "app/constants/enums";
import { prepareFailedResponse, resolveAll } from "app/utils";
import { authenticate } from "app/shopify.server";
import { ActionFunction, ActionFunctionArgs, Form, LoaderFunction, LoaderFunctionArgs, useFetcher, useLoaderData, useRouteLoaderData } from "react-router";

// Types
import type { IGeneralSettings, IRootData } from "app/models";
import type { GeneralSettings } from "@prisma/client";

export const loader: LoaderFunction = async ({ request }: LoaderFunctionArgs) => {
  try {
    const { session } = await authenticate.admin(request);
    const [ generalSettings ] = await resolveAll([ getGeneralSettings(session.shop) ]);
    return { generalSettings: generalSettings.data }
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

    return null;
  } catch (error) {
    return prepareFailedResponse(error, "Failed to Update General Settings")
  }
};

export default function Settings() {
  const fetcher = useFetcher();

  const { currentPlan } = useRouteLoaderData("routes/app") as IRootData;
  const { generalSettings } = useLoaderData<{ generalSettings: IGeneralSettings }>();

  const isLoading =
    ["loading", "submitting"].includes(fetcher.state) &&
    fetcher.formMethod === "POST";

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
    fetcher.submit(formData, { method: "post" });
  }

  const handleChange = useCallback((value: unknown, fieldName: string) => {
    setFormState(prev => ({ ...prev, [fieldName]: value }));
  }, []);

  const renderMeasurementUnits = () => (
    <s-grid
      gridTemplateColumns="1fr 1fr 1fr"
      gap="base"
    >
      <s-grid-item>
        <CustomTabs
          label="Metric Units"
          options={Object.keys(metricLabels).map((unit, i) => ({
            label: unit,
            value: unit.toLowerCase()
          }))}  
          currentValue={formState.metricUnit}
          onChange={(value) => handleChange(value, 'metricUnit')}
        />
      </s-grid-item>
      <s-grid-item>
        <CustomTabs
          label="Imperial Units"
          options={Object.keys(imperialLabels).map((unit, i) => ({
            label: unit,
            value: unit.toLowerCase()
          }))}  
          currentValue={formState.imperialUnit}
          onChange={(value) => handleChange(value, 'imperialUnit')}
        />
      </s-grid-item>
      <s-grid-item>
        <CustomSelect
          label="Decimal Units"
          options={[
            { label: '0', value: '0' },
            { label: '1', value: '1' },
            { label: '2', value: '2' },
            { label: '3', value: '3' },
          ]}
          currentValue={formState.decimalUnit.toString()}
          onChange={(value) => handleChange(Number(value), 'decimalUnit')}
        />
      </s-grid-item>
    </s-grid>
  )

  const renderButtonSettings = () => (
    <s-stack rowGap="large-100">
      <CustomColorPicker
        label="Background Color"
        color={formState.buttonBgColor}
        onChange={(value) => handleChange(value, 'buttonBgColor')}
      />
      <CustomColorPicker
        label="Text Color"
        color={formState.buttonTextColour}
        onChange={(value) => handleChange(value, 'buttonTextColour')}
      />
    </s-stack>
  )

  const renderBrandingSettings = () => (
    <s-stack direction='inline' justifyContent='space-between'>
      <s-text>Display “Powered By ShopXR” branding on the 3D & AR visualiser interface.</s-text>
      <s-switch
        id="branding-switch"
        labelAccessibilityVisibility="exclusive"
        label="Display Branding switch"
        checked={formState.displayBranding}
        onChange={(e) => handleChange(!formState.displayBranding, 'displayBranding')}
      />
    </s-stack>
  )

  return (
    <PageLayout
      title="Settings"
      showFooterPrimaryAction
      primaryAction={{
        content: "Save",
        accessibilityLabel: "Save action label",
        onClick: handleSubmit,
        loading: isLoading,
      }}
    >
      <Form>
        <s-stack rowGap='large-200'>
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
            <SectionLayout title={title}>{content()}</SectionLayout>
          ))}
        </s-stack>
      </Form>
    </PageLayout>
  )
}
