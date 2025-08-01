-- CreateTable
CREATE TABLE "ProductVisualiser" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "name" TEXT NOT NULL,
    "metricUnit" TEXT NOT NULL,
    "imperialUnit" TEXT NOT NULL,
    "status" TEXT NOT NULL,
    "thumbnail" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateTable
CREATE TABLE "Variant" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "name" TEXT NOT NULL,
    "productVisualiserId" INTEGER NOT NULL,
    "iconUrl" TEXT,
    "iconColour" TEXT,
    "glbFile" TEXT NOT NULL,
    "usdzFile" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Variant_productVisualiserId_fkey" FOREIGN KEY ("productVisualiserId") REFERENCES "ProductVisualiser" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "ConnectedProduct" (
    "id" TEXT NOT NULL,
    "productVisualiserId" INTEGER NOT NULL,

    PRIMARY KEY ("id", "productVisualiserId"),
    CONSTRAINT "ConnectedProduct_productVisualiserId_fkey" FOREIGN KEY ("productVisualiserId") REFERENCES "ProductVisualiser" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "CollectionVisualiser" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "name" TEXT NOT NULL,
    "status" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateTable
CREATE TABLE "CollectionVisualisersOnProductVisualisers" (
    "productVisualiserId" INTEGER NOT NULL,
    "collectionVisualiserId" INTEGER NOT NULL,

    PRIMARY KEY ("productVisualiserId", "collectionVisualiserId"),
    CONSTRAINT "CollectionVisualisersOnProductVisualisers_productVisualiserId_fkey" FOREIGN KEY ("productVisualiserId") REFERENCES "ProductVisualiser" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "CollectionVisualisersOnProductVisualisers_collectionVisualiserId_fkey" FOREIGN KEY ("collectionVisualiserId") REFERENCES "CollectionVisualiser" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "GeneralSettings" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "metricUnit" TEXT NOT NULL,
    "imperialUnit" TEXT NOT NULL,
    "decimalUnit" INTEGER NOT NULL,
    "buttonBgColor" TEXT NOT NULL,
    "buttonTextColour" TEXT NOT NULL,
    "displayBranding" BOOLEAN NOT NULL
);

-- CreateTable
CREATE TABLE "PageSettings" (
    "id" BIGINT NOT NULL PRIMARY KEY,
    "title" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "collectionVisualiserId" INTEGER,
    CONSTRAINT "PageSettings_collectionVisualiserId_fkey" FOREIGN KEY ("collectionVisualiserId") REFERENCES "CollectionVisualiser" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);
