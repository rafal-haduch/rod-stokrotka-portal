-- AlterTable
ALTER TABLE "fees" ADD COLUMN     "is_exempt_from_obligation_to_pay" BOOLEAN NOT NULL DEFAULT false;
