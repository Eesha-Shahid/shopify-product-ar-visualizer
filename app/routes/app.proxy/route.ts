import {
  getCollectionVisualiserByPageId,
  getVariantsByProductId,
  getGeneralSettings,
} from "app/api";

import { BlockHandle } from "app/constants/enums";
import { authenticate } from "app/shopify.server";
import { getStatusText, prepareFailedResponse } from "app/utils";
import { error, log } from "app/utils/logger";

// Types
import { LoaderFunction, LoaderFunctionArgs } from "react-router";

export const loader: LoaderFunction = async ({
  request,
}: LoaderFunctionArgs) => {
  const ctx = "proxy.tsx";
  const { session, storefront } = await authenticate.public.appProxy(request);
  log(ctx, "Incoming App Proxy Request", {
    shop: session?.shop,
    host: request.headers.get("host"),
  });

  if (!session || !storefront) {
    return prepareFailedResponse("You are not authorized", null, 401);
  }

  const url = new URL(request.url);
  const blockID = url.searchParams.get("blockID");
  const type = url.searchParams.get("type");

  if (type === "defaults") {
    return await getGeneralSettings(session.shop);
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
    case BlockHandle.TRIGGER_BUTTON:
      const productID = url.searchParams.get("productID");
      if (!productID) {
        const err = "Missing Product ID";
        error(ctx, errMsg, `${err} ${400} ${getStatusText(400)}`);
        return prepareFailedResponse(err, null, 400);
      }
      return await getVariantsByProductId(session.shop, productID as string);

    case BlockHandle.COLLECTION_VISUALISER:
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
    default:
      error(ctx, errMsg, `"Unknown Block Type" ${400} ${getStatusText(400)}`);
      return prepareFailedResponse("Unknown Block Type", null, 400);
  }
};
