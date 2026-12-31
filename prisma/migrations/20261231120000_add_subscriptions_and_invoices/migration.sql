-- Abonnement annuel : paidUntil est vide pour un achat définitif
ALTER TABLE "License"
    ADD COLUMN "paidUntil" TIMESTAMP(3),
    ADD COLUMN "cancelAtPeriodEnd" BOOLEAN NOT NULL DEFAULT false,
    ADD COLUMN "renewalNoticeFor" TIMESTAMP(3),
    ADD COLUMN "stripeCustomerId" TEXT,
    ADD COLUMN "stripeSubscriptionId" TEXT,
    ADD COLUMN "stripePaymentIntentId" TEXT;

CREATE UNIQUE INDEX "License_stripeSubscriptionId_key" ON "License"("stripeSubscriptionId");
CREATE INDEX "License_stripeCustomerId_idx" ON "License"("stripeCustomerId");
CREATE INDEX "License_stripePaymentIntentId_idx" ON "License"("stripePaymentIntentId");

ALTER TABLE "PlanPricing" ADD COLUMN "yearlyPrice" DOUBLE PRECISION;

-- Nouveaux tarifs : achat définitif et abonnement annuel
UPDATE "PlanPricing"
SET "basePrice" = 249, "currentPrice" = 249, "yearlyPrice" = 89,
    "isOnSale" = false, "saleEndDate" = NULL, "updatedAt" = CURRENT_TIMESTAMP
WHERE "plan" = 'PRO';
UPDATE "PlanPricing"
SET "basePrice" = 499, "currentPrice" = 499, "yearlyPrice" = 179,
    "isOnSale" = false, "saleEndDate" = NULL, "updatedAt" = CURRENT_TIMESTAMP
WHERE "plan" = 'BUSINESS';

-- Factures : numérotation continue par année, conservées même si la licence est supprimée
CREATE TABLE "InvoiceCounter" (
    "year" INTEGER NOT NULL,
    "last" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "InvoiceCounter_pkey" PRIMARY KEY ("year")
);

CREATE TABLE "Invoice" (
    "id" TEXT NOT NULL,
    "number" TEXT NOT NULL,
    "stripeRef" TEXT NOT NULL,
    "licenseId" TEXT NOT NULL,
    "isRenewal" BOOLEAN NOT NULL DEFAULT false,
    "plan" "Plan" NOT NULL,
    "customerName" TEXT,
    "company" TEXT,
    "address" TEXT,
    "email" TEXT NOT NULL,
    "originalAmount" DOUBLE PRECISION NOT NULL,
    "amount" DOUBLE PRECISION NOT NULL,
    "promoCode" TEXT,
    "periodStart" TIMESTAMP(3),
    "periodEnd" TIMESTAMP(3),
    "issuedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "emailSentAt" TIMESTAMP(3),

    CONSTRAINT "Invoice_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "Invoice_number_key" ON "Invoice"("number");
CREATE UNIQUE INDEX "Invoice_stripeRef_key" ON "Invoice"("stripeRef");
CREATE INDEX "Invoice_licenseId_idx" ON "Invoice"("licenseId");
