import { Product } from "app/components/collection-visualiser/types";
import type { NewModelFormType } from "app/models";

export const generateNewModelEmail = ({
  firstName,
  lastName,
  email,
  phone,
  message,
  products,
  shop,
}: NewModelFormType & { shop: string }) => {
  const html = `
    <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
        <title>3D Model Request Email</title>
        <style>
          body {
            font-family: sans-serif;
            padding: 24px;
            background-color: #f7f7f7;
          }
          .email-container {
            background-color: #ffffff;
            padding: 24px;
            border-radius: 8px;
            max-width: 700px;
            margin: auto;
            box-shadow: 0 2px 8px rgba(0,0,0,0.05);
          }
          .info-box {
            background-color: #e8eeee;
            border: 1px solid #dce9e9;
            border-radius: 8px;
            padding: 20px;
            margin: 30px 0;
            box-shadow: 0 2px 6px rgba(0, 0, 0, 0.05);
          }
          .info-box h3 {
            margin-top: 0;
            margin-bottom: 16px;
            color: #0b3c4b;
            font-size: 18px;
            border-bottom: 1px solid #d0eaf1;
            padding-bottom: 6px;
          }
          .info-row {
            display: flex;
            margin-bottom: 10px;
            line-height: 1.5;
          }
          .label {
            font-weight: 600;
            min-width: 90px;
            color: #333;
          }
          .value {
            color: #444;
            word-break: break-word;
          }
          a.value {
            color: #0077aa;
            text-decoration: none;
          }
          a.value:hover {
            text-decoration: underline;
          }
          .product-list {
            list-style: none;
            padding: 0;
          }
          .product-item {
            display: flex;
            align-items: flex-start;
            margin-bottom: 24px;
            border-bottom: 1px solid #ddd;
            padding-bottom: 16px;
          }
          .product-item img {
            width: 100px;
            border-radius: 6px;
            margin-right: 16px;
            flex-shrink: 0;
          }
          .product-title,
          .product-vendor,
          .product-button {
            display: block;
            margin-bottom: 8px;
          }
          .product-title {
            font-size: 16px;
            font-weight: 600;
            color: #1a1a1a;
          }
          .product-vendor {
            font-size: 14px;
            color: #555;
          }
          .product-button {
            display: inline-block;
            width: fit-content;
            margin-top: 8px;
            padding: 8px 12px;
            background-color: #B2E0E1;
            color: #000;
            text-decoration: none;
            border-radius: 15px;
            font-size: 14px;
            white-space: nowrap;
          }
          .product-button:hover {
            background-color: #9dd3d4;
          }
        </style>
      </head>
      <body>
        <div class="email-container">
          <h2>🛍️ New 3D Model Request from ${firstName} ${lastName}</h2>

          <div class="info-box">
            <h3>📄 Request Details</h3>
            <div class="info-row">
              <span class="label">Shop:</span>
              <a class="value" href="${shop}" target="_blank">${shop}</a>
            </div>
            <div class="info-row">
              <span class="label">Email:</span>
              <span class="value">${email}</span>
            </div>
            <div class="info-row">
              <span class="label">Phone:</span>
              <span class="value">${phone}</span>
            </div>
            <div class="info-row">
              <span class="label">Message:</span>
              <span class="value">${message}</span>
            </div>
          </div>

          <h3>🧾 Selected Products:</h3>
          <ul class="product-list">
            ${(products as unknown as Product[]).map(
              (product: Product) => `
            <li class="product-item">
              <img src="${product.url}" alt="${product.title}" />
              <div class="product-details">
                <div class="product-title">${product.title}</div>
                <div class="product-vendor">${product.vendor}</div>
                <a href="${product.onlineStorePreviewUrl}?variant=${product.id}" class="product-button" target="_blank">View Product</a>
              </div>
            </li>`
            )
            .join("")}
          </ul>
        </div>
      </body>
      </html>
  `;

  const text = `
    New 3D Model Request from ${firstName} ${lastName}
    Shop: ${shop}
    Email: ${email}
    Phone: ${phone}
    Message: ${message}

    Selected Products:
    ${products.map((p) => `- ${p.title} (${(p as unknown as Product).onlineStorePreviewUrl})`).join("\n")}
    `;

  return { html, text };
};