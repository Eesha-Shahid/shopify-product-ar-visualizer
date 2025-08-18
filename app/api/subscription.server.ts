import { prepareSuccessResponse, prepareFailedResponse, resolveAll } from "app/utils";
import type { PlanType } from "app/constants/enums";
import { HttpError } from "app/utils/error";

const createSubscription = async(
  plan: PlanType,
  billing: any,
  shop: string,
): Promise<Response> => {
  try {
    if (!plan) {
      throw new HttpError("Missing plan", 400)
    }
    const [ subscription ] = await resolveAll([ 
      billing.request({
        plan: plan,
        isTest: true,
        returnUrl: `https://admin.shopify.com/store/${shop}/apps/product-ar-visualizer/app/plans`,
      })
     ])
    return prepareSuccessResponse(subscription, 'Subscription created successfully');
  } catch (error) {
    if (error instanceof HttpError) {
      return prepareFailedResponse(error.message, null, error.status);
    }
    return prepareFailedResponse(error, 'Failed to Create Subscription');
  }
}

const cancelSubscription = async(billing: any): Promise<Response | void> => {
  try {
    const billingCheck = await billing.check();
    const subscription = billingCheck.appSubscriptions[0];
    await billing.cancel({
      subscriptionId: subscription.id,
      isTest: true,
      prorate: true,
    });
  } catch (error) {
    return prepareFailedResponse(error, "Failed to Cancel Subscription");
  }
}

export {
  createSubscription,
  cancelSubscription
}