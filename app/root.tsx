import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "react-router";
import { Route } from "./+types/root";

import type { LinksFunction } from "react-router";
import tailwind from "./tailwind.css?url";

export const links: LinksFunction = () => [
  { rel: "stylesheet", href: tailwind },
];

export default function App() {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width,initial-scale=1" />
        <link rel="preconnect" href="https://cdn.shopify.com/" />
        <link
          rel="stylesheet"
          href="https://cdn.shopify.com/static/fonts/inter/v4/styles.css"
        />
        <script type="module" src="https://ajax.googleapis.com/ajax/libs/model-viewer/4.0.0/model-viewer.min.js"></script>
        <Meta />
        <Links />
      </head>
      <body>
        <Outlet />
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

 function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  const containerStyle: React.CSSProperties = {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#f9fafb",
    padding: "2rem",
  };

  const cardStyle: React.CSSProperties = {
    maxWidth: "600px",
    width: "100%",
    background: "#ffffff",
    borderRadius: "1rem",
    boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
    padding: "2rem",
  };

  const titleStyle: React.CSSProperties = {
    margin: 0,
    marginBottom: "1rem",
    fontSize: "1.5rem",
    fontWeight: 600,
    color: "#111827",
  };

  const messageStyle: React.CSSProperties = {
    marginBottom: "1rem",
    color: "#4b5563",
  };

  const stackStyle: React.CSSProperties = {
    background: "#f3f4f6",
    padding: "1rem",
    borderRadius: "0.5rem",
    fontSize: "0.8rem",
    overflowX: "auto",
    color: "#374151",
  };

  // Helper to check if the error message is HTML
  const isHTML = (text: unknown) =>
    typeof text === "string" && text.trim().startsWith("<!DOCTYPE html>");

  // If the error data is HTML, render the full HTML page
  if (isRouteErrorResponse(error) && isHTML(error.data)) {
    return (
      <div style={{ minHeight: "100vh" }}>
        <div
          dangerouslySetInnerHTML={{ __html: error.data as string }}
        ></div>
      </div>
    );
  }

  // Otherwise render the normal styled error card
  let readableMessage = "";
  if (isRouteErrorResponse(error)) {
    readableMessage = error.data;
  } else if (error instanceof Error) {
    readableMessage = error.message;
  } else {
    readableMessage = "Unknown Error";
  }

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        <h1 style={titleStyle}>
          {isRouteErrorResponse(error) ? `${error.status} ${error.statusText}` : "Error"}
        </h1>
        <p style={messageStyle}>{readableMessage}</p>
        {error instanceof Error && error.stack && (
          <pre style={stackStyle}>{error.stack}</pre>
        )}
      </div>
    </div>
  );
}