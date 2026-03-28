import {
  HeadersFunction,
  isRouteErrorResponse,
  LoaderFunctionArgs,
  Outlet,
  useLoaderData,
  useNavigation,
} from "react-router";
import { boundary } from "@shopify/shopify-app-react-router/server";
import { AppProvider } from "@shopify/shopify-app-react-router/react";
import { authenticate } from "app/shopify.server";
import { getGeneralSettings } from "app/api";

// Types
import { resolveAll } from "app/utils";
import { SegmentedControl } from "app/components";
import { SEGMENT_OPTIONS } from "app/constants";
import { Route } from "./+types/route";

export const loader = async ({ request }: LoaderFunctionArgs) => {
  const { admin, billing, session } = await authenticate.admin(request);
  const { appSubscriptions, hasActivePayment } = await billing.check();

  const currentPlan =
    appSubscriptions.length > 0 ? appSubscriptions[0].name : null;

  const [response] = await resolveAll([getGeneralSettings(admin, session.shop)]);
  const generalSettings = response.data;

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
export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  const isRouteError = isRouteErrorResponse(error);

  const title = isRouteError
    ? `${error.status} ${error.statusText}`
    : error instanceof Error
    ? "Something went wrong"
    : "Unknown Error";

  const message = isRouteError
    ? error.data
    : error instanceof Error
    ? error.message
    : "An unexpected error occurred.";

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>{title}</h1>

        <p style={styles.message}>{message}</p>

        {error instanceof Error && error.stack && (
          <details style={styles.details}>
            <summary style={styles.summary}>View stack trace</summary>
            <pre style={styles.stack}>{error.stack}</pre>
          </details>
        )}

        <div style={styles.actions}>
          <button style={styles.button} onClick={() => window.location.reload()}>
            Reload Page
          </button>
        </div>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    height: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#f5f5f5",
    padding: "16px",
  },
  card: {
    maxWidth: "500px",
    width: "100%",
    backgroundColor: "#fff",
    borderRadius: "12px",
    padding: "24px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    border: "1px solid #e5e5e5",
  },
  title: {
    margin: 0,
    marginBottom: "12px",
    fontSize: "22px",
    color: "#d32f2f",
  },
  message: {
    margin: 0,
    marginBottom: "16px",
    color: "#333",
    lineHeight: 1.5,
  },
  details: {
    marginTop: "12px",
    backgroundColor: "#fafafa",
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #eee",
  },
  summary: {
    cursor: "pointer",
    fontWeight: 500,
    marginBottom: "6px",
  },
  stack: {
    fontSize: "12px",
    whiteSpace: "pre-wrap",
    wordBreak: "break-word",
  },
  actions: {
    marginTop: "20px",
    textAlign: "right",
  },
  button: {
    padding: "8px 14px",
    borderRadius: "6px",
    border: "none",
    backgroundColor: "#000",
    color: "#fff",
    cursor: "pointer",
  },
};

export const headers: HeadersFunction = (headersArgs) => {
  return boundary.headers(headersArgs);
};
