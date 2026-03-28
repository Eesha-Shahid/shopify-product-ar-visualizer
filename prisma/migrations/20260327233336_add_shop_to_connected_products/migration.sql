/*
  Warnings:

  - Added the required column `shop` to the `ConnectedProduct` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "ConnectedProduct" ADD COLUMN     "shop" TEXT NOT NULL;
