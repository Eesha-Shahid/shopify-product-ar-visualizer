import { authenticate } from "../../shopify.server";
import type { LoaderFunctionArgs } from "react-router";

export const loader = async ({ request }: LoaderFunctionArgs) => {
  const { redirect } =  await authenticate.admin(request);
  return redirect('/app/product-visualisers')
};

export default function Index() {
  return null;
}