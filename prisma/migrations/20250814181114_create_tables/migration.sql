-- CreateTable
CREATE TABLE "File" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "url" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateTable
CREATE TABLE "ProductVisualiser" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "name" TEXT NOT NULL,
    "metricUnit" TEXT NOT NULL,
    "imperialUnit" TEXT NOT NULL,
    "status" TEXT NOT NULL,
    "thumbnailId" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "ProductVisualiser_thumbnailId_fkey" FOREIGN KEY ("thumbnailId") REFERENCES "File" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Variant" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "name" TEXT NOT NULL,
    "iconColour" TEXT,
    "iconId" TEXT,
    "glbFileId" TEXT,
    "usdzFileId" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "productVisualiserId" INTEGER NOT NULL,
    CONSTRAINT "Variant_iconId_fkey" FOREIGN KEY ("iconId") REFERENCES "File" ("id") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "Variant_glbFileId_fkey" FOREIGN KEY ("glbFileId") REFERENCES "File" ("id") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "Variant_usdzFileId_fkey" FOREIGN KEY ("usdzFileId") REFERENCES "File" ("id") ON DELETE SET NULL ON UPDATE CASCADE,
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

-- CreateIndex
CREATE UNIQUE INDEX "ProductVisualiser_thumbnailId_key" ON "ProductVisualiser"("thumbnailId");

-- CreateIndex
CREATE UNIQUE INDEX "Variant_iconId_key" ON "Variant"("iconId");

-- CreateIndex
CREATE UNIQUE INDEX "Variant_glbFileId_key" ON "Variant"("glbFileId");

-- CreateIndex
CREATE UNIQUE INDEX "Variant_usdzFileId_key" ON "Variant"("usdzFileId");
