/*
  Warnings:

  - You are about to drop the column `paid` on the `fees` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "fees" DROP COLUMN "paid",
ADD COLUMN     "payer_names_snapshot" TEXT NOT NULL DEFAULT '';
