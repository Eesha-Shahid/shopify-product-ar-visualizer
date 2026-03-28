import { useState, useCallback, useEffect, useMemo } from "react";
import { PageLayout, ProductVisualiserForm } from "app/components";
import { createProductVisualiser, getAllProducts } from "app/api";
import { authenticate } from "app/shopify.server";
import {
  capitalize,
  parseError,
  resolveAll,
  prepareFailedResponse,
} from "app/utils";
import {
  redirect,
  useSubmit,
  useBlocker,
  useNavigate,
  useNavigation,
  useActionData,
  useRouteLoaderData,
} from "react-router";
import {
  IconType,
  PlanType,
  ToneValue,
  MetricUnit,
  StatusType,
  ImperialUnit,
  ButtonVariant,
} from "app/constants/enums";

// Types
import { ProductVisualiserSchema } from "app/definitions/validators/product-visualiser";
import {
  ProductVisualiserState,
  ProductVisualiserFormState,
} from "app/components/product-visualiser/types";
import type {
  ActionFunction,
  LoaderFunction,
  ActionFunctionArgs,
  LoaderFunctionArgs,
} from "react-router";
import type {
  IVariant,
  IRootData,
  CustomFile,
  IProductVisualiser,
} from "app/models";

export const loader: LoaderFunction = async ({
  request,
}: ActionFunctionArgs) => {
  try {
    const { admin, session } = await authenticate.admin(request);
    const [products] = await resolveAll([getAllProducts(admin, session.shop)]);
    return { products: products.data };
  } catch (error) {
    return prepareFailedResponse(
      error,
      "Failed to Fetch Create Product Visualiser Data",
    );
  }
};

export const action: ActionFunction = async ({
  request,
}: LoaderFunctionArgs) => {
  try {
    const { session, admin, billing } = await authenticate.admin(request);
    const { appSubscriptions } = await billing.check();

    const formData = await request.formData();
    const formState = Object.fromEntries(formData);

    const {
      name,
      metricUnit,
      imperialUnit,
      status,
      variants,
      connectedProducts,
    } = formState;

    const getCustomFile = (
      prefix: string,
      index: number,
    ): Omit<CustomFile, "id"> & { id: string | null } => ({
      id: formData.get(`${prefix}Ids[${index}]`) as string | null,
      url: formData.get(`${prefix}Urls[${index}]`) as File | string | null,
    });

    const parsedVisualiser: Omit<
      IProductVisualiser,
      "id" | "connectedProducts"
    > & { connectedProducts: string[] } = {
      name: name as string,
      shop: session.shop,
      metricUnit: metricUnit as MetricUnit,
      imperialUnit: imperialUnit as ImperialUnit,
      status: status as StatusType,
      thumbnailFile: {
        id: formData.get("thumbnailId") as string,
        url: formData.get("thumbnailUrl") as string,
      },
      variants: (JSON.parse(variants as string) as IVariant[]).map(
        (variant, index) => ({
          ...variant,
          glbFile: getCustomFile("variantGlbFile", index),
          usdzFile: getCustomFile("variantUsdzFile", index),
          iconFile: getCustomFile("variantIconFile", index),
        }),
      ) as IVariant[],
      connectedProducts: JSON.parse(connectedProducts as string) as string[],
    };
    const [response] = await resolveAll([
      createProductVisualiser(
        admin,
        parsedVisualiser,
        (appSubscriptions.length > 0
          ? appSubscriptions[0].name
          : PlanType.STARTER_PLAN) as PlanType,
      ),
    ]);
    if (response.error) throw new Error(response.error);

    return redirect("/app/product-visualisers");
  } catch (error) {
    return prepareFailedResponse(error, "Failed to Create Product Visualiser");
  }
};

export default function CreateProductVisualiser() {
  const navigate = useNavigate();
  const navigation = useNavigation();
  const submit = useSubmit();
  const isSubmitting = navigation.state === "submitting";
  const actionData = useActionData();
  const { currentPlan, generalSettings } = useRouteLoaderData(
    "routes/app",
  ) as IRootData;

  const [formState, setFormState] = useState<ProductVisualiserFormState>({
    name: "",
    metricUnit: generalSettings
      ? (generalSettings.metricUnit as MetricUnit)
      : MetricUnit.Milimeter,
    imperialUnit: generalSettings
      ? (generalSettings.imperialUnit as ImperialUnit)
      : ImperialUnit.Inches,
    status: StatusType.Active,
    variants: [
      {
        index: 1,
        iconType: IconType.UploadImage,
        id: 1,
        name: "",
        glbFile: {
          id: null,
          url: null,
        },
        usdzFile: {
          id: null,
          url: null,
        },
        iconColour: "#ffffff",
        iconFile: {
          id: null,
          url: null,
        },
      } as IVariant & { index: number; iconType: IconType },
    ],
    thumbnailFile: {
      id: null,
      url: null,
    } as CustomFile,
    connectedProducts: [],
  });

  const [state, setState] = useState<ProductVisualiserState>({
    initialData: formState,
    validation: null,
    modalVisibility: false,
    bannerState: {
      content: null,
      visible: false,
    },
  });

  const isDirty = useMemo(
    () => JSON.stringify(formState) !== JSON.stringify(state.initialData),
    [formState, state.initialData],
  );

  const blocker = useBlocker(
    ({ currentLocation, nextLocation }) =>
      isDirty && currentLocation.pathname !== nextLocation.pathname,
  );

  useEffect(() => {
    if (blocker.state === "blocked") {
      const openBtn = document.getElementById(
        "open-unsaved-modal",
      ) as HTMLButtonElement | null;
      openBtn?.click();
    }
  }, [blocker.state]);

  const handleChange = useCallback(
    (value: unknown, fieldName: keyof ProductVisualiserState | string) => {
      if (fieldName.includes(".")) {
        const [parent, child] = fieldName.split(".") as [
          keyof ProductVisualiserState,
          string,
        ];
        setState((prev) => ({
          ...prev,
          [parent]: {
            ...(prev[parent] as unknown as Record<string, unknown>),
            [child]: value,
          },
        }));
      } else {
        setState((prev) => ({ ...prev, [fieldName]: value }));
      }
    },
    [],
  );

  const handleSubmit = () => {
    const validation = ProductVisualiserSchema.safeParse(formState);
    if (!validation.success) {
      handleChange(validation, "validation");
      const errorPayload = parseError(validation);
      const { error } = errorPayload;
      shopify.toast.show(`Couldn’t save. ${error}`, {
        duration: 5000,
        isError: true,
      });
      return;
    }

    const {
      name,
      status,
      metricUnit,
      imperialUnit,
      thumbnailFile,
      variants,
      connectedProducts,
    } = formState;

    const formData = new FormData();
    formData.append("name", name);

    if (thumbnailFile) {
      formData.append("thumbnailId", thumbnailFile.id as string);
      if (thumbnailFile.url instanceof File) {
        formData.append("thumbnailUrl", thumbnailFile.url);
      } else if (typeof thumbnailFile.url === "string") {
        formData.append("thumbnailUrl", thumbnailFile.url);
      } else {
        formData.append("thumbnailUrl", "");
      }
    }

    variants.forEach((variant, index) => {
      ["glbFile", "usdzFile", "iconFile"].forEach((fileKey) => {
        const fileId = (variant[fileKey as keyof IVariant] as CustomFile).id;
        const fileUrl = (variant[fileKey as keyof IVariant] as CustomFile).url;
        if (fileUrl) {
          formData.append(
            `variant${capitalize(fileKey)}Ids[${index}]`,
            fileId as string,
          );
          formData.append(
            `variant${capitalize(fileKey)}Urls[${index}]`,
            fileUrl as Blob,
          );
        }
      });
    });

    formData.append("variants", JSON.stringify(variants));
    formData.append("metricUnit", metricUnit);
    formData.append("imperialUnit", imperialUnit);
    formData.append("status", status);
    formData.append(
      "connectedProducts",
      JSON.stringify(
        connectedProducts.map((productID) => productID.toString()),
      ),
    );

    submit(formData, { method: "post", encType: "multipart/form-data" });
  };

  const handleDiscard = () => {
    navigate("/app/product-visualisers");
  };

  const handleHide = () => {
    if (blocker.state === "blocked") blocker.reset();
  };

  useEffect(() => {
    if (actionData?.error) {
      shopify.toast.show(`Couldn’t save. ${actionData?.error}`, {
        duration: 5000,
        isError: true,
      });
      handleChange(
        {
          content: actionData.error as string,
          visible: true,
        },
        "bannerState",
      );

      const timeout = setTimeout(() => {
        handleChange(
          {
            content: actionData.error as string,
            visible: true,
          },
          "bannerState",
        );
      }, 5000);

      return () => clearTimeout(timeout);
    }
  }, [actionData]);

  const actions = {
    primary: {
      content: "Save",
      accessibilityLabel: "Save action label",
      onClick: () => handleSubmit(),
      loading: isSubmitting,
      disabled: !isDirty,
    },
    secondary: {
      content: "Discard",
      accessibilityLabel: "Discard action label",
      onClick: () => handleDiscard(),
      disabled: isSubmitting || !isDirty,
    },
  };

  return (
    <PageLayout
      title="3D & AR Product Visualisers"
      showFooterPrimaryAction
      {...(currentPlan && { primaryAction: actions.primary })}
      {...(currentPlan && { secondaryAction: actions.secondary })}
    >
      <s-divider />
      <ProductVisualiserForm
        data={formState}
        setData={setFormState}
        validation={state.validation}
        bannerState={state.bannerState}
        setBannerState={(value) => handleChange(value, "bannerState")}
        onBack={handleDiscard}
      />
      <div style={{ display: "none" }}>
        <s-button
          id="open-unsaved-modal"
          commandFor="unsaved-modal-settings"
          command="--show"
        />
      </div>
      <s-modal
        id="unsaved-modal-settings"
        heading="Unsaved Changes"
        onHide={handleHide}
      >
        <s-text>
          You have unsaved changes. If you leave now, your changes will be lost.
          Are you sure you want to continue without saving?
        </s-text>
        <s-button
          slot="secondary-actions"
          commandFor="unsaved-modal-settings"
          command="--hide"
          onClick={handleHide}
        >
          Cancel
        </s-button>
        <s-button
          slot="primary-action"
          tone={ToneValue.Critical}
          variant={ButtonVariant.Primary}
          onClick={() => {
            if (blocker.state === "blocked") {
              blocker.proceed();
            } else {
              handleDiscard();
            }
          }}
          commandFor="unsaved-modal-settings"
          command="--hide"
        >
          Leave
        </s-button>
      </s-modal>
    </PageLayout>
  );
}
