DROP TABLE IF EXISTS "PageSettings" CASCADE;
DROP TABLE IF EXISTS "GeneralSettings" CASCADE;
DROP TABLE IF EXISTS "CollectionVisualisersOnProductVisualisers" CASCADE;
DROP TABLE IF EXISTS "CollectionVisualiser" CASCADE;
DROP TABLE IF EXISTS "ConnectedProduct" CASCADE;
DROP TABLE IF EXISTS "Variant" CASCADE;
DROP TABLE IF EXISTS "ProductVisualiser" CASCADE;
DROP TABLE IF EXISTS "File" CASCADE;
DROP TABLE IF EXISTS "Session" CASCADE;

-- CreateTable
CREATE TABLE "Session" (
    "id" TEXT NOT NULL,
    "shop" TEXT NOT NULL,
    "state" TEXT NOT NULL,
    "isOnline" BOOLEAN NOT NULL DEFAULT false,
    "scope" TEXT,
    "expires" TIMESTAMP(3),
    "accessToken" TEXT NOT NULL,
    "userId" BIGINT,
    "firstName" TEXT,
    "lastName" TEXT,
    "email" TEXT,
    "accountOwner" BOOLEAN NOT NULL DEFAULT false,
    "locale" TEXT,
    "collaborator" BOOLEAN DEFAULT false,
    "emailVerified" BOOLEAN DEFAULT false,
    "refreshToken" TEXT,
    "refreshTokenExpires" TIMESTAMP(3),

    CONSTRAINT "Session_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "File" (
    "id" TEXT NOT NULL,
    "url" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "File_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ProductVisualiser" (
    "id" SERIAL NOT NULL,
    "shop" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "metricUnit" TEXT NOT NULL,
    "imperialUnit" TEXT NOT NULL,
    "status" TEXT NOT NULL,
    "thumbnailId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ProductVisualiser_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Variant" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "iconColour" TEXT,
    "iconId" TEXT,
    "glbFileId" TEXT,
    "usdzFileId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "productVisualiserId" INTEGER NOT NULL,

    CONSTRAINT "Variant_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ConnectedProduct" (
    "id" TEXT NOT NULL,
    "productVisualiserId" INTEGER NOT NULL,

    CONSTRAINT "ConnectedProduct_pkey" PRIMARY KEY ("id","productVisualiserId")
);

-- CreateTable
CREATE TABLE "CollectionVisualiser" (
    "id" SERIAL NOT NULL,
    "shop" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "status" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "CollectionVisualiser_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CollectionVisualisersOnProductVisualisers" (
    "productVisualiserId" INTEGER NOT NULL,
    "collectionVisualiserId" INTEGER NOT NULL,

    CONSTRAINT "CollectionVisualisersOnProductVisualisers_pkey" PRIMARY KEY ("productVisualiserId","collectionVisualiserId")
);

-- CreateTable
CREATE TABLE "GeneralSettings" (
    "id" SERIAL NOT NULL,
    "shop" TEXT NOT NULL,
    "metricUnit" TEXT NOT NULL,
    "imperialUnit" TEXT NOT NULL,
    "decimalUnit" INTEGER NOT NULL,
    "buttonBgColor" TEXT NOT NULL,
    "buttonTextColour" TEXT NOT NULL,
    "displayBranding" BOOLEAN NOT NULL,

    CONSTRAINT "GeneralSettings_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "PageSettings" (
    "id" BIGSERIAL NOT NULL,
    "shop" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "collectionVisualiserId" INTEGER,

    CONSTRAINT "PageSettings_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "ProductVisualiser_thumbnailId_key" ON "ProductVisualiser"("thumbnailId");

-- CreateIndex
CREATE UNIQUE INDEX "Variant_iconId_key" ON "Variant"("iconId");

-- CreateIndex
CREATE UNIQUE INDEX "Variant_glbFileId_key" ON "Variant"("glbFileId");

-- CreateIndex
CREATE UNIQUE INDEX "Variant_usdzFileId_key" ON "Variant"("usdzFileId");

-- CreateIndex
CREATE UNIQUE INDEX "GeneralSettings_shop_key" ON "GeneralSettings"("shop");

-- AddForeignKey
ALTER TABLE "ProductVisualiser" ADD CONSTRAINT "ProductVisualiser_thumbnailId_fkey" FOREIGN KEY ("thumbnailId") REFERENCES "File"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Variant" ADD CONSTRAINT "Variant_iconId_fkey" FOREIGN KEY ("iconId") REFERENCES "File"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Variant" ADD CONSTRAINT "Variant_glbFileId_fkey" FOREIGN KEY ("glbFileId") REFERENCES "File"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Variant" ADD CONSTRAINT "Variant_usdzFileId_fkey" FOREIGN KEY ("usdzFileId") REFERENCES "File"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Variant" ADD CONSTRAINT "Variant_productVisualiserId_fkey" FOREIGN KEY ("productVisualiserId") REFERENCES "ProductVisualiser"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ConnectedProduct" ADD CONSTRAINT "ConnectedProduct_productVisualiserId_fkey" FOREIGN KEY ("productVisualiserId") REFERENCES "ProductVisualiser"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CollectionVisualisersOnProductVisualisers" ADD CONSTRAINT "CollectionVisualisersOnProductVisualisers_productVisualise_fkey" FOREIGN KEY ("productVisualiserId") REFERENCES "ProductVisualiser"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CollectionVisualisersOnProductVisualisers" ADD CONSTRAINT "CollectionVisualisersOnProductVisualisers_collectionVisual_fkey" FOREIGN KEY ("collectionVisualiserId") REFERENCES "CollectionVisualiser"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PageSettings" ADD CONSTRAINT "PageSettings_collectionVisualiserId_fkey" FOREIGN KEY ("collectionVisualiserId") REFERENCES "CollectionVisualiser"("id") ON DELETE SET NULL ON UPDATE CASCADE;
