import { BlockStack, Box, Page, Text } from "@shopify/polaris";
import { Accordion, NewModelForm } from "app/components";
import { authenticate } from "app/shopify.server";
import { getProductList, sendNewModelRequest } from "app/api";
import {
  prepareFailedResponse,
  prepareSuccessResponse,
  resolveAll,
} from "app/utils";

// Types
import type {
  ActionFunctionArgs,
  LoaderFunction,
  LoaderFunctionArgs,
} from "@remix-run/node";
import type { NewModelFormType } from "app/models";

export const action = async ({ request }: ActionFunctionArgs) => {
  const { session } = await authenticate.admin(request);
  const formData = Object.fromEntries(await request.formData());
  return await sendNewModelRequest({
    ...(formData as unknown as NewModelFormType),
    products: JSON.parse(formData.products as string),
    shop: `https://${session.shop}`,
  });
};

export const loader: LoaderFunction = async ({
  request,
}: LoaderFunctionArgs) => {
  try {
    const [products] = await resolveAll([getProductList(request)]);
    return prepareSuccessResponse(
      { products: products.data },
      "Create 3D Model Data Fetched Successfully",
    );
  } catch (error) {
    return prepareFailedResponse(error, "Failed to Fetch Create 3D Model Data");
  }
};

export default function Create3DModel() {
  const renderFAQs = () => (
    <>
      <Text variant="headingXl" as="h2">
        FAQs
      </Text>
      <Accordion
        items={[
          {
            id: 1,
            title: "What is this 3D modeling service for?",
            content:
              "This service is designed for businesses that want to showcase their products in 3D and augmented reality, allowing customers to view them in their own space. We create high-quality 3D models that integrate seamlessly with our 3D and AR visualiser on your Shopify store.",
          },
          {
            id: 2,
            title: "What do I need to provide to request a 3D model?",
            content: (
              <BlockStack gap={"400"}>
                <Text as="p">
                  Please provide clear product photos showing the front, side,
                  back, and angled views, along with product dimensions and any
                  available reference materials. This helps us understand your
                  product in detail to ensure accurate modeling.
                </Text>
                <Text as="p">
                  You may already have many of these images on your product
                  pages. In most cases, those are sufficient for us to begin.
                </Text>
                <Text as="p">
                  If available, we also recommend sharing flat, seamless texture
                  images such as fabric patterns or surface materials. These
                  enhance the realism and detail of the final 3D model.
                </Text>
              </BlockStack>
            ),
          },
          {
            id: 3,
            title: "How long does it take to get a 3D model?",
            content:
              "Standard delivery takes between 5 to 15 business days, depending on the complexity of the product and the number of models required. We will keep you informed throughout the process.",
          },
          {
            id: 4,
            title: "Can I request changes to the 3D model?",
            content:
              "Yes. One round of revision is included after delivery. Additional changes can be accommodated upon request and may incur additional charges.",
          },
          {
            id: 5,
            title: "How much does the 3D modeling service cost?",
            content: (
              <BlockStack gap={"400"}>
                <Text as="p">
                  The cost varies based on the complexity of the product.
                </Text>
                <Text as="p">
                  Pricing typically starts at USD 80 for simple models, around
                  USD 250 for models of medium complexity, and from USD 600 for
                  highly detailed or complex models.
                </Text>
                <Text as="p">
                  Once you submit your request, we will review your product and
                  provide a tailored quotation with no obligation.
                </Text>
              </BlockStack>
            ),
          },
        ]}
      />
    </>
  );

  return (
    <Page fullWidth title="Create 3D Model">
      <Box paddingBlockEnd={"1000"}>
        <BlockStack gap={"800"}>
          <NewModelForm />
          {renderFAQs()}
        </BlockStack>
      </Box>
    </Page>
  );
}
