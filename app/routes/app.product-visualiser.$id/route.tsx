import { useCallback, useEffect, useMemo, useState } from "react";
import { Product } from "@shopify/app-bridge-react";
import {
  StatusType,
  ToneValue,
  ButtonVariant,
  IconType,
  ImperialUnit,
  MetricUnit,
} from "app/constants/enums";
import { HttpError } from "app/utils/error";
import { authenticate } from "app/shopify.server";
import {
  useLoaderData,
  useNavigate,
  useNavigation,
  useSubmit,
  useActionData,
  redirect,
  useBlocker,
} from "react-router";
import {
  deleteProductVisualiser,
  getAllProducts,
  getConnectedProducts,
  getProductVisualiserByID,
  updateConnectedProducts,
  updateProductVisualiser,
} from "app/api";
import { PageLayout, ProductVisualiserForm } from "app/components";
import {
  capitalize,
  parseError,
  prepareFailedResponse,
  resolveAll,
} from "app/utils";

// Types
import type { ActionFunction, LoaderFunction } from "react-router";
import { ProductVisualiserSchema } from "app/definitions/validators/product-visualiser";
import { IVariant, IProductVisualiser, CustomFile } from "app/models";
import {
  ProductVisualiserFormState,
  ProductVisualiserState,
} from "app/components/product-visualiser/types";

export const loader: LoaderFunction = async ({ request, params }) => {
  const { session, admin } = await authenticate.admin(request);
  const { id } = params;
  const numericId = Number(id);
  const shop = session.shop;

  if (!id || isNaN(numericId)) {
    throw new HttpError("Missing or invalid visualiser ID", 400);
  }

  try {
    const [productVisualiser, connectedProducts, products] = await resolveAll([
      getProductVisualiserByID(shop, numericId),
      getConnectedProducts(shop, numericId),
      getAllProducts(admin, shop, numericId),
    ]);

    return {
      productVisualiser: productVisualiser.data,
      connectedProducts: connectedProducts.data,
      products: products.data,
    };
  } catch (error) {
    if (error instanceof HttpError) {
      return prepareFailedResponse(error.message, null, error.status);
    }
    return prepareFailedResponse(
      error,
      "Failed to Load Product Visualiser Data",
    );
  }
};

export const action: ActionFunction = async ({ request, params }) => {
  const { admin, session } = await authenticate.admin(request);
  const { id } = params;
  const numericId = Number(id);

  const formData = await request.formData();
  try {
    if (!id) {
      throw new HttpError("Missing Visualiser ID", 400);
    }

    switch (formData.get("formAction")) {
      case "delete": {
        const [deleteResponse] = await resolveAll([
          deleteProductVisualiser(admin, session.shop, numericId),
        ]);
        if (deleteResponse.error) throw new Error(deleteResponse.error);
        return redirect("/app/product-visualisers");
      }
      default: {
        const getCustomFile = (
          prefix: string,
          index: number,
        ): Omit<CustomFile, "id"> & { id: string | null } =>
          ({
            id:
              formData.get(`${prefix}Ids[${index}]`) === "null"
                ? null
                : formData.get(`${prefix}Ids[${index}]`),
            url: formData.get(`${prefix}Urls[${index}]`) as
              | File
              | string
              | null,
          }) as Omit<CustomFile, "id"> & { id: string | null };

        const parseVariantsWithFiles = (prefix: string, variants: IVariant[]) =>
          variants.map((variant, index) => ({
            ...variant,
            glbFile: getCustomFile(`${prefix}VariantGlbFile`, index),
            usdzFile: getCustomFile(`${prefix}VariantUsdzFile`, index),
            iconFile: getCustomFile(`${prefix}VariantIconFile`, index),
          })) as IVariant[];

        const rawUpdatedVariants = JSON.parse(
          formData.get("updatedVariants") as string,
        ) as IVariant[];
        const rawPreviousVariants = JSON.parse(
          formData.get("previousVariants") as string,
        ) as IVariant[];

        const updatedVariants = parseVariantsWithFiles(
          "updated",
          rawUpdatedVariants,
        );
        const previousVariants = parseVariantsWithFiles(
          "previous",
          rawPreviousVariants,
        );

        const [visualiserResponse, connectedProductResponse] = await resolveAll(
          [
            updateProductVisualiser(
              admin,
              {
                id: numericId,
                shop: session.shop,
                name: formData.get("name") as string,
                metricUnit: formData.get("metricUnit") as MetricUnit,
                imperialUnit: formData.get("imperialUnit") as ImperialUnit,
                status: formData.get("status") as StatusType,
                variants: updatedVariants,
                thumbnailFile: {
                  id: formData.get("thumbnailId") as string,
                  url: formData.get("thumbnailUrl") as string,
                },
              },
              {
                thumbnailId: formData.get("previousThumbnailId") as string,
                variants: previousVariants,
              },
            ),
            updateConnectedProducts(
              session.shop,
              numericId,
              JSON.parse(String(formData.get("newConnections"))) as string[],
              JSON.parse(
                String(formData.get("removedConnections")),
              ) as string[],
            ),
          ],
        );
        if (visualiserResponse.error) throw new Error(visualiserResponse.error);
        else if (connectedProductResponse.error)
          throw new Error(connectedProductResponse.error);
        return { success: true, message: visualiserResponse?.message };
      }
    }
  } catch (error) {
    if (error instanceof HttpError) {
      return prepareFailedResponse(error.message, null, error.status);
    }
    switch (formData.get("formAction")) {
      case "delete":
        return prepareFailedResponse(
          error,
          "Failed to Delete Product Visualiser",
        );
      default:
        return prepareFailedResponse(
          error,
          "Failed to Update Product Visualiser",
        );
    }
  }
};

export default function ProductVisualiser() {
  const submit = useSubmit();
  const navigation = useNavigation();
  const navigate = useNavigate();
  const isSubmitting = navigation.state === "submitting";
  const isSaving =
    isSubmitting && navigation.formData?.get("formAction") === "save";
  const isDeleting =
    isSubmitting && navigation.formData?.get("formAction") === "delete";

  const actionData = useActionData();
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { productVisualiser, products, connectedProducts } = useLoaderData<{
    productVisualiser: IProductVisualiser;
    products: Product[];
    connectedProducts: { id: string }[];
  }>();

  const [editedData, setEditedData] =
    useState<ProductVisualiserFormState | null>(
      productVisualiser
        ? {
            ...productVisualiser,
            connectedProducts: connectedProducts.map((product) => product.id),
            variants:
              productVisualiser.variants?.map((variant) => ({
                ...variant,
                glbFile: (variant.glbFile as CustomFile) ?? {
                  id: null,
                  url: null,
                },
                usdzFile: (variant.usdzFile as CustomFile) ?? {
                  id: null,
                  url: null,
                },
                iconType: (variant.iconFile as CustomFile)
                  ? IconType.UploadImage
                  : IconType.SelectColour,
                iconFile: (variant.iconFile as CustomFile) ?? {
                  id: null,
                  url: null,
                },
                iconColour: (variant.iconFile as CustomFile)
                  ? "#FFFFFF"
                  : variant.iconColour,
              })) ?? [],
            thumbnailFile: productVisualiser.thumbnailFile as CustomFile,
          }
        : null,
    );

  const [state, setState] = useState<ProductVisualiserState>({
    initialData: editedData,
    validation: null,
    modalVisibility: false,
    bannerState: {
      content: null,
      visible: false,
    },
  });

  const isDirty = useMemo(
    () => JSON.stringify(editedData) !== JSON.stringify(state.initialData),
    [editedData, state.initialData],
  );

  const blocker = useBlocker(
    ({ currentLocation, nextLocation }) =>
      isDirty && currentLocation.pathname !== nextLocation.pathname,
  );

  useEffect(() => {
    if (blocker.state === "blocked") {
      const openBtn = document.getElementById("open-unsaved-modal") as HTMLElement | null;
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
    const validation = ProductVisualiserSchema.safeParse(editedData);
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

    if (!editedData) return;

    const { name, status, metricUnit, imperialUnit, thumbnailFile, variants } =
      editedData;

    const formData = new FormData();
    formData.append("formAction", "save");
    formData.append("name", name);
    formData.append("metricUnit", metricUnit);
    formData.append("imperialUnit", imperialUnit);
    formData.append("status", status);
    formData.append(
      "previousThumbnailId",
      (productVisualiser.thumbnailFile as CustomFile).id as string,
    );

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

    productVisualiser.variants.forEach((variant, index) => {
      ["glbFile", "usdzFile", "iconFile"].forEach((fileKey) => {
        const file = variant[fileKey as keyof IVariant] as CustomFile;
        const fileId = file ? file.id : null;
        const fileUrl = file ? file.url : null;
        if (fileUrl) {
          formData.append(
            `previousVariant${capitalize(fileKey)}Ids[${index}]`,
            fileId as string,
          );
          formData.append(
            `previousVariant${capitalize(fileKey)}Urls[${index}]`,
            fileUrl as unknown as Blob,
          );
        }
      });
    });

    variants.forEach((variant, index) => {
      ["glbFile", "usdzFile", "iconFile"].forEach((fileKey) => {
        const file = variant[fileKey as keyof IVariant] as CustomFile;
        const fileId = file ? file.id : null;
        const fileUrl = file ? file.url : null;
        if (fileUrl) {
          formData.append(
            `updatedVariant${capitalize(fileKey)}Ids[${index}]`,
            fileId as string,
          );
          formData.append(
            `updatedVariant${capitalize(fileKey)}Urls[${index}]`,
            fileUrl as unknown as Blob,
          );
        }
      });
    });

    formData.append(
      "previousVariants",
      JSON.stringify(productVisualiser.variants),
    );
    formData.append("updatedVariants", JSON.stringify(variants));

    formData.append(
      "newConnections",
      JSON.stringify(
        editedData.connectedProducts
          .map(String)
          .filter(
            (id) =>
              !connectedProducts.some((product) => String(product.id) === id),
          ),
      ),
    );
    formData.append(
      "removedConnections",
      JSON.stringify(
        connectedProducts
          .map((product) => String(product.id))
          .filter(
            (id) => !editedData.connectedProducts.map(String).includes(id),
          ),
      ),
    );

    submit(formData, { method: "post", encType: "multipart/form-data" });
  };

  const handleDelete = () => {
    const formData = new FormData();
    formData.append("formAction", "delete");
    submit(formData, { method: "post", encType: "multipart/form-data" });
  };

  const handleDiscard = () => {
    navigate("/app/product-visualisers");
  };

  const handleHide = () => {
    if (blocker.state === "blocked") blocker.reset();
  }

  useEffect(() => {
    if (actionData?.success) {
      shopify.toast.show(actionData.message, {
        duration: 5000,
      });
      setState((prev) => ({
        ...prev,
        initialData: editedData,
      }));
    } else if (actionData?.error) {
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
            content: null,
            visible: false,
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
      onClick: handleSubmit,
      loading: isSaving,
      disabled: !isDirty || isDeleting,
    },
    secondary: [
      {
        content: "Discard",
        accessibilityLabel: "Discard action label",
        onClick: () => handleDiscard(),
        disabled: isSaving || isDeleting || !isDirty,
      },
      {
        content: "Delete ",
        tone: ToneValue.Critical as "critical",
        accessibilityLabel: "Delete action label",
        onClick: () => {
          const openBtn = document.getElementById("open-delete-modal") as HTMLElement | null;
          openBtn?.click();
        },
        loading: isDeleting,
        disabled: isSaving,
      },
    ],
  };

  if (!editedData) return null;

  return (
    <PageLayout
      title="3D & AR Product Visualisers"
      showFooterPrimaryAction
      primaryAction={actions.primary}
      secondaryAction={actions.secondary}
    >
      <s-divider />
      <ProductVisualiserForm
        data={editedData}
        setData={
          setEditedData as React.Dispatch<
            React.SetStateAction<ProductVisualiserFormState>
          >
        }
        validation={state.validation}
        bannerState={state.bannerState}
        setBannerState={(value) => handleChange(value, "bannerState")}
        onBack={handleDiscard}
      />

      {/* Delete Modal */}
      <div style={{ display: "none" }}>
        <s-button
          id="open-unsaved-modal"
          commandFor="unsaved-modal-settings"
          command="--show"
        />
      </div>
      <s-modal id="delete-modal" heading={`Delete Product Visualiser`}>
        <s-text>{`Are you sure you want to delete this visualiser? This action cannot be undone.`}</s-text>
        <s-button
          slot="secondary-actions"
          commandFor="delete-modal"
          command="--hide"
        >
          Close
        </s-button>
        <s-button
          slot="primary-action"
          variant={ButtonVariant.Primary}
          tone={ToneValue.Critical}
          commandFor="delete-modal"
          command="--hide"
          onClick={() => handleDelete()}
        >
          Delete
        </s-button>
      </s-modal>

      {/* Unsaved Modal */}
      <div style={{ display: "none" }}>
        <s-button
          id="open-delete-modal"
          commandFor="delete-modal"
          command="--show"
        />
      </div>
      <s-modal id="unsaved-modal-settings" heading="Unsaved Changes" onHide={handleHide}>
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
