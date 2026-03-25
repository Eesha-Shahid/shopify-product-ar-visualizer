import {
  HeadersFunction,
  LoaderFunctionArgs,
  Outlet,
  useLoaderData,
  useNavigation,
  useRouteError,
} from "react-router";
import { boundary } from "@shopify/shopify-app-react-router/server";
import { AppProvider } from "@shopify/shopify-app-react-router/react";
import { authenticate } from "app/shopify.server";
import { getGeneralSettings, updateGeneralSettings } from "app/api";

// Types
import { resolveAll } from "app/utils";
import { SegmentedControl } from "app/components";
import { SEGMENT_OPTIONS } from "app/constants";
import { PlanType } from "app/constants/enums";

export const loader = async ({ request }: LoaderFunctionArgs) => {
  const { billing, session } = await authenticate.admin(request);
  const { appSubscriptions, hasActivePayment } = await billing.check();

  const currentPlan =
    appSubscriptions.length > 0 ? appSubscriptions[0].name : null;

  const [response] = await resolveAll([getGeneralSettings(session.shop)]);
  const generalSettings = response.data;

  if (
    currentPlan !== PlanType.ADVANCED_PLAN &&
    generalSettings.data &&
    generalSettings.displayBranding === false
  ) {
    await updateGeneralSettings(generalSettings.id, {
      ...generalSettings,
      displayBranding: true,
    });
  }

  return {
    apiKey: process.env.SHOPIFY_API_KEY || "",
    hasActivePayment,
    currentPlan,
    generalSettings,
  };
};

export default function App() {
  const { apiKey } = useLoaderData<typeof loader>();
  const navigation = useNavigation();

  const isLoading =
    navigation.state !== "idle" && navigation.formAction === undefined;

  return (
    <AppProvider embedded apiKey={apiKey}>
      <SegmentedControl options={SEGMENT_OPTIONS} />
      <s-app-nav>
        <s-link href="/app/product-visualisers">Product Visualisers</s-link>
        <s-link href="/app/collection-visualisers">
          Collection Visualisers
        </s-link>
        <s-link href="/app/create-3d-models">Create 3D Models</s-link>
        <s-link href="/app/plans">Plans</s-link>
        <s-link href="/app/settings">Settings</s-link>
      </s-app-nav>
      {isLoading ? (
        <s-page>
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              height: "80vh",
            }}
          >
            <s-spinner accessibilityLabel="Loading" size="large-100" />
          </div>
        </s-page>
      ) : (
        <Outlet />
      )}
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
