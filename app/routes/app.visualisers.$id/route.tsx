import { useCallback, useEffect, useState } from "react";
import { useLoaderData, useNavigate, useNavigation, useSubmit } from "@remix-run/react";
import { TitleBar } from "@shopify/app-bridge-react";
import { BlockStack, Divider, FormLayout, Layout, Page, PageActions } from "@shopify/polaris";
import { sanitizeVariants, validateProductVisualiser } from "app/utils";
import { unstable_createMemoryUploadHandler, unstable_parseMultipartFormData } from "@remix-run/node";
import { AcceptedFileType, StatusType, ToneValue } from "app/constants/enums";
import { 
  CustomTextfield, 
  MeasurementUnits, 
  StatusPreview, 
  ThumbnailPreview, 
  VariantPreview, 
  VariantsList, 
  ConnectedProducts, 
  CustomModal
} from 'app/components'
import { 
  deleteProductVisualiser, 
  fetchConnectedProducts, 
  fetchProductList, 
  fetchProductVisualiser, 
  removeConnectedProduct, 
  updateConnectedProducts, 
  updateProductVisualiser 
} 
from "app/api";

// Types
import type { ImperialUnit, MetricUnit} from "app/constants/enums";
import type { Product } from "app/components/product-visualiser/ConnectedProducts";
import type { Variant, IProductVisualiser } from "../../models";
import type { ActionFunction, LoaderFunction } from "@remix-run/node";
import type { VariantError } from "app/components/variant/VariantsList";

export const loader: LoaderFunction = async ({ request, params }) => {
  const { id } = params;
  const numericId = Number(id);

  let productVisualiser = null;
  let connectedProducts = null;
  
  if (id) {
    productVisualiser = await fetchProductVisualiser(numericId);
    connectedProducts = await fetchConnectedProducts(numericId);
  }
  else {
    return Response.json({ error: "Missing visualiser ID" }, { status: 400 });
  }

  const productsResponse = await fetchProductList(request, numericId)
  const productsData = await productsResponse.json();

  return Response.json(
    { productVisualiser, products: productsData, connectedProducts },
    { status: 200 });
};

export const action: ActionFunction = async ({ request, params }) => {
  try {
    const { id } = params;
    const numericId = Number(id);

    const uploadHandler = unstable_createMemoryUploadHandler({
      maxPartSize: 20 * 1024 * 1024
    });
    const formData = await unstable_parseMultipartFormData(
        request,
        uploadHandler
    );
    const formAction = formData.get("formAction");

    if (!id) {
      return Response.json({ error: "Missing visualiser ID" }, { status: 400 });
    }

    switch (formAction) {
      case "remove-product":
        await removeConnectedProduct(
          numericId,
          String(formData.get("productID"))
        );
        break;

      case "connect-products":
        return await updateConnectedProducts(
          numericId,
          JSON.parse(String(formData.get("newConnections"))) as string[],
          JSON.parse(String(formData.get("removedConnections"))) as string[]
        );
      
      case "delete-visualiser":
        return await deleteProductVisualiser(numericId);

      default: {
        const rawUpdatedVariants = JSON.parse(
          formData.get("updatedVariants") as string
        ) as Variant[];

        const updatedVariants = rawUpdatedVariants.map((variant, index) => {
          const glbFile =  formData.get(`updatedVariantGlbFiles[${index}]`) as File | null;
          const usdzFile = formData.get(`updatedVariantUsdzFiles[${index}]`) as File | null;
          const iconUrl = formData.get(`updatedVariantIconFiles[${index}]`) as File | null;
          return {
            ...variant,
            glbFile,
            usdzFile,
            iconUrl
          };
        });

        const rawPreviousVariants = JSON.parse(
          formData.get("previousVariants") as string
        ) as Variant[];

        const previousVariants = rawPreviousVariants.map((variant, index) => {
          const glbFile =  formData.get(`previousVariantGlbFiles[${index}]`) as File | null;
          const usdzFile = formData.get(`previousVariantUsdzFiles[${index}]`) as File | null;
          const iconUrl = formData.get(`previousVariantIconFiles[${index}]`) as File | null;
          return {
            ...variant,
            glbFile,
            usdzFile,
            iconUrl
          };
        });


        return await updateProductVisualiser(request,
          {
            id: numericId,
            name: formData.get("name") as string,
            metricUnit: formData.get("metricUnit") as MetricUnit,
            imperialUnit: formData.get("imperialUnit") as ImperialUnit,
            status: formData.get("status") as StatusType,
            variants: updatedVariants,
            thumbnail: formData.get("thumbnail") as string
          },
          previousVariants
        );
      }
    }

    return Response.json({ success: true });
  } catch (error) {
    console.error(error);
    return Response.json(
      { error: "Error updating product visualiser." },
      { status: 500 }
    );
  }
};

export default function ProductVisualiser() {
  const submit = useSubmit();
  const navigation = useNavigation();
  const navigate = useNavigate();
  const isSubmitting = navigation.state === "submitting";

  const { products, productVisualiser, connectedProducts } = useLoaderData<{ 
    productVisualiser: IProductVisualiser, 
    products: Product[],
    connectedProducts: { id: string }[] }
  >();

  const [editedData, setEditedData] = useState<IProductVisualiser | null>(null);

  const [errorState, setErrorState] = useState<{
    name: string | null,
    variants: VariantError | null,
    thumbnail: string | null,
  }>({
    name: null,
    variants: null,
    thumbnail: null,
  });

  const [queryValue, setQueryValue] = useState<string | undefined>(undefined);
  const [confirmationModal, setConfirmationModal] = useState<boolean>(false);

  useEffect(() => {
    if (productVisualiser) {
      setEditedData({
        ...productVisualiser,
        variants: productVisualiser.variants?.map(variant => ({
          ...variant,
          glbFile: variant.glbFile as string ?? null,
          usdzFile: variant.usdzFile as string ?? null,
          iconUrl: variant.iconUrl as string ?? null,
        })) ?? [],
        thumbnail: productVisualiser.thumbnail as string
      });
    }
  }, [productVisualiser])

  const handleChange = useCallback((value: unknown, fieldName: string) => {
    setEditedData(prev => {
      if (!prev) return prev;
      return { ...prev, [fieldName]: value } as IProductVisualiser;
    });
  }, []);

  const handleErrorChange = useCallback((value: unknown, fieldName: string) => {
    setErrorState(prev => ({ ...prev, [fieldName]: value }));
  }, []);

  const handleSubmit = useCallback((status: StatusType) => {
    if (!editedData) return;
    const { valid, key, field, index, error } = validateProductVisualiser(editedData as IProductVisualiser)
    
    if (!valid && key) {
      const errorPayload = key === 'variants' ? { field, error, index } : error;
      handleErrorChange(errorPayload, key);
      setTimeout(() => handleErrorChange(undefined, key), 3000);
      return;
    }

    const formData = new FormData();
    const { name, metricUnit, imperialUnit, thumbnail, variants } = editedData;

    formData.append("formAction", "update-visualiser");
    formData.append("name", name);
    formData.append("metricUnit", metricUnit);
    formData.append("imperialUnit", imperialUnit);
    formData.append("status", status);
    formData.append("thumbnail", thumbnail as File | string);

    const previousVariants = sanitizeVariants(productVisualiser.variants as Variant[], "previousVariant", formData);
    const updatedVariants = sanitizeVariants(variants, "updatedVariant", formData);
    formData.append("previousVariants", JSON.stringify(previousVariants));
    formData.append("updatedVariants", JSON.stringify(updatedVariants));
    
    submit(formData, { method: "post", encType: "multipart/form-data" });
  }, [editedData, handleErrorChange, productVisualiser.variants, submit]);

  const handleConnectProduct = useCallback((selected: string[]) => {
    const connected = connectedProducts.map((item) => item.id) 
    const formData = new FormData();
    formData.append("formAction", "connect-products");
    formData.append("newConnections", JSON.stringify(selected.filter((id) => !connected.includes(id))));
    formData.append("removedConnections", JSON.stringify(connected.filter((id) => !selected.includes(id))));
    submit(formData, { method: "post", encType: "multipart/form-data" });
  }, [connectedProducts, submit]);

  const handleRemoveProduct = useCallback((id: string) => {
    const formData = new FormData();
    formData.append("formAction", "remove-product");
    formData.append("productID", id)
    submit(formData, { method: "post", encType: "multipart/form-data" });
  },[submit])

  const handleDelete = useCallback(() => {
    const formData = new FormData();
    formData.append("formAction", 'delete-visualiser')
    submit(formData, { method: "post", encType: "multipart/form-data" });
  }, [submit]);

  const sectionOneMarkup = () => (
    <BlockStack gap={'1000'}>
      <CustomTextfield
        label="Name"
        currentValue={editedData?.name as string}
        onChange={(value) => handleChange(value, "name")}
        error={errorState.name ?? undefined}
        insideCard
      />
      <VariantsList
        variants={editedData?.variants ?? []}
        setVariants={(variants) => {
          handleChange(variants, "variants")
        }}
        error={errorState.variants ?? undefined}
      />
      <MeasurementUnits
        value={{
          metric: editedData?.metricUnit as string,
          imperial: editedData?.imperialUnit as string
        }}
        onChange={{
          metric: (value) => handleChange(value, "metricUnit"),
          imperial: (value) => handleChange(value, "imperialUnit")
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
  )

  const sectionTwoMarkup = () => (
    <BlockStack gap={'1000'}>
      <StatusPreview
        options={Object.values(StatusType).filter((status) => status !== StatusType.Disabled)}
        currentValue={editedData?.status as StatusType} 
        onChange={(value) => handleChange(value, "status")}
      />
      <ThumbnailPreview
        value={editedData?.thumbnail as string}
        acceptedTypes={[AcceptedFileType.JPEG, AcceptedFileType.PNG]}
        onChange={(files: any) => handleChange(files, 'thumbnail')}
        error={errorState.thumbnail ?? undefined}
      />
      <VariantPreview 
        variants={editedData?.variants?? []}
        currentUnit={{
          metric: editedData?.metricUnit as MetricUnit,
          imperial: editedData?.imperialUnit as ImperialUnit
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
      onAction: () => handleSubmit(editedData?.status ?? StatusType.Active),
      loading: isSubmitting
    },
    secondary: {
      header: [{
        content: 'Discard',
        accessibilityLabel: 'Discard action label',
        onAction: () => navigate('/app/product-visualisers')
      }],
      footer: [
        { 
          content: 'Archive Product Visualizer',
          accessibilityLabel: 'Archive action label',
          onAction: () => handleSubmit(StatusType.Archived),
          loading: isSubmitting 
        },
        { 
          content: 'Delete Product Visualizer', 
          destructive: true,
          accessibilityLabel: 'Delete action label',
          onAction: () => setConfirmationModal(true),
          loading: isSubmitting
        }
      ]
    },
  }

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
          subtitle: "Are you sure you want to delete this visualiser? This action cannot be undone."
        }}
        modal={{
          open: confirmationModal,
          setModal: setConfirmationModal
        }}
        actions={{
          primary: {
            tone: ToneValue.Critical,
            content: 'Delete',
            onAction: handleDelete
          }
        }}
      />
      <TitleBar title={editedData?.name}/>
      <FormLayout>
        {editedData && 
          <Layout>
            <Layout.Section>{sectionOneMarkup()}</Layout.Section>
            <Layout.Section variant="oneThird">{sectionTwoMarkup()}</Layout.Section>
          </Layout>
        }
        <PageActions
          primaryAction={actions.primary}
          secondaryActions={actions.secondary.footer}
        />
      </FormLayout>
    </Page>
  )
}