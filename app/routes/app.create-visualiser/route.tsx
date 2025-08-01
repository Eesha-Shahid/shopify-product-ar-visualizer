import { useState, useCallback, useEffect } from "react"
import { 
  useNavigation, 
  useNavigate, 
  useSubmit, 
  useLoaderData, 
  Form as RemixForm, 
  useActionData, 
  useRouteLoaderData
} from "@remix-run/react"

import { 
  Divider, 
  BlockStack, 
  FormLayout, 
  Page, 
  Layout, 
  PageActions, 
  Banner } 
from "@shopify/polaris"

import { 
  AcceptedFileType, 
  ImperialUnit, 
  MetricUnit, 
  StatusType, 
  ToneValue } 
from "app/constants/enums"

import { 
  CustomTextfield, 
  ThumbnailPreview, 
  VariantPreview, 
  MeasurementUnits, 
  StatusPreview, 
  VariantsList, 
  ConnectedProducts,
  AccessRestricted
} 
from "app/components"
import { unstable_createMemoryUploadHandler, unstable_parseMultipartFormData } from "@remix-run/node";
import { capitalize, validateProductVisualiser } from "app/utils"
import { createProductVisualiser, fetchProductList } from "app/api"

// Types
import type { ActionFunction, LoaderFunction } from "@remix-run/node";
import type { IProductVisualiser, Variant } from "app/models"
import type { Product } from "app/components/product-visualiser/ConnectedProducts"
import type { VariantError } from "app/components/variant/VariantsList"
import type { RootData } from "../app"

export const action: ActionFunction = async ({ request }) => {
  try {
    const uploadHandler = unstable_createMemoryUploadHandler({ maxPartSize: 20 * 1024 * 1024});
    const formData = await unstable_parseMultipartFormData(request, uploadHandler)
    const formState = Object.fromEntries(formData);

    const {
      name, 
      metricUnit,
      imperialUnit,
      status,
      thumbnail,
      variants,
      connectedProducts
    } = formState;

    const parsedVisualiser: Omit<IProductVisualiser, "id" | "connectedProducts"> 
      & { connectedProducts: string[] } = {
      name: name as string,
      metricUnit: metricUnit as MetricUnit,
      imperialUnit: imperialUnit as ImperialUnit,
      status: status as StatusType,
      thumbnail: thumbnail as File,
      variants: (JSON.parse(variants as string) as Variant[]).map((variant, index) => ({
        ...variant,
        glbFile: formData.get(`variantGlbFiles[${index}]`) as File | null,
        usdzFile: formData.get(`variantUsdzFiles[${index}]`) as File | null,
        iconUrl: formData.get(`variantIconUrls[${index}]`) as File | null,
      })),
      connectedProducts: JSON.parse(connectedProducts as string) as string[],
    };

    console.log({ parsedVisualiser })
    console.log({ variants: parsedVisualiser.variants })

    return await createProductVisualiser(request, parsedVisualiser)
  } catch (error) {
    return Response.json(
      { error: error instanceof Error ? error.message : String(error) },
      { status: 500 }
    );
  }
};

export const loader: LoaderFunction = async ({ request }) => {
  const productsResponse = await fetchProductList(request)
  const productsData = await productsResponse.json();
  console.log({ productsData: productsData[0] })
  return Response.json({ products: productsData });
};

const CreateVisualiser = () => {
  const navigation = useNavigation();
  const navigate = useNavigate();
  const submit = useSubmit();
  const isSubmitting = navigation.state === "submitting";
  const { currentPlan } = useRouteLoaderData("routes/app") as RootData;
  const { products } = useLoaderData<{products: Product[]}>();
  const actionData = useActionData<{ error?: string }>();

  // States
  const [queryValue, setQueryValue] = useState<string | undefined>(undefined);
  const [bannerState, setBannerState] = useState<{
    content: string | null,
    visibile: boolean
  }>({
    content: null,
    visibile: false
  });

  const [formState, setFormState] = useState<{
    name: string,
    metricUnit: MetricUnit, 
    imperialUnit: ImperialUnit,
    status: StatusType,
    variants: Variant[],
    thumbnail: File | null,
    connectedProducts: { id: string, title?: string, thumbnail?: string }[]
  }>({
    name: "",
    metricUnit: MetricUnit.Milimeter,
    imperialUnit: ImperialUnit.Inches,
    status: StatusType.Active,
    variants: [],
    thumbnail: null,
    connectedProducts: [],
  });

  const [errorState, setErrorState] = useState<{
    name: string | null,
    variants: VariantError | null,
    thumbnail: string | null,
  }>({
    name: null,
    variants: null,
    thumbnail: null,
  });

  useEffect(() => {
    console.log({ "formState.variants": formState.variants })
  }, [formState.variants])

  const handleChange = useCallback((value: unknown, fieldName: string) => {
    setFormState(prev => ({ ...prev, [fieldName]: value }));
  }, []);

  const handleErrorChange = useCallback((value: unknown, fieldName: string) => {
    setErrorState(prev => ({ ...prev, [fieldName]: value }));
  }, []);

  const handleSubmit = useCallback((status: StatusType) => {
    const { valid, key, field, index, error } = validateProductVisualiser(formState as IProductVisualiser)
    console.log({formState})
    
    if (!valid && key) {
      const errorPayload = key === 'variants' ? { field, error, index } : error;
      handleErrorChange(errorPayload, key);
      setTimeout(() => handleErrorChange(undefined, key), 3000);
      return;
    }

    const { name, metricUnit, imperialUnit, thumbnail, variants, connectedProducts } = formState;

    const formData = new FormData();
    formData.append("name", name);
    // const sanitizedVariants = sanitizeVariants(variants, "variant", formData);
    variants.forEach((variant, index) => {
      ['glbFile', 'usdzFile', 'iconUrl'].forEach((fileKey) => {
        const file = variant[fileKey as keyof Variant];
        if (file) {
          console.log({ field: `variant${capitalize(fileKey)}s[${index}]` })
          formData.append(`variant${capitalize(fileKey)}s[${index}]`, file as Blob);
          if (fileKey === 'glbFile') variant.glbFile = null;
          else if (fileKey === 'usdzFile') variant.usdzFile = null;
          else if (fileKey === 'iconUrl') variant.iconUrl = null;
        }
      });
    });
    formData.append("variants", JSON.stringify(variants));
    formData.append("thumbnail", thumbnail as File);
    formData.append("metricUnit", metricUnit);
    formData.append("imperialUnit", imperialUnit);
    formData.append("status", status);
    formData.append("connectedProducts", JSON.stringify(connectedProducts.map(({ id }) => id)));
    console.log("Sent data: ",  {
      name,
      variants: JSON.stringify(variants),
      thumbnail,
      metricUnit,
      imperialUnit,
      status,
      connectedProducts: JSON.stringify(connectedProducts.map(({ id }) => id))
    })
    submit(formData, { method: "post", encType: "multipart/form-data" });

    }, [formState, handleErrorChange, submit]);

  useEffect(() => {
    if (actionData?.error) {
      setBannerState({ content: actionData.error, visibile: true });

      // const timeout = setTimeout(() => {
      //   setBannerState({ content: null, visibile: false });
      // }, 3000);

      // return () => clearTimeout(timeout);
    }
  }, [actionData]);
  
  const sectionOneMarkup = () => (
    <BlockStack gap={'1000'}>
      <CustomTextfield
        label="Name"
        currentValue={formState.name}
        onChange={(value) => handleChange(value, "name")}
        error={errorState.name ?? undefined}
        insideCard
      />
      <VariantsList
        variants={formState.variants} 
        setVariants={(variants) => {
          handleChange(variants, "variants")
        }}
        error={errorState.variants ?? undefined}
      />
      <MeasurementUnits
        value={{
          metric: formState?.metricUnit as string,
          imperial: formState?.imperialUnit as string
        }}
        onChange={{
          metric: (value) => handleChange(value, "metricUnit"),
          imperial: (value) => handleChange(value, "imperialUnit")
        }}
      />
      <ConnectedProducts 
        products={products} 
        connectedProducts={formState.connectedProducts} 
        isSubmitting={isSubmitting}
        onSave={(items) => {
          handleChange(items, "connectedProducts")
        }}
        onRemove={(id) => handleChange(
          formState.connectedProducts.filter(product => product.id !== id),
          "connectedProducts"
        )}
        queryValue={queryValue} 
        onQueryChange={(val) => setQueryValue(val)}
      />
    </BlockStack>
  )

  const sectionTwoMarkup = () => (
    <BlockStack gap={'1000'}>
      <StatusPreview
        options={Object.values(StatusType).filter((status) => status !== StatusType.Disabled)}
        currentValue={formState.status} 
        onChange={(value) => handleChange(value, "status")}
      />
      <ThumbnailPreview
        acceptedTypes={[AcceptedFileType.JPEG, AcceptedFileType.PNG]}
        onChange={(files: any) => handleChange(files, 'thumbnail')}
        error={errorState.thumbnail ?? undefined}
      />
      <VariantPreview 
        variants={formState.variants}
        currentUnit={{
          metric: formState.metricUnit,
          imperial: formState.imperialUnit
        }}
      />
    </BlockStack>
  )


  const actions = {
    back: { 
      content: 'Back to Visualisers', 
      url: '/app/product-visualisers'
    },
    primary: {
      content: 'Save',
      accessibilityLabel: 'Save action label',
      onAction: () => handleSubmit(formState.status),
      loading: isSubmitting
    },
    secondary: {
      header: [{
        content: 'Discard',
        accessibilityLabel: 'Discard action label',
        onAction: () => navigate('/app/product-visualisers')
      }],
      footer: [{
        content: 'Archive Product Visualizer',
        accessibilityLabel: 'Archive action label',
        onAction: () => handleSubmit(StatusType.Archived),
        loading: isSubmitting
      }]
    },
  }

  const renderForm = () => {
    return (
      <RemixForm method="post">
        <FormLayout>
          {bannerState.visibile && 
            <Banner 
              title="Error" 
              onDismiss={() => setBannerState({ content: null, visibile: false })}
              tone={ToneValue.Critical}>
              <p>{bannerState.content}</p>
            </Banner>
          }
          <Layout>
            <Layout.Section>{sectionOneMarkup()}</Layout.Section>
            <Layout.Section variant="oneThird">{sectionTwoMarkup()}</Layout.Section>
          </Layout>
          <PageActions
            primaryAction={actions.primary}
            secondaryActions={actions.secondary.footer}
          />
        </FormLayout>
      </RemixForm>
    )
  }

  return (
    <Page 
      fullWidth
      title='Create New Visualiser'
      backAction={actions.back}
      {...(currentPlan && { primaryAction: actions.primary })}
      {...(currentPlan && { secondaryActions: actions.secondary.header })}
      primaryAction={actions.primary}
      secondaryActions={actions.secondary.header}
    >
      <Divider />
      {currentPlan? renderForm() : <AccessRestricted/>}
    </Page>
  )
}

export default CreateVisualiser;