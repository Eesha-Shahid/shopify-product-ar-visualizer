import type { ConfiguratorFormType } from "app/models";

export const generateConfiguratorEmail = ({
  firstName,
  lastName,
  email,
  phone,
  message,
  shop
}: ConfiguratorFormType & { shop: string }) => {
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #333; border-bottom: 2px solid #007cba; padding-bottom: 10px;">
        New Custom Configurator Request
      </h2>
      
      <div style="background-color: #f9f9f9; padding: 20px; border-radius: 5px; margin: 20px 0;">
        <h3 style="color: #555; margin-top: 0;">Contact Information</h3>
        <p><strong>Name:</strong> ${firstName} ${lastName}</p>
        <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
        <p><strong>Phone:</strong> <a href="tel:${phone}">${phone}</a></p>
        <p><strong>Website:</strong> <a href="${shop}" target="_blank">${shop}</a></p>
      </div>

      <div style="background-color: #fff; padding: 20px; border: 1px solid #ddd; border-radius: 5px;">
        <h3 style="color: #555; margin-top: 0;">Project Details</h3>
        <p style="line-height: 1.6; white-space: pre-wrap;">${message}</p>
      </div>

      <div style="margin-top: 20px; padding: 15px; background-color: #e8f4f8; border-radius: 5px;">
        <p style="margin: 0; font-size: 14px; color: #666;">
          This request was submitted through the ShopXR Custom Configurator form on ${new Date().toLocaleDateString()}.
        </p>
      </div>
    </div>
  `;

  const text = `
      New 3D Configurator Request
      Name: ${firstName} ${lastName}
      Email: ${email}
      Phone: ${phone}
      Website: ${shop}

      Project Details:
      ${message}

      This request was submitted through the ShopXR Custom Configurator form on ${new Date().toLocaleDateString()}.
    `.trim();

  return { html, text };
};
