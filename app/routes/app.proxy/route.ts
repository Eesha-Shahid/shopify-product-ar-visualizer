import {
  getCollectionVisualiserByPageId,
  getVariantsByProductId,
  getGeneralSettings,
} from "app/api";

import { BlockHandle } from "app/constants/enums";
import { authenticate } from "app/shopify.server";
import { getStatusText, prepareFailedResponse, resolveAll } from "app/utils";
import { error, log } from "app/utils/logger";

// Types
import { LoaderFunction, LoaderFunctionArgs } from "react-router";

const getArViewerHtml = (
  modelUrl: string,
  showBranding: boolean,
) => `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>View in Your Space</title>
  <script type="module" src="https://unpkg.com/@google/model-viewer/dist/model-viewer.min.js"></script>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }

    body {
      background: #111;
      color: #fff;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      height: 100dvh;
      display: flex;
      flex-direction: column;
      overflow: hidden;
    }

    model-viewer {
      width: 100%;
      flex: 1;
      background: #1a1a1a;
      --progress-bar-color: #B2E0E1;
    }

    .footer {
      padding: 16px;
      background: #111;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 10px;
    }

    #ar-btn {
      width: 100%;
      max-width: 400px;
      padding: 16px;
      background: #B2E0E1;
      color: #1a1a1a;
      border: none;
      border-radius: 12px;
      font-size: 17px;
      font-weight: 700;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      letter-spacing: 0.3px;
    }

    #ar-btn:active { opacity: 0.85; }

    #ar-btn svg {
      width: 22px;
      height: 22px;
      flex-shrink: 0;
    }

    .not-supported {
      font-size: 13px;
      opacity: 0.45;
      text-align: center;
    }

    .branding {
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 11px;
      opacity: 0.5;
      margin-top: 2px;
    }

    .branding img {
      height: 14px;
      object-fit: contain;
    }
  </style>
</head>
<body>
  <model-viewer
    id="viewer"
    src="${modelUrl}"
    ar
    ar-modes="scene-viewer webxr quick-look"
    camera-controls
    auto-rotate
    shadow-intensity="1"
    environment-image="neutral"
  ></model-viewer>

  <div class="footer">
    <button id="ar-btn">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
      </svg>
      View in Your Space
    </button>
    <span class="not-supported" id="not-supported-msg" style="display:none">
      AR is not supported on this device or browser
    </span>
    ${
      showBranding
        ? `
            <div class="branding">
              <span>Powered by</span>
              <img src="/assets/ShopXRLogo.png" alt="ShopXR" />
            </div>
          `
        : ""
    }
  </div>

  <script>
    const viewer = document.getElementById("viewer");
    const arBtn = document.getElementById("ar-btn");
    const notSupported = document.getElementById("not-supported-msg");

    viewer.addEventListener("load", () => {
      if (!viewer.canActivateAR) {
        arBtn.style.opacity = "0.4";
        notSupported.style.display = "block";
      }
    });

    arBtn.addEventListener("click", () => {
      if (viewer.canActivateAR) {
        viewer.activateAR();
      } else {
        notSupported.style.display = "block";
      }
    });
  </script>
</body>
</html>`;

export const loader: LoaderFunction = async ({
  request,
}: LoaderFunctionArgs) => {
  const ctx = "proxy.tsx";
  const { admin, session, storefront } = await authenticate.public.appProxy(request);
  log(ctx, "Incoming App Proxy Request", {
    shop: session?.shop,
    host: request.headers.get("host"),
  });

  if (!session || !storefront || !admin) {
    return prepareFailedResponse("You are not authorized", null, 401);
  }

  const url = new URL(request.url);
  const blockID = url.searchParams.get("blockID");
  const type = url.searchParams.get("type");

  if (type === "defaults") {
    return await getGeneralSettings(admin, session.shop);
  }

  // AR Viewer — returns a standalone HTML page for QR code scanning
  if (type === "ar-viewer") {
    const encodedModel = url.searchParams.get("model");
    if (!encodedModel) {
      return new Response("Missing model parameter", { status: 400 });
    }

    let modelUrl: string;
    try {
      modelUrl = Buffer.from(
        decodeURIComponent(encodedModel),
        "base64",
      ).toString("utf-8");
    } catch {
      return new Response("Invalid model parameter", { status: 400 });
    }

    const [generalSettings] = await resolveAll([
      getGeneralSettings(admin, session.shop),
    ]);
    const showBranding = generalSettings?.data?.displayBranding === true;

    return new Response(getArViewerHtml(modelUrl, showBranding), {
      headers: { "Content-Type": "text/html" },
    });
  }

  if (!blockID) {
    return prepareFailedResponse("Missing Block ID", null, 400);
  }

  const match = Object.values(BlockHandle).find((handle) =>
    blockID.includes(handle),
  );

  const errMsg = `Failed To Fetch ${match === BlockHandle.COLLECTION_VISUALISER ? "Collection" : "Product"} Visualiser`;

  switch (match) {
    case BlockHandle.PRODUCT_VISUALISER:
    case BlockHandle.TRIGGER_BUTTON: {
      const productID = url.searchParams.get("productID");
      if (!productID) {
        const err = "Missing Product ID";
        error(ctx, errMsg, `${err} ${400} ${getStatusText(400)}`);
        return prepareFailedResponse(err, null, 400);
      }
      return await getVariantsByProductId(session.shop, productID as string);
    }
    case BlockHandle.COLLECTION_VISUALISER: {
      const pageID = url.searchParams.get("pageID");
      if (!pageID) {
        const err = "Missing Page ID";
        error(ctx, errMsg, `${err} ${400} ${getStatusText(400)}`);
        return prepareFailedResponse(err, null, 400);
      }
      return await getCollectionVisualiserByPageId(
        session.shop,
        Number(pageID),
      );
    }
    default:
      error(ctx, errMsg, `"Unknown Block Type" ${400} ${getStatusText(400)}`);
      return prepareFailedResponse("Unknown Block Type", null, 400);
  }
};
