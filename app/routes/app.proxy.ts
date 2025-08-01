import type { ActionFunction, LoaderFunction } from "@remix-run/node";
import { getCollectionVisualiserByPageId, getGeneralSettings } from "app/api";
import { 
  getProductVisualisersByProductId, 
  getVariantsByProductId } from "app/api/prisma.server";
import { BlockHandle } from "app/constants/enums";
import { authenticate } from "app/shopify.server";

export const loader: LoaderFunction = async ({ request }: any) => {
  const { session, storefront } = await authenticate.public.appProxy(request);

  if (!session || !storefront) {
    return new Response("Unauthorized", { status: 401 });
  }

  const url = new URL(request.url);
  const blockID = url.searchParams.get("blockID");
  const productID = url.searchParams.get("productID");
  const type = url.searchParams.get("type");

  if (type === 'defaults') {
    return await getGeneralSettings();
  }

  if (!blockID) {
    return Response.json({ error: "Missing block ID" }, { status: 400 });
  }
  else if (!productID) {
    return Response.json({ error: "Missing product ID" }, { status: 400 });
  }

  const match = Object.values(BlockHandle).find(handle => blockID.includes(handle));

  switch (match) {
    case BlockHandle.PRODUCT_VISUALISER:
      return await getVariantsByProductId(productID)

    case BlockHandle.COLLECTION_VISUALISER:
      const pageID = url.searchParams.get("pageID");
      if (pageID) {
        return await getCollectionVisualiserByPageId(Number(pageID));
      }
      else {
        return await getProductVisualisersByProductId(productID)
      }
    
    case BlockHandle.TRIGGER_BUTTON:
      return await getVariantsByProductId(productID)
    default:
      return Response.json({ error: "Unknown block type" }, { status: 400 });
  }
};

export const action: ActionFunction = async ({ request }) => {
  try {
    const { session } = await authenticate.public.appProxy(request);
    const requestBody = await request.json();

    if (!session) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    switch (requestBody.blockType) {
      case BlockHandle.PRODUCT_VISUALISER:
        return Response.json({ message: "product visualiser" });

      case BlockHandle.COLLECTION_VISUALISER:
        return Response.json({ message: "collection visualiser" });
      
      case BlockHandle.TRIGGER_BUTTON:
        return Response.json({ message: "trigger button" });
      
      default:
        return Response.json({ error: "Unknown block type" }, { status: 400 });
    }

  } catch (error) {
    console.error("Proxy API Error: ", error);
    return Response.json({ error: "Internal Server Error" }, { status: 500 });
  }
};