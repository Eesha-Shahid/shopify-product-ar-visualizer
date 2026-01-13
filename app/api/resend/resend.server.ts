import {
  isValidEmail,
  prepareFailedResponse,
  prepareSuccessResponse,
  resolveAll,
} from "app/utils";
import { HttpError } from "app/utils/error";
import { CreateEmailOptions, Resend } from "resend";
import { generateConfiguratorEmail } from "./templates/configurator-request";
import { ConfiguratorFormType, NewModelFormType } from "app/models";
import { generateNewModelEmail } from "./templates/model-request";

interface EmailData {
  from?: string;
  subject: string;
  replyTo?: string | string[];
  html?: string;
  text?: string;
}

const resend = new Resend(process.env.RESEND_API_KEY);

const sendEmail = async ({ subject, replyTo, html, text }: EmailData) => {
  try {
    const msg = {
      from: "ShopXR Team <noreply@shopxr.org>",
      // to: 'info@shopxr.org',
      to: "eesha@shopxr.org",
      subject: subject,
      replyTo,
      html: html,
      text: text,
    };
    const data = await resend.emails.send(msg as CreateEmailOptions);
    return prepareSuccessResponse(null, "Email Sent Successfully");
  } catch (error) {
    return prepareFailedResponse(error, "Failed to Send Email", 400);
  }
};

export const sendCustomConfiguratorEmail = async (
  configuratorData: ConfiguratorFormType & { shop: string },
) => {
  const { firstName, lastName, email, phone, message, shop } = configuratorData;

  try {
    if (!firstName || !lastName || !email || !phone || !message || !shop) {
      throw new HttpError("Missing required fields", 400);
    }

    if (!isValidEmail(email)) {
      throw new HttpError("Invalid email format", 400);
    }

    const { html, text } = generateConfiguratorEmail(configuratorData);
    await sendEmail({
      subject: `ShopXR 3D Product Configurator Request`,
      replyTo: email,
      text,
      html,
    });
    return prepareSuccessResponse(null, "Configurator Email sent successfully");
  } catch (error) {
    if (error instanceof HttpError) {
      return prepareFailedResponse(error.message, null, error.status);
    }
    return prepareFailedResponse(error, "Failed to Send Configurator Email");
  }
};

export const sendNewModelRequest = async (
  newModelData: NewModelFormType & { shop: string },
) => {
  const { firstName, lastName, email, phone, products, message, shop } =
    newModelData;

  if (!firstName || !lastName || !email || !phone || !message || !shop) {
    throw new HttpError("Missing Required Fields", 400);
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    throw new HttpError("Invalid Email Format", 400);
  }

  if (!products || !Array.isArray(products) || products.length === 0) {
    throw new HttpError("Atleast one product is required!", 400);
  }

  try {
    const { html, text } = generateNewModelEmail(newModelData);
    await sendEmail({
      subject: `ShopXR 3D New Model Request`,
      replyTo: email,
      text,
      html,
    });
    return prepareSuccessResponse(null, "New Model Request sent successfully");
  } catch (error) {
    if (error instanceof HttpError) {
      return prepareFailedResponse(error.message, null, error.status);
    }
    return prepareFailedResponse(error, "Failed to Send New Model Request");
  }
};
