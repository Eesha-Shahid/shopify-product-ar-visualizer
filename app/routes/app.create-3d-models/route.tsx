import { Accordion, NewModelForm, PageLayout } from "app/components";
import { authenticate } from "app/shopify.server";
import { getProductList, sendNewModelRequest } from "app/api";
import { prepareFailedResponse, resolveAll } from "app/utils";

// Types
import type { ActionFunctionArgs, LoaderFunction, LoaderFunctionArgs } from "react-router";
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
    const { admin } = await authenticate.admin(request);
    const [products] = await resolveAll([getProductList(admin)]);
    return { products: products.data };
  } catch (error) {
    return prepareFailedResponse(error, "Failed to Fetch Create 3D Model Data");
  }
};

export default function Create3DModel() {
  const renderFAQs = () => (
    <s-stack rowGap="large-200">
      <text style={{ fontSize: "1rem", fontWeight: "400" }}>FAQs</text>
      <Accordion
        items={[
          {
            title: "What is this 3D modeling service for?",
            content:
              "This service is designed for businesses that want to showcase their products in 3D and augmented reality, allowing customers to view them in their own space. We create high-quality 3D models that integrate seamlessly with our 3D and AR visualiser on your Shopify store.",
          },
          {
            title: "What do I need to provide to request a 3D model?",
            content: (
              <s-stack gap='small'>
                <s-paragraph>
                  Please provide clear product photos showing the front, side,
                  back, and angled views, along with product dimensions and any
                  available reference materials. This helps us understand your
                  product in detail to ensure accurate modeling.
                </s-paragraph>
                <s-paragraph>
                  You may already have many of these images on your product
                  pages. In most cases, those are sufficient for us to begin.
                </s-paragraph>
                <s-paragraph>
                  If available, we also recommend sharing flat, seamless texture
                  images such as fabric patterns or surface materials. These
                  enhance the realism and detail of the final 3D model.
                </s-paragraph>
              </s-stack>
            ),
          },
          {
            title: "How long does it take to get a 3D model?",
            content:
              "Standard delivery takes between 5 to 15 business days, depending on the complexity of the product and the number of models required. We will keep you informed throughout the process.",
          },
          {
            title: "Can I request changes to the 3D model?",
            content:
              "Yes. One round of revision is included after delivery. Additional changes can be accommodated upon request and may incur additional charges.",
          },
          {
            title: "How much does the 3D modeling service cost?",
            content: (
              <s-stack gap='small'>
                <s-paragraph>
                  The cost varies based on the complexity of the product.
                </s-paragraph>
                <s-paragraph>
                  Pricing typically starts at USD 80 for simple models, around
                  USD 250 for models of medium complexity, and from USD 600 for
                  highly detailed or complex models.
                </s-paragraph>
                <s-paragraph>
                  Once you submit your request, we will review your product and
                  provide a tailored quotation with no obligation.
                </s-paragraph>
              </s-stack>
            ),
          },
        ]}
      />
    </s-stack>
  );

  return (
    <PageLayout>
      <s-stack gap='large-500'>
        <NewModelForm/>
        {renderFAQs()}
      </s-stack>
    </PageLayout>
  )
}
