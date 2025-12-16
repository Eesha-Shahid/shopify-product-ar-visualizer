-- CreateTable
CREATE TABLE "public"."Session" (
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

    CONSTRAINT "Session_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."File" (
    "id" TEXT NOT NULL,
    "url" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "File_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."ProductVisualiser" (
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
CREATE TABLE "public"."Variant" (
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
CREATE TABLE "public"."ConnectedProduct" (
    "id" TEXT NOT NULL,
    "productVisualiserId" INTEGER NOT NULL,

    CONSTRAINT "ConnectedProduct_pkey" PRIMARY KEY ("id","productVisualiserId")
);

-- CreateTable
CREATE TABLE "public"."CollectionVisualiser" (
    "id" SERIAL NOT NULL,
    "shop" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "status" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "CollectionVisualiser_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."CollectionVisualisersOnProductVisualisers" (
    "productVisualiserId" INTEGER NOT NULL,
    "collectionVisualiserId" INTEGER NOT NULL,

    CONSTRAINT "CollectionVisualisersOnProductVisualisers_pkey" PRIMARY KEY ("productVisualiserId","collectionVisualiserId")
);

-- CreateTable
CREATE TABLE "public"."GeneralSettings" (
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
CREATE TABLE "public"."PageSettings" (
    "id" BIGSERIAL NOT NULL,
    "shop" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "collectionVisualiserId" INTEGER,

    CONSTRAINT "PageSettings_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "ProductVisualiser_thumbnailId_key" ON "public"."ProductVisualiser"("thumbnailId");

-- CreateIndex
CREATE UNIQUE INDEX "Variant_iconId_key" ON "public"."Variant"("iconId");

-- CreateIndex
CREATE UNIQUE INDEX "Variant_glbFileId_key" ON "public"."Variant"("glbFileId");

-- CreateIndex
CREATE UNIQUE INDEX "Variant_usdzFileId_key" ON "public"."Variant"("usdzFileId");

-- CreateIndex
CREATE UNIQUE INDEX "GeneralSettings_shop_key" ON "public"."GeneralSettings"("shop");

-- AddForeignKey
ALTER TABLE "public"."ProductVisualiser" ADD CONSTRAINT "ProductVisualiser_thumbnailId_fkey" FOREIGN KEY ("thumbnailId") REFERENCES "public"."File"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Variant" ADD CONSTRAINT "Variant_iconId_fkey" FOREIGN KEY ("iconId") REFERENCES "public"."File"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Variant" ADD CONSTRAINT "Variant_glbFileId_fkey" FOREIGN KEY ("glbFileId") REFERENCES "public"."File"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Variant" ADD CONSTRAINT "Variant_usdzFileId_fkey" FOREIGN KEY ("usdzFileId") REFERENCES "public"."File"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Variant" ADD CONSTRAINT "Variant_productVisualiserId_fkey" FOREIGN KEY ("productVisualiserId") REFERENCES "public"."ProductVisualiser"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."ConnectedProduct" ADD CONSTRAINT "ConnectedProduct_productVisualiserId_fkey" FOREIGN KEY ("productVisualiserId") REFERENCES "public"."ProductVisualiser"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."CollectionVisualisersOnProductVisualisers" ADD CONSTRAINT "CollectionVisualisersOnProductVisualisers_productVisualise_fkey" FOREIGN KEY ("productVisualiserId") REFERENCES "public"."ProductVisualiser"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."CollectionVisualisersOnProductVisualisers" ADD CONSTRAINT "CollectionVisualisersOnProductVisualisers_collectionVisual_fkey" FOREIGN KEY ("collectionVisualiserId") REFERENCES "public"."CollectionVisualiser"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."PageSettings" ADD CONSTRAINT "PageSettings_collectionVisualiserId_fkey" FOREIGN KEY ("collectionVisualiserId") REFERENCES "public"."CollectionVisualiser"("id") ON DELETE SET NULL ON UPDATE CASCADE;