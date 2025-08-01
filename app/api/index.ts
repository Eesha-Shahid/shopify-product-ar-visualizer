import { 
  getOtherConnectedProducts,
  fetchConnectedProducts,
  fetchProductList,
  removeConnectedProduct,
  addConnectedProducts,
  updateConnectedProducts,
  fetchProductVisualisers,
  fetchProductVisualiser,
  createProductVisualiser,
  updateProductVisualiser,
  deleteProductVisualiser,
  disableProductVisualisers
 } from "./product-visualiser.server";

import {
  getCollectionVisualiser,
  getAllCollectionVisualisers,
  createCollectionVisualier,
  deleteCollectionVisualiser,
  updateCollectionVisualiser
} from "./collection-visualiser.server";

import { 
  cancelSubscription, 
  createSubscription 
} from "./subscription.server";

import { 
  getGeneralSettings, 
  createGeneralSettings, 
  updateGeneralSettings 
} from "./general-settings.server";

import { 
  getAllPages, 
  getConnectedPages, 
  getPageSettings,
  getCollectionVisualiserByPageId, 
  updateConnectedPages
} from "./page-settings.server";

export {
  getOtherConnectedProducts,
  fetchConnectedProducts,
  fetchProductList,
  removeConnectedProduct,
  addConnectedProducts,
  updateConnectedProducts,

  // Product Visualisers
  fetchProductVisualisers,
  fetchProductVisualiser,
  createProductVisualiser,
  updateProductVisualiser,
  deleteProductVisualiser,
  disableProductVisualisers,

  // Collection Visualisers
  getCollectionVisualiser,
  getAllCollectionVisualisers,
  createCollectionVisualier,
  deleteCollectionVisualiser,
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
  getConnectedPages,
  updateConnectedPages,
  getAllPages,
  getCollectionVisualiserByPageId
}