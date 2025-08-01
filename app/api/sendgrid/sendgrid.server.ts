import sendgrid from '@sendgrid/mail';
import { generateConfiguratorEmail } from './templates/configurator-request';
import type { ConfiguratorFormType, NewModelFormType } from 'app/models';
import { generateNewModelEmail } from './templates/model-request';
import { isValidEmail, prepareFailedResponse, prepareSuccessResponse } from 'app/utils';

sendgrid.setApiKey(process.env.SENDGRID_API_KEY || '');

interface EmailData {
  subject: string;
  replyTo: {
    email: string;
    name: string;
  }
  text: string;
  html: string;
}

export const sendEmail = async ({ subject, replyTo, text, html }: EmailData) => {
  try {
    const msg = {
      to: 'info@shopxr.org',
      from: {
        email: 'noreply@shopxr.org',
        name: 'ShopXR Team',
      },
      replyTo,
      subject,
      text,
      html,
    };
    await sendgrid.send(msg);
   return prepareSuccessResponse(null, "Email sent successfully")
  } catch (error: any) {
    throw new Error(error.response.body.errors[0].message)
  }
};

export const sendCustomConfiguratorEmail = async (configuratorData: ConfiguratorFormType & { shop: string }) => {
  const { firstName, lastName, email, phone, message, shop } = configuratorData;

  // Validation
  if (!firstName || !lastName || !email || !phone || !message || !shop) {
    return prepareFailedResponse({ error: 'Missing required fields'}, "Failed to Send Configurator Email", 400)
  }

  // Email validation
  if (!isValidEmail(email)) {
    return prepareFailedResponse({ error: 'Invalid email format'}, "Failed to Send Configurator Email", 400)
  }

  const { html, text } = generateConfiguratorEmail(configuratorData);

  try {
    await sendEmail({
      subject: `ShopXR 3D Product Configurator Request`,
      replyTo: {
        email: email,
        name: `${firstName} ${lastName}`,
      },
      text,
      html,
    });
    return prepareSuccessResponse(null, 'Configurator Email sent successfully');
  } catch (error) {
    return prepareFailedResponse(error, "Failed to Send Configurator Email")
  }
}

export const sendNewModelRequest = async(newModelData: NewModelFormType & { shop: string }) => {
  const { firstName, lastName, email, phone, products, message, shop } = newModelData;

  if (!firstName || !lastName || !email || !phone || !message || !shop) {
    return prepareFailedResponse({ error: 'Missing required fields'}, "Failed to Send New Model Request", 400)
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return prepareFailedResponse({ error: 'Invalid email format'}, "Failed to Send New Model Request", 400)
  }

  if (!products || !Array.isArray(products) || products.length === 0) {
    return prepareFailedResponse({ error: 'Atleast one product is required!'}, "Failed to Send New Model Request", 400)
  }
  
  try {
    const { html, text } = generateNewModelEmail(newModelData);
    await sendEmail({
      subject: `ShopXR 3D New Model Request`,
      replyTo: {
        email: email,
        name: `${firstName} ${lastName}`,
      },
      text,
      html,
    });
    return prepareSuccessResponse(null, 'New Model Request sent successfully');
  } catch (error) {
    return prepareFailedResponse(error, "Failed to Send New Model Request")
  }
}