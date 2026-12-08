/*
  Warnings:

  - The values [CO_OWNER,USER,OWNER] on the enum `PlotRole` will be removed. If these variants are still used in the database, this will fail.
  - You are about to drop the column `name` on the `users` table. All the data in the column will be lost.
  - Added the required column `firstName` to the `users` table without a default value. This is not possible if the table is not empty.
  - Added the required column `lastName` to the `users` table without a default value. This is not possible if the table is not empty.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "PlotRole_new" AS ENUM ('LESSEE', 'CO_USER');
ALTER TABLE "user_plots" ALTER COLUMN "role" TYPE "PlotRole_new" USING ("role"::text::"PlotRole_new");
ALTER TYPE "PlotRole" RENAME TO "PlotRole_old";
ALTER TYPE "PlotRole_new" RENAME TO "PlotRole";
DROP TYPE "public"."PlotRole_old";
COMMIT;

-- AlterTable
ALTER TABLE "users" DROP COLUMN "name",
ADD COLUMN     "firstName" TEXT NOT NULL,
ADD COLUMN     "lastName" TEXT NOT NULL,
ADD COLUMN     "member_since" TIMESTAMP(3);
