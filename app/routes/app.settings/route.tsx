import { useCallback, useEffect, useMemo, useState } from "react";
import {
  CustomColorPicker,
  CustomSelect,
  CustomTabs,
  PageLayout,
  SectionLayout,
} from "app/components";
import { metricLabels, imperialLabels } from "app/constants";
import {
  createGeneralSettings,
  getGeneralSettings,
  updateGeneralSettings,
} from "app/api";
import {
  ButtonVariant,
  ImperialUnit,
  MetricUnit,
  PlanType,
  ToneValue,
} from "app/constants/enums";
import { prepareFailedResponse, resolveAll } from "app/utils";
import { authenticate } from "app/shopify.server";
import {
  ActionFunction,
  ActionFunctionArgs,
  Form,
  LoaderFunction,
  LoaderFunctionArgs,
  useBlocker,
  useFetcher,
  useLoaderData,
  useRouteLoaderData,
} from "react-router";

// Types
import type { IGeneralSettings, IRootData } from "app/models";
import type { GeneralSettings } from "@prisma/client";

interface SettingsData extends Omit<IGeneralSettings, "id"> {}

export const defaultSettings = {
  metricUnit: MetricUnit.Centimeter,
  imperialUnit: ImperialUnit.Feet,
  decimalUnit: 0,
  buttonBgColor: "#B2E0E1",
  buttonTextColour: "#3E3E3E",
  displayBranding: true,
};

export const loader: LoaderFunction = async ({
  request,
}: LoaderFunctionArgs) => {
  try {
    const { session } = await authenticate.admin(request);
    const [generalSettings] = await resolveAll([
      getGeneralSettings(session.shop),
    ]);
    return { generalSettings: generalSettings.data };
  } catch (error) {
    return prepareFailedResponse(error, "Failed to Fetch Settings Data");
  }
};

export const action: ActionFunction = async ({
  request,
}: ActionFunctionArgs) => {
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

    const parsedSettings: Omit<GeneralSettings, "id"> = {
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
    return prepareFailedResponse(error, "Failed to Update General Settings");
  }
};

export default function Settings() {
  const fetcher = useFetcher();

  const { currentPlan } = useRouteLoaderData("routes/app") as IRootData;
  const { generalSettings } = useLoaderData<{
    generalSettings: IGeneralSettings;
  }>();
  const [savedSettings, setSavedSettings] = useState<SettingsData>(
    generalSettings ?? defaultSettings,
  );

  const isSubmitting =
    ["submitting"].includes(fetcher.state) && fetcher.formMethod === "POST";
  const isSaving =
    isSubmitting && fetcher.formData?.get("formAction") === "save";

  const [currentSettings, setCurrentSettings] = useState<SettingsData>(
    generalSettings ?? defaultSettings,
  );

  const isDirty = useMemo(
    () => JSON.stringify(currentSettings) !== JSON.stringify(savedSettings),
    [currentSettings, savedSettings],
  );

  const blocker = useBlocker(
    ({ currentLocation, nextLocation }) =>
      isDirty && currentLocation.pathname !== nextLocation.pathname,
  );

  useEffect(() => {
    if (!isDirty) return;
    if (blocker.state === "blocked") {
      const openBtn = document.getElementById("open-unsaved-modal") as any;
      openBtn?.click();
    }
  }, [blocker.state, isDirty]);

  const handleSubmit = () => {
    const formData = new FormData();
    formData.append("formAction", "save");
    for (const [key, value] of Object.entries(currentSettings)) {
      formData.append(key, String(value));
    }
    if (generalSettings) {
      formData.append("id", String((generalSettings as IGeneralSettings).id));
    }
    fetcher.submit(formData, { method: "post" });
  };

  const handleChange = useCallback((value: unknown, fieldName: string) => {
    setCurrentSettings((prev) => ({ ...prev, [fieldName]: value }));
  }, []);

  const renderMeasurementUnits = () => (
    <s-grid gridTemplateColumns="1fr 1fr 1fr" gap="base">
      <s-grid-item>
        <CustomTabs
          label="Metric Units"
          options={Object.keys(metricLabels).map((unit, i) => ({
            label: unit,
            value: unit.toLowerCase(),
          }))}
          currentValue={currentSettings.metricUnit}
          onChange={(value) => handleChange(value, "metricUnit")}
        />
      </s-grid-item>
      <s-grid-item>
        <CustomTabs
          label="Imperial Units"
          options={Object.keys(imperialLabels).map((unit, i) => ({
            label: unit,
            value: unit.toLowerCase(),
          }))}
          currentValue={currentSettings.imperialUnit}
          onChange={(value) => handleChange(value, "imperialUnit")}
        />
      </s-grid-item>
      <s-grid-item>
        <CustomSelect
          label="Decimal Units"
          options={[
            { label: "0", value: "0" },
            { label: "1", value: "1" },
            { label: "2", value: "2" },
            { label: "3", value: "3" },
          ]}
          currentValue={currentSettings.decimalUnit.toString()}
          onChange={(value) => handleChange(Number(value), "decimalUnit")}
        />
      </s-grid-item>
    </s-grid>
  );

  const renderButtonSettings = () => (
    <s-stack rowGap="large-100">
      <CustomColorPicker
        label="Background Color"
        color={currentSettings.buttonBgColor}
        onChange={(value) => handleChange(value, "buttonBgColor")}
      />
      <CustomColorPicker
        label="Text Color"
        color={currentSettings.buttonTextColour}
        onChange={(value) => handleChange(value, "buttonTextColour")}
      />
    </s-stack>
  );

  const renderBrandingSettings = () => (
    <s-stack direction="inline" justifyContent="space-between">
      <s-text>
        Display “Powered By ShopXR” branding on the 3D & AR visualiser
        interface.
      </s-text>
      <s-switch
        id="branding-switch"
        labelAccessibilityVisibility="exclusive"
        label="Display Branding switch"
        checked={currentSettings.displayBranding}
        onChange={(e) =>
          handleChange(!currentSettings.displayBranding, "displayBranding")
        }
      />
    </s-stack>
  );

  useEffect(() => {
    if (fetcher.data?.success) {
      setSavedSettings(currentSettings);
    }

    if (fetcher.data) {
      shopify.toast.show(fetcher.data.message, {
        duration: 3000,
        isError: !fetcher.data.success,
      });
    }
  }, [fetcher.data, currentSettings]);

  return (
    <PageLayout
      title="Settings"
      showFooterPrimaryAction
      primaryAction={{
        content: "Save",
        accessibilityLabel: "Save action label",
        onClick: handleSubmit,
        loading: isSaving,
        disabled: !isDirty
      }}
    >
      <Form>
        <s-stack rowGap="large-200">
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
            .filter(
              (
                section,
              ): section is { title: string; content: () => JSX.Element } =>
                section !== null,
            )
            .map(({ title, content }, index) => (
              <SectionLayout title={title}>{content()}</SectionLayout>
            ))}
        </s-stack>
      </Form>
      <div style={{ display: "none" }}>
        <s-button
          id="open-unsaved-modal"
          commandFor="unsaved-modal-settings"
          command="--show"
        />
      </div>
      <s-modal id="unsaved-modal-settings" heading="Unsaved Changes">
        <s-text>
          You have unsaved changes. If you leave now, your changes will be lost.
          Are you sure you want to continue without saving?
        </s-text>
        <s-button
          slot="secondary-actions"
          commandFor="unsaved-modal-settings"
          command="--hide"
          onClick={() => {
            if (blocker.state === "blocked") blocker.reset();
          }}
        >
          Cancel
        </s-button>
        <s-button
          slot="primary-action"
          tone={ToneValue.Critical}
          variant={ButtonVariant.Primary}
          commandFor="unsaved-modal-settings"
          command="--hide"
          onClick={() => {
            if (blocker.state === "blocked") {
              blocker.proceed();
            }
          }}
        >
          Leave
        </s-button>
      </s-modal>
    </PageLayout>
  );
}
