import { useState, useCallback, useEffect } from "react";
import {
  useNavigation,
  useNavigate,
  useRouteLoaderData,
  redirect,
  useSubmit,
  useActionData,
} from "react-router";
import {
  ImperialUnit,
  MetricUnit,
  StatusType,
  ToneValue,
  ButtonVariant,
  IconType,
} from "app/constants/enums";
import { PageLayout, ProductVisualiserForm } from "app/components";
import { capitalize, prepareFailedResponse, resolveAll } from "app/utils";
import { createProductVisualiser, getProductList } from "app/api";

// Types
import type {
  ActionFunction,
  ActionFunctionArgs,
  LoaderFunction,
  LoaderFunctionArgs,
} from "react-router";
import type {
  IRootData,
  IProductVisualiser,
  IVariant,
  CustomFile,
} from "app/models";
import { authenticate } from "app/shopify.server";
import { ProductVisualiserSchema } from "app/definitions/validators/product-visualiser";
import {
  ProductVisualiserFormState,
  ProductVisualiserState,
} from "app/components/product-visualiser/types";

export const action: ActionFunction = async ({
  request,
}: LoaderFunctionArgs) => {
  try {
    const { session, admin } = await authenticate.admin(request);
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
      createProductVisualiser(admin, parsedVisualiser),
    ]);
    if (response.error) throw new Error(response.error);

    return redirect("/app/product-visualisers");
  } catch (error) {
    return prepareFailedResponse(error, "Failed to Create Product Visualiser");
  }
};

export const loader: LoaderFunction = async ({
  request,
}: ActionFunctionArgs) => {
  try {
    const { admin } = await authenticate.admin(request);
    const [products] = await resolveAll([getProductList(admin)]);
    return { products: products.data };
  } catch (error) {
    return prepareFailedResponse(
      error,
      "Failed to Fetch Create Product Visualiser Data",
    );
  }
};

export default function CreateProductVisualiser() {
  const navigate = useNavigate();
  const navigation = useNavigation();
  const submit = useSubmit();
  const isSubmitting = navigation.state === "submitting";
  const actionData = useActionData();
  const { currentPlan } = useRouteLoaderData("routes/app") as IRootData;

  useEffect(() => {
    console.log({ state: navigation.state })
  }, [navigation.state])

  const [formState, setFormState] = useState<ProductVisualiserFormState>({
    name: "",
    metricUnit: MetricUnit.Milimeter,
    imperialUnit: ImperialUnit.Inches,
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
    } as any,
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
    isDirty: false,
    leaveDirty: false,
  });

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
            ...(prev[parent] as any),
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

  useEffect(() => {
    if (actionData?.error) {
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
      }, 3000);

      return () => clearTimeout(timeout);
    }
  }, [actionData]);

  const actions = {
    primary: {
      content: "Save",
      accessibilityLabel: "Save action label",
      onClick: () => handleSubmit(),
      loading: isSubmitting,
    },
    secondary: {
      content: "Discard",
      accessibilityLabel: "Discard action label",
      commandFor: "unsaved-modal",
      command: "--show" as "--show",
    },
  };

  const renderModal = () => (
    <s-modal id="unsaved-modal" heading="Unsaved Changes">
      <s-text>
        You have unsaved changes. If you leave now, your changes will be lost.
        Are you sure you want to continue without saving?
      </s-text>
      <s-button
        slot="secondary-actions"
        commandFor="unsaved-modal"
        command="--hide"
      >
        Cancel
      </s-button>
      <s-button
        slot="primary-action"
        variant={ButtonVariant.Primary}
        tone={ToneValue.Critical}
        commandFor="unsaved-modal"
        command="--hide"
        onClick={() => navigate("/app/product-visualisers")}
      >
        Leave
      </s-button>
    </s-modal>
  );

  return (
    <PageLayout
      title="3D & AR Product Visualisers"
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
      />
      {renderModal()}
    </PageLayout>
  );
}
