import sendgrid from '@sendgrid/mail';
import { generateConfiguratorEmail } from './templates/configurator-request';
import type { ConfiguratorFormType, NewModelFormType } from 'app/models';
import { generateNewModelEmail } from './templates/model-request';
import { isValidEmail, prepareFailedResponse, prepareSuccessResponse } from 'app/utils';
import { HttpError } from 'app/utils/error';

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
    return prepareFailedResponse(error.response.body.errors[0].message, "Failed to Send Email")
  }
};

export const sendCustomConfiguratorEmail = async (configuratorData: ConfiguratorFormType & { shop: string }) => {
  const { firstName, lastName, email, phone, message, shop } = configuratorData;

  try {
    if (!firstName || !lastName || !email || !phone || !message || !shop) {
      throw new HttpError('Missing required fields', 400)
    }

    if (!isValidEmail(email)) {
      throw new HttpError('Invalid email format', 400)
    }

    const { html, text } = generateConfiguratorEmail(configuratorData);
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
    if (error instanceof HttpError) {
      return prepareFailedResponse(error.message, null, error.status);
    }
    return prepareFailedResponse(error, "Failed to Send Configurator Email")
  }
}

export const sendNewModelRequest = async(newModelData: NewModelFormType & { shop: string }) => {
  const { firstName, lastName, email, phone, products, message, shop } = newModelData;

  if (!firstName || !lastName || !email || !phone || !message || !shop) {
    throw new HttpError('Missing Required Fields', 400)
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    throw new HttpError('Invalid Email Format', 400)
  }

  if (!products || !Array.isArray(products) || products.length === 0) {
    throw new HttpError('Atleast one product is required!', 400)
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
    if (error instanceof HttpError) {
      return prepareFailedResponse(error.message, null, error.status);
    }
    return prepareFailedResponse(error, "Failed to Send New Model Request")
  }
}