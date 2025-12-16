import { useState, useCallback, useEffect } from "react";

import {
  useNavigation,
  useNavigate,
  useSubmit,
  useLoaderData,
  Form as RemixForm,
  useActionData,
  useRouteLoaderData,
} from "@remix-run/react";

import {
  Divider,
  BlockStack,
  FormLayout,
  Page,
  Layout,
  PageActions,
  Banner,
} from "@shopify/polaris";

import {
  AcceptedFileType,
  ImperialUnit,
  MetricUnit,
  StatusType,
  ToneValue,
} from "app/constants/enums";

import {
  CustomTextfield,
  ThumbnailPreview,
  VariantPreview,
  MeasurementUnits,
  StatusPreview,
  ConnectedProducts,
  AccessRestricted,
  VariantsList,
} from "app/components";

import {
  redirect,
  unstable_createMemoryUploadHandler,
  unstable_parseMultipartFormData,
} from "@remix-run/node";

import {
  capitalize,
  prepareFailedResponse,
  prepareSuccessResponse,
  resolveAll,
  validateProductVisualiser,
} from "app/utils";

import { createProductVisualiser, getProductList } from "app/api";

// Types
import type {
  ActionFunction,
  ActionFunctionArgs,
  LoaderFunction,
  LoaderFunctionArgs,
} from "@remix-run/node";
import type {
  IRootData,
  IProductVisualiser,
  IVariant,
  CustomFile,
} from "app/models";
import type { Product } from "app/components/product-visualiser/ConnectedProducts";
import type { VariantError } from "app/components/variant/VariantsList";
import type { ResponsePayload } from 'app/utils';
import { authenticate } from "app/shopify.server";

interface FormState
  extends Omit<IProductVisualiser, "id" | "connectedProducts" | "shop"> {
  connectedProducts: { id: string; title?: string; thumbnail?: string }[];
}

export const action: ActionFunction = async ({
  request,
}: LoaderFunctionArgs) => {
  try {
    const { session } = await authenticate.admin(request);
    const uploadHandler = unstable_createMemoryUploadHandler({
      maxPartSize: 20 * 1024 * 1024,
    });
    const formData = await unstable_parseMultipartFormData(
      request,
      uploadHandler,
    );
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
      createProductVisualiser(request, parsedVisualiser)
    ])
    if (response.error) throw new Error(response.error)

    return redirect("/app/product-visualisers");
  } catch (error) {
    return prepareFailedResponse(error, "Failed to Create Product Visualiser");
  }
};

export const loader: LoaderFunction = async ({
  request,
}: ActionFunctionArgs) => {
  try {
    const [products] = await resolveAll([getProductList(request)]);
    return prepareSuccessResponse(
      { products: products.data },
      "Create Product Visualiser Data Fetched Successfully",
    );
  } catch (error) {
    return prepareFailedResponse(
      error,
      "Failed to Fetch Create Product Visualiser Data",
    );
  }
};

const CreateVisualiser = () => {
  const navigation = useNavigation();
  const navigate = useNavigate();
  const submit = useSubmit();
  const isSubmitting = navigation.state === "submitting";
  const { currentPlan } = useRouteLoaderData("routes/app") as IRootData;
  const { data, error, message } = useLoaderData<ResponsePayload<{ products: Product[] }>>();
  const { products } = data;
  const actionData = useActionData<ResponsePayload<null>>();

  const [queryValue, setQueryValue] = useState<string | undefined>(undefined);
  const [bannerState, setBannerState] = useState<{
    content: string | null;
    visibile: boolean;
  }>({
    content: null,
    visibile: false,
  });

  useEffect(() => {
    if (error && message) {
      shopify.toast.show(message);
    }
  }, [error, message])

  const [formState, setFormState] = useState<FormState>({
    name: "",
    metricUnit: MetricUnit.Milimeter,
    imperialUnit: ImperialUnit.Inches,
    status: StatusType.Active,
    variants: [
      {
        index: 1,
        id: 1,
        name: "",
        glbFile: {
          id: null,
          url: null,
        } as Omit<CustomFile, "id">,
        usdzFile: {
          id: null,
          url: null,
        } as Omit<CustomFile, "id">,
        iconColour: "#ffffff",
        iconFile: {
          id: null,
          url: null,
        } as Omit<CustomFile, "id">,
      } as IVariant & { index: number },
    ],
    thumbnailFile: {
      id: null,
      url: null,
    } as any,
    connectedProducts: [],
  });

  const [errorState, setErrorState] = useState<{
    name: string | null;
    variants: VariantError | null;
    thumbnailFile: string | null;
  }>({
    name: null,
    variants: null,
    thumbnailFile: null,
  });

  const handleChange = useCallback(
    <K extends keyof FormState>(
      value: FormState[K] | ((prevValue: FormState[K]) => FormState[K]),
      fieldName: K,
    ) => {
      setFormState((prev) => ({
        ...prev,
        [fieldName]:
          typeof value === "function"
            ? (value as (prevValue: FormState[K]) => FormState[K])(
                prev[fieldName],
              )
            : value,
      }));
    },
    [],
  );

  const handleErrorChange = (value: unknown, fieldName: string) => {
    setErrorState((prev) => ({ ...prev, [fieldName]: value }));
  };

  const handleSubmit = (status: StatusType) => {
    const { valid, key, field, index, error } = validateProductVisualiser(
      formState as IProductVisualiser,
    );
    if (!valid && key) {
      const errorPayload = key === "variants" ? { field, error, index } : error;
      handleErrorChange(errorPayload, key);
      setTimeout(() => handleErrorChange(undefined, key), 3000);
      return;
    }

    const {
      name,
      metricUnit,
      imperialUnit,
      thumbnailFile,
      variants,
      connectedProducts,
    } = formState;

    const formData = new FormData();
    formData.append("name", name);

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
      JSON.stringify(connectedProducts.map(({ id }) => id)),
    );
    submit(formData, { method: "post", encType: "multipart/form-data" });
  };

  useEffect(() => {
    if (actionData?.error) {
      setBannerState({ content: actionData.error, visibile: true });

      const timeout = setTimeout(() => {
        setBannerState({ content: null, visibile: false });
      }, 3000);

      return () => clearTimeout(timeout);
    }
  }, [actionData]);

  const sectionOneMarkup = () => (
    <BlockStack gap={"1000"}>
      <CustomTextfield
        label="Name"
        currentValue={formState.name}
        onChange={(value) => handleChange(value, "name")}
        error={errorState.name ?? undefined}
        insideCard
      />
      <VariantsList
        variants={formState.variants}
        setVariants={(updater) => {
          handleChange(
            typeof updater === "function"
              ? updater(formState?.variants ?? [])
              : updater,
            "variants",
          );
        }}
        error={errorState.variants ?? undefined}
      />
      <MeasurementUnits
        value={{
          metric: formState?.metricUnit as string,
          imperial: formState?.imperialUnit as string,
        }}
        onChange={{
          metric: (value) => handleChange(value as MetricUnit, "metricUnit"),
          imperial: (value) =>
            handleChange(value as ImperialUnit, "imperialUnit"),
        }}
      />
      <ConnectedProducts
        products={products}
        connectedProducts={formState.connectedProducts}
        isSubmitting={isSubmitting}
        onSave={(items) => {
          handleChange(items, "connectedProducts");
        }}
        onRemove={(id) =>
          handleChange(
            formState.connectedProducts.filter((product) => product.id !== id),
            "connectedProducts",
          )
        }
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
        currentValue={formState.status}
        onChange={(value) => handleChange(value as StatusType, "status")}
      />
      <ThumbnailPreview
        acceptedTypes={[AcceptedFileType.JPEG, AcceptedFileType.PNG]}
        onChange={(files: any) =>
          handleChange(
            { id: null, url: files } as unknown as CustomFile,
            "thumbnailFile",
          )
        }
        error={errorState.thumbnailFile ?? undefined}
      />
      <VariantPreview
        variants={formState.variants}
        currentUnit={{
          metric: formState.metricUnit,
          imperial: formState.imperialUnit,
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
      onAction: () => handleSubmit(formState.status),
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
      ],
    },
  };

  const renderForm = () => {
    return (
      <RemixForm method="post">
        <FormLayout>
          {bannerState.visibile && (
            <Banner
              title="Error"
              onDismiss={() =>
                setBannerState({ content: null, visibile: false })
              }
              tone={ToneValue.Critical}
            >
              <p>{bannerState.content}</p>
            </Banner>
          )}
          <Layout>
            <Layout.Section>{sectionOneMarkup()}</Layout.Section>
            <Layout.Section variant="oneThird">
              {sectionTwoMarkup()}
            </Layout.Section>
          </Layout>
          <PageActions
            primaryAction={actions.primary}
            secondaryActions={actions.secondary.footer}
          />
        </FormLayout>
      </RemixForm>
    );
  };

  return (
    <Page
      fullWidth
      title="Create New Visualiser"
      backAction={actions.back}
      {...(currentPlan && { primaryAction: actions.primary })}
      {...(currentPlan && { secondaryActions: actions.secondary.header })}
    >
      <Divider />
      {currentPlan ? renderForm() : <AccessRestricted />}
    </Page>
  );
};

export default CreateVisualiser;
