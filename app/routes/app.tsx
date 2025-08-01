import type { HeadersFunction, LoaderFunctionArgs } from "@remix-run/node";
import { Link, Outlet, useLoaderData, useRouteError } from "@remix-run/react";
import { boundary } from "@shopify/shopify-app-remix/server";
import { AppProvider } from "@shopify/shopify-app-remix/react";
import { NavMenu } from "@shopify/app-bridge-react";
import polarisStyles from "@shopify/polaris/build/esm/styles.css?url";
import { authenticate } from "../shopify.server";
import type { PlanType } from "app/constants/enums";
import type { GeneralSettings } from "@prisma/client";
import { getGeneralSettings } from "app/api";

export const links = () => [{ rel: "stylesheet", href: polarisStyles }];

export type RootData = {
  apiKey: string;
  hasActivePayment: boolean;
  currentPlan: PlanType | null;
  generalSettings: GeneralSettings;
}

export const loader = async ({ request }: LoaderFunctionArgs) => {
  const { billing } = await authenticate.admin(request);
  const { appSubscriptions, hasActivePayment } = await billing.check();

  const res = await getGeneralSettings();
  const generalSettings = await res.json();
  return Response.json({ 
    apiKey: process.env.SHOPIFY_API_KEY || "", 
    hasActivePayment,
    currentPlan: appSubscriptions.length > 0 ? appSubscriptions[0].name : null,
    generalSettings: generalSettings.data
  });
};

export default function App() {
  const { apiKey } = useLoaderData<typeof loader>();

  return (
    <AppProvider isEmbeddedApp apiKey={apiKey}>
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