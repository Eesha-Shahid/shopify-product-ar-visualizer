import type { PlanType } from "app/constants/enums";
import { prepareSuccessResponse, prepareFailedResponse } from "app/utils";

async function createSubscription(
  plan: PlanType,
  billing: any,
  shop: string,
): Promise<Response> {
  try {
    if (!plan) {
      return Response.json({ error: "Missing plan" }, { status: 400 });
    }

    const response = await billing.request({
      plan: plan,
      isTest: true,
      returnUrl: `https://admin.shopify.com/store/${shop}/apps/product-ar-visualizer/app/plans`,
    })
    const data = await response.json();
    return prepareSuccessResponse(data, 'Subscription created successfully');
  } catch (error) {
    if (error instanceof Response && error.status === 401) {
      const reauthUrl = error.headers.get('X-Shopify-API-Request-Failure-Reauthorize-Url');
      return Response.json(
        {
          error: 'Unauthorized',
          reauthorizeUrl: reauthUrl,
        },
        { status: 401 }
      );
    }
    return prepareFailedResponse(error, 'Failed to Create Subscription');
  }
}

async function cancelSubscription(billing: any): Promise<void> {
  try {
    const billingCheck = await billing.check();
    const subscription = billingCheck.appSubscriptions[0];
    await billing.cancel({
      subscriptionId: subscription.id,
      isTest: true,
      prorate: true,
    });
  } catch (error) {
    console.error("Error canceling subscription:", error);
    throw new Error(
      error instanceof Error ? error.message : String(error)
    );
  }
}

export {
  createSubscription,
  cancelSubscription
}