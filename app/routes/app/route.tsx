import { Link, Outlet, useLoaderData, useRouteError } from "@remix-run/react";
import { boundary } from "@shopify/shopify-app-remix/server";
import { AppProvider } from "@shopify/shopify-app-remix/react";
import { NavMenu } from "@shopify/app-bridge-react";
import { authenticate } from "../../shopify.server";
import { getGeneralSettings } from "app/api";
import { CustomNavbar } from "app/components";
import polarisStyles from "@shopify/polaris/build/esm/styles.css?url";

// Types
import type { HeadersFunction, LoaderFunctionArgs } from "@remix-run/node";
import { resolveAll } from "app/utils";

export const links = () => [{ rel: "stylesheet", href: polarisStyles }];

export const loader = async ({ request }: LoaderFunctionArgs) => {
  const { billing, session } = await authenticate.admin(request);
  const { appSubscriptions, hasActivePayment } = await billing.check();

  const [ response ] = await resolveAll([ getGeneralSettings(session.shop) ])
  return Response.json({ 
    apiKey: process.env.SHOPIFY_API_KEY || "", 
    hasActivePayment,
    currentPlan: appSubscriptions.length > 0 ? appSubscriptions[0].name : null,
    generalSettings: response.data
  });
};

export default function App() {
  const { apiKey } = useLoaderData<typeof loader>();

  return (
    <AppProvider isEmbeddedApp apiKey={apiKey}>
      <CustomNavbar />
      <NavMenu>
        <Link to="/app/product-visualisers" rel="home">
          Product Visualisers
        </Link>

        <Link to="/app/product-visualisers">Product Visualisers</Link>
        <Link to="/app/collection-visualisers">Collection Visualisers</Link>
        <Link to="/app/create-3d-models">Create 3D Models</Link>
        <Link to="/app/plans">Plans</Link>
        <Link to="/app/settings">Settings</Link>
      </NavMenu>
      <Outlet />
    </AppProvider>
  );
}

// Shopify needs Remix to catch some thrown responses, so that their headers are included in the response.
export function ErrorBoundary() {
  return boundary.error(useRouteError());
}

export const headers: HeadersFunction = (headersArgs) => {
  return boundary.headers(headersArgs);
};
