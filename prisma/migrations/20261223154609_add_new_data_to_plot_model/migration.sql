-- AlterTable
ALTER TABLE "plots" ADD COLUMN     "is_connected_to_electricity_grid" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "is_leasable" BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN     "is_owned_by_association" BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN     "note" VARCHAR(100);
