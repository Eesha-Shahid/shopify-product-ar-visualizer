import {
  getProductVisualisers,
  getProductVisualiserByID,
  createProductVisualiser,
  updateProductVisualiser,
  deleteProductVisualiser,
  disableProductVisualisers,
} from "./product-visualiser.server";

import {
  getAllProducts,
  getOtherConnectedProducts,
  getConnectedProducts,
  deleteConnectedProduct,
  deleteConnectedProducts,
  addConnectedProducts,
  updateConnectedProducts,
  getProductVisualiserByProductId,
} from "./connected-product.server";

import {
  getCollectionVisualiser,
  getAllCollectionVisualisers,
  createCollectionVisualier,
  updateCollectionVisualiser,
  deleteCollectionVisualiserbyProductVisualiserID,
  deleteCollectionVisualisersByProductVisualiserID,
} from "./collection-visualiser.server";

import { cancelSubscription, createSubscription } from "./subscription.server";

import {
  getGeneralSettings,
  createGeneralSettings,
  updateGeneralSettings,
} from "./general-settings.server";

import {
  getAllPages,
  getConnectedPages,
  getPageSettings,
  updateConnectedPages,
  getPageSettingsByID,
} from "./page-settings.server";

import {
  getCollectionVisualiserByPageId,
  getVariantsByProductId,
} from "./proxy.server";

import { uploadToStorage, deleteFromStorage, getCurrentPlan } from "./shopify/shopify.server";
import { deleteFiles, uploadFile } from "./file.server";
import { deleteVariants } from "./variant.server";
import { sendCustomConfiguratorEmail, sendNewModelRequest } from "./resend/resend.server";
import { getProductList } from "./product.server";

export {
  // Connected Products
  getAllProducts,
  getOtherConnectedProducts,
  getConnectedProducts,
  getProductVisualiserByProductId,
  deleteConnectedProduct,
  deleteConnectedProducts,
  addConnectedProducts,
  updateConnectedProducts,

  // Product Visualisers
  getProductVisualisers,
  getProductVisualiserByID,
  createProductVisualiser,
  updateProductVisualiser,
  deleteProductVisualiser,
  disableProductVisualisers,

  // Variants
  deleteVariants,

  // Collection Visualisers
  getCollectionVisualiser,
  getAllCollectionVisualisers,
  createCollectionVisualier,
  deleteCollectionVisualiserbyProductVisualiserID,
  deleteCollectionVisualisersByProductVisualiserID,
  updateCollectionVisualiser,

  // Subscription
  createSubscription,
  cancelSubscription,

  // General Settings
  getGeneralSettings,
  createGeneralSettings,
  updateGeneralSettings,

  // Page Settings
  getPageSettings,
  getPageSettingsByID,
  getConnectedPages,
  updateConnectedPages,
  getAllPages,

  // Products
  getProductList,

  // Proxy
  getCollectionVisualiserByPageId,
  getVariantsByProductId,

  // Files
  uploadFile,
  deleteFiles,

  // Shopify APIs
  uploadToStorage,
  deleteFromStorage,
  getCurrentPlan,

  // Resend
  sendCustomConfiguratorEmail,
  sendNewModelRequest,
};
