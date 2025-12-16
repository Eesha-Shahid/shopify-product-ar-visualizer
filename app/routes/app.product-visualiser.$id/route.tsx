import { useCallback, useEffect, useState } from "react";
import { TitleBar } from "@shopify/app-bridge-react";
import { AcceptedFileType, StatusType, ToneValue } from "app/constants/enums";
import { HttpError } from "app/utils/error";
import { authenticate } from "app/shopify.server";
import {
  useLoaderData,
  useNavigate,
  useNavigation,
  useSubmit,
} from "@remix-run/react";
import {
  BlockStack,
  Divider,
  FormLayout,
  Layout,
  Page,
  PageActions,
} from "@shopify/polaris";


import {
  redirect,
  unstable_createMemoryUploadHandler,
  unstable_parseMultipartFormData,
} from "@remix-run/node";

import {
  CustomTextfield,
  MeasurementUnits,
  StatusPreview,
  ThumbnailPreview,
  VariantPreview,
  VariantsList,
  ConnectedProducts,
  CustomModal,
} from "app/components";

import {
  deleteProductVisualiser,
  getConnectedProducts,
  getProductList,
  getProductVisualiserByID,
  deleteConnectedProduct,
  updateConnectedProducts,
  updateProductVisualiser,
} from "app/api";

import {
  capitalize,
  getFileUrl,
  prepareFailedResponse,
  prepareSuccessResponse,
  resolveAll,
  validateProductVisualiser,
} from "app/utils";

// Types
import type { ActionFunction, LoaderFunction } from "@remix-run/node";
import type { ImperialUnit, MetricUnit } from "app/constants/enums";
import type { Product } from "app/components/product-visualiser/ConnectedProducts";
import type { IVariant, IProductVisualiser, CustomFile } from "app/models";
import type { VariantError } from "app/components/variant/VariantsList";
import type { ResponsePayload } from 'app/utils';

export const loader: LoaderFunction = async ({ request, params }) => {
  const { session } = await authenticate.admin(request);
  const { id } = params;
  const numericId = Number(id);

  if (!id || isNaN(numericId)) {
    throw new HttpError("Missing or invalid visualiser ID", 400);
  }

  try {
    const [productVisualiser, connectedProducts, products] = await resolveAll([
      getProductVisualiserByID(session.shop, numericId),
      getConnectedProducts(numericId),
      getProductList(request, numericId),
    ]);

    return prepareSuccessResponse(
      {
        productVisualiser: productVisualiser.data,
        connectedProducts: connectedProducts.data,
        products: products.data,
      },
      "Product Visualiser Data Fetched Successfully",
    );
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

  const uploadHandler = unstable_createMemoryUploadHandler({
    maxPartSize: 20 * 1024 * 1024,
  });
  const formData = await unstable_parseMultipartFormData(
    request,
    uploadHandler,
  );
  try {
    if (!id) {
      throw new HttpError("Missing Visualiser ID", 400);
    }

    switch (formData.get("formAction")) {
      case "remove-product":
        return await deleteConnectedProduct(
          numericId,
          String(formData.get("productID")),
        );

      case "connect-products":
        return await updateConnectedProducts(
          numericId,
          JSON.parse(String(formData.get("newConnections"))) as string[],
          JSON.parse(String(formData.get("removedConnections"))) as string[],
        );

      case "delete-visualiser":
        await deleteProductVisualiser(admin, session.shop, numericId);
        return redirect("/app/product-visualisers");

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
          }) as any;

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

        await updateProductVisualiser(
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
        );
        return redirect("/app/product-visualisers");
      }
    }
  } catch (error) {
    if (error instanceof HttpError) {
      return prepareFailedResponse(error.message, null, error.status);
    }
    switch(formData.get("formAction")) {
      case "remove-product":
        return prepareFailedResponse(error, "Failed to Remove Products");
      case "connect-products": 
        return prepareFailedResponse(error, "Failed to Connect Products");
      case "delete-visualiser":
        return prepareFailedResponse(error, "Failed to Delete Product Visualiser");
      default:
        return prepareFailedResponse(error, "Failed to Update Product Visualiser");
    }
  }
};

export default function ProductVisualiser() {
  const submit = useSubmit();
  const navigation = useNavigation();
  const navigate = useNavigate();
  const isSubmitting = navigation.state === "submitting";

  const { data } = useLoaderData<
    ResponsePayload<{
      productVisualiser: IProductVisualiser;
      products: Product[];
      connectedProducts: { id: string }[];
    }>
  >();
  const { productVisualiser, products, connectedProducts } = data;
  const [queryValue, setQueryValue] = useState<string | undefined>(undefined);
  const [confirmationModal, setConfirmationModal] = useState<boolean>(false);
  const [editedData, setEditedData] = useState<IProductVisualiser | null>(null);
  const [errorState, setErrorState] = useState<{
    name: string | null;
    variants: VariantError | null;
    thumbnail: string | null;
  }>({
    name: null,
    variants: null,
    thumbnail: null,
  });

  useEffect(() => {
    if (productVisualiser) {
      setEditedData({
        ...productVisualiser,
        variants:
          productVisualiser.variants?.map((variant) => ({
            ...variant,
            glbFile: (variant.glbFile as CustomFile) ?? { id: null, url: null },
            usdzFile: (variant.usdzFile as CustomFile) ?? {
              id: null,
              url: null,
            },
            iconFile: (variant.iconFile as CustomFile) ?? {
              id: null,
              url: null,
            },
          })) ?? [],
        thumbnailFile: productVisualiser.thumbnailFile as CustomFile,
      });
    }
  }, [productVisualiser]);

  const handleChange = useCallback(
    <K extends keyof IProductVisualiser>(
      value: IProductVisualiser[K],
      fieldName: K,
    ) => {
      setEditedData((prev) => {
        if (!prev) return prev;
        return { ...prev, [fieldName]: value };
      });
    },
    [],
  );

  const handleErrorChange = useCallback((value: unknown, fieldName: string) => {
    setErrorState((prev) => ({ ...prev, [fieldName]: value }));
  }, []);

  const handleSubmit = useCallback(
    (status: StatusType) => {
      if (!editedData) return;
      const { valid, key, field, index, error } = validateProductVisualiser(
        editedData as IProductVisualiser,
      );

      if (!valid && key) {
        const errorPayload =
          key === "variants" ? { field, error, index } : error;
        handleErrorChange(errorPayload, key);
        setTimeout(() => handleErrorChange(undefined, key), 3000);
        return;
      }

      const formData = new FormData();
      const { name, metricUnit, imperialUnit, thumbnailFile, variants } =
        editedData;

      formData.append("formAction", "update-visualiser");
      formData.append("name", name);
      formData.append("metricUnit", metricUnit);
      formData.append("imperialUnit", imperialUnit);
      formData.append("status", status);
      formData.append(
        "previousThumbnailId",
        (productVisualiser.thumbnailFile as CustomFile).id,
      );

      if (thumbnailFile) {
        formData.append("thumbnailId", thumbnailFile.id);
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
              fileId as any,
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
              fileId as any,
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

      submit(formData, { method: "post", encType: "multipart/form-data" });
    },
    [editedData, handleErrorChange, productVisualiser.variants, submit],
  );

  const handleConnectProduct = useCallback(
    (selected: string[]) => {
      const connected = connectedProducts.map((item) => item.id);
      const formData = new FormData();
      formData.append("formAction", "connect-products");
      formData.append(
        "newConnections",
        JSON.stringify(selected.filter((id) => !connected.includes(id))),
      );
      formData.append(
        "removedConnections",
        JSON.stringify(connected.filter((id) => !selected.includes(id))),
      );
      submit(formData, { method: "post", encType: "multipart/form-data" });
    },
    [connectedProducts, submit],
  );

  const handleRemoveProduct = useCallback(
    (id: string) => {
      const formData = new FormData();
      formData.append("formAction", "remove-product");
      formData.append("productID", id);
      submit(formData, { method: "post", encType: "multipart/form-data" });
    },
    [submit],
  );

  const handleDelete = useCallback(() => {
    const formData = new FormData();
    formData.append("formAction", "delete-visualiser");
    submit(formData, { method: "post", encType: "multipart/form-data" });
  }, [submit]);

  const sectionOneMarkup = () => (
    <BlockStack gap={"1000"}>
      <CustomTextfield
        label="Name"
        currentValue={editedData?.name as string}
        onChange={(value) => handleChange(value, "name")}
        error={errorState.name ?? undefined}
        insideCard
      />
      <VariantsList
        variants={editedData?.variants ?? []}
        setVariants={(updater) => {
          const nextVariants =
            typeof updater === "function"
              ? updater(editedData?.variants ?? [])
              : updater;
          handleChange(nextVariants, "variants");
        }}
        error={errorState.variants ?? undefined}
      />
      <MeasurementUnits
        value={{
          metric: editedData?.metricUnit as string,
          imperial: editedData?.imperialUnit as string,
        }}
        onChange={{
          metric: (value) => handleChange(value as MetricUnit, "metricUnit"),
          imperial: (value) =>
            handleChange(value as ImperialUnit, "imperialUnit"),
        }}
      />
      <ConnectedProducts
        products={products}
        connectedProducts={connectedProducts}
        onSave={(items) => handleConnectProduct(items.map((item) => item.id))}
        onRemove={(id) => handleRemoveProduct(id)}
        isSubmitting={isSubmitting}
        queryValue={queryValue}
        onQueryChange={(val) => setQueryValue(val)}
      />
    </BlockStack>
  );

  const sectionTwoMarkup = () => (
    <BlockStack gap={"1000"}>
      <StatusPreview
        options={Object.values(StatusType).filter(
          (status) => status !== StatusType.Disabled,
        )}
        currentValue={editedData?.status as StatusType}
        onChange={(value) => handleChange(value as StatusType, "status")}
      />
      <ThumbnailPreview
        value={getFileUrl(editedData?.thumbnailFile as CustomFile) as string}
        acceptedTypes={[AcceptedFileType.JPEG, AcceptedFileType.PNG]}
        onChange={(files: any) =>
          handleChange(
            {
              id: editedData?.thumbnailFile?.id ?? null,
              url: files,
            } as CustomFile,
            "thumbnailFile",
          )
        }
        error={errorState.thumbnail ?? undefined}
      />
      <VariantPreview
        variants={editedData?.variants ?? []}
        currentUnit={{
          metric: editedData?.metricUnit as MetricUnit,
          imperial: editedData?.imperialUnit as ImperialUnit,
        }}
      />
    </BlockStack>
  );

  const actions = {
    back: {
      content: "Back to Visualisers",
      url: "/app/product-visualisers",
    },
    primary: {
      content: "Save",
      accessibilityLabel: "Save action label",
      onAction: () => handleSubmit(editedData?.status ?? StatusType.Active),
      loading: isSubmitting,
    },
    secondary: {
      header: [
        {
          content: "Discard",
          accessibilityLabel: "Discard action label",
          onAction: () => navigate("/app/product-visualisers"),
          loading: isSubmitting,
        },
      ],
      footer: [
        {
          content: "Archive Product Visualizer",
          accessibilityLabel: "Archive action label",
          onAction: () => handleSubmit(StatusType.Archived),
          loading: isSubmitting,
        },
        {
          content: "Delete Product Visualizer",
          destructive: true,
          accessibilityLabel: "Delete action label",
          onAction: () => setConfirmationModal(true),
          loading: isSubmitting,
        },
      ],
    },
  };

  return (
    <Page
      fullWidth
      title={editedData?.name}
      backAction={actions.back}
      primaryAction={actions.primary}
      secondaryActions={actions.secondary.header}
    >
      <Divider />
      <CustomModal
        content={{
          title: "Delete Visualiser",
          subtitle:
            "Are you sure you want to delete this visualiser? This action cannot be undone.",
        }}
        modal={{
          open: confirmationModal,
          setModal: setConfirmationModal,
        }}
        actions={{
          primary: {
            tone: ToneValue.Critical,
            content: "Delete",
            onAction: handleDelete,
          },
        }}
      />
      <TitleBar title={editedData?.name} />
      <FormLayout>
        {editedData && (
          <Layout>
            <Layout.Section>{sectionOneMarkup()}</Layout.Section>
            <Layout.Section variant="oneThird">
              {sectionTwoMarkup()}
            </Layout.Section>
          </Layout>
        )}
        <PageActions
          primaryAction={actions.primary}
          secondaryActions={actions.secondary.footer}
        />
      </FormLayout>
    </Page>
  );
}
