-- CreateEnum
CREATE TYPE "TempEmailStatus" AS ENUM ('active', 'expired', 'banned');

-- CreateEnum
CREATE TYPE "GmailExportStatus" AS ENUM ('pending', 'success', 'failed', 'skipped');

-- CreateEnum
CREATE TYPE "VirusScanStatus" AS ENUM ('pending', 'clean', 'infected', 'failed');

-- CreateEnum
CREATE TYPE "UserRole" AS ENUM ('user', 'admin');

-- CreateEnum
CREATE TYPE "UserStatus" AS ENUM ('active', 'suspended', 'banned');

-- CreateEnum
CREATE TYPE "AbuseEntityType" AS ENUM ('ip', 'email', 'user');

-- CreateEnum
CREATE TYPE "AbuseViolationType" AS ENUM ('rate_limit', 'spam', 'phishing', 'malware');

-- CreateEnum
CREATE TYPE "AbuseSeverity" AS ENUM ('low', 'medium', 'high', 'critical');

-- CreateEnum
CREATE TYPE "AbuseActionTaken" AS ENUM ('logged', 'blocked', 'banned');

-- CreateEnum
CREATE TYPE "JobStatus" AS ENUM ('queued', 'processing', 'completed', 'failed', 'dead_letter');

-- CreateTable
CREATE TABLE "TempEmail" (
    "id" TEXT NOT NULL,
    "address" TEXT NOT NULL,
    "domain" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "retentionDays" INTEGER NOT NULL,
    "forwardToGmail" BOOLEAN NOT NULL DEFAULT false,
    "userId" TEXT,
    "status" "TempEmailStatus" NOT NULL,
    "useCount" INTEGER NOT NULL DEFAULT 0,
    "lastUsedAt" TIMESTAMP(3),

    CONSTRAINT "TempEmail_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "EmailMessage" (
    "id" TEXT NOT NULL,
    "tempEmailId" TEXT NOT NULL,
    "from" TEXT NOT NULL,
    "to" TEXT NOT NULL,
    "subject" TEXT NOT NULL,
    "htmlBody" TEXT,
    "textBody" TEXT NOT NULL,
    "rawHeaders" JSONB NOT NULL,
    "receivedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "spamScore" DOUBLE PRECISION,
    "hasAttachments" BOOLEAN NOT NULL DEFAULT false,
    "size" INTEGER NOT NULL,
    "gmailExportStatus" "GmailExportStatus" NOT NULL DEFAULT 'pending',
    "gmailExportedAt" TIMESTAMP(3),
    "gmailMessageId" TEXT,

    CONSTRAINT "EmailMessage_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Attachment" (
    "id" TEXT NOT NULL,
    "emailMessageId" TEXT NOT NULL,
    "filename" TEXT NOT NULL,
    "mimeType" TEXT NOT NULL,
    "fileSize" INTEGER NOT NULL,
    "storageKey" TEXT NOT NULL,
    "storageUrl" TEXT,
    "uploadedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "virusScanStatus" "VirusScanStatus" NOT NULL DEFAULT 'pending',
    "virusScanResult" JSONB,

    CONSTRAINT "Attachment_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "User" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "emailVerified" BOOLEAN NOT NULL DEFAULT false,
    "gmailRefreshToken" TEXT,
    "gmailTokenExpiresAt" TIMESTAMP(3),
    "gmailTokenRevokedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "lastLoginAt" TIMESTAMP(3),
    "role" "UserRole" NOT NULL DEFAULT 'user',
    "status" "UserStatus" NOT NULL DEFAULT 'active',
    "quotaEmailsPerDay" INTEGER NOT NULL DEFAULT 50,
    "quotaEmailsUsedToday" INTEGER NOT NULL DEFAULT 0,
    "quotaResetAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AbuseLog" (
    "id" TEXT NOT NULL,
    "entityType" "AbuseEntityType" NOT NULL,
    "entityValue" TEXT NOT NULL,
    "violationType" "AbuseViolationType" NOT NULL,
    "metadata" JSONB,
    "detectedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "severity" "AbuseSeverity" NOT NULL,
    "actionTaken" "AbuseActionTaken" NOT NULL,

    CONSTRAINT "AbuseLog_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "GmailExportJob" (
    "id" TEXT NOT NULL,
    "emailMessageId" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "status" "JobStatus" NOT NULL DEFAULT 'queued',
    "attempts" INTEGER NOT NULL DEFAULT 0,
    "lastAttemptAt" TIMESTAMP(3),
    "errorMessage" TEXT,
    "quotaUnitsUsed" INTEGER,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "completedAt" TIMESTAMP(3),

    CONSTRAINT "GmailExportJob_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DomainReputation" (
    "id" TEXT NOT NULL,
    "domain" TEXT NOT NULL,
    "spfRecord" TEXT,
    "dkimValid" BOOLEAN NOT NULL DEFAULT false,
    "dmarcPolicy" TEXT,
    "reputationScore" DOUBLE PRECISION NOT NULL DEFAULT 0.5,
    "lastCheckedAt" TIMESTAMP(3) NOT NULL,
    "isBlacklisted" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "DomainReputation_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "TempEmail_address_key" ON "TempEmail"("address");

-- CreateIndex
CREATE INDEX "TempEmail_address_idx" ON "TempEmail"("address");

-- CreateIndex
CREATE INDEX "TempEmail_domain_idx" ON "TempEmail"("domain");

-- CreateIndex
CREATE INDEX "TempEmail_expiresAt_idx" ON "TempEmail"("expiresAt");

-- CreateIndex
CREATE INDEX "TempEmail_userId_idx" ON "TempEmail"("userId");

-- CreateIndex
CREATE INDEX "EmailMessage_tempEmailId_idx" ON "EmailMessage"("tempEmailId");

-- CreateIndex
CREATE INDEX "EmailMessage_from_idx" ON "EmailMessage"("from");

-- CreateIndex
CREATE INDEX "EmailMessage_receivedAt_idx" ON "EmailMessage"("receivedAt");

-- CreateIndex
CREATE UNIQUE INDEX "Attachment_storageKey_key" ON "Attachment"("storageKey");

-- CreateIndex
CREATE INDEX "Attachment_emailMessageId_idx" ON "Attachment"("emailMessageId");

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- CreateIndex
CREATE INDEX "User_email_idx" ON "User"("email");

-- CreateIndex
CREATE INDEX "AbuseLog_entityValue_idx" ON "AbuseLog"("entityValue");

-- CreateIndex
CREATE INDEX "AbuseLog_detectedAt_idx" ON "AbuseLog"("detectedAt");

-- CreateIndex
CREATE UNIQUE INDEX "GmailExportJob_emailMessageId_key" ON "GmailExportJob"("emailMessageId");

-- CreateIndex
CREATE INDEX "GmailExportJob_userId_idx" ON "GmailExportJob"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "DomainReputation_domain_key" ON "DomainReputation"("domain");

-- AddForeignKey
ALTER TABLE "TempEmail" ADD CONSTRAINT "TempEmail_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "EmailMessage" ADD CONSTRAINT "EmailMessage_tempEmailId_fkey" FOREIGN KEY ("tempEmailId") REFERENCES "TempEmail"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Attachment" ADD CONSTRAINT "Attachment_emailMessageId_fkey" FOREIGN KEY ("emailMessageId") REFERENCES "EmailMessage"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "GmailExportJob" ADD CONSTRAINT "GmailExportJob_emailMessageId_fkey" FOREIGN KEY ("emailMessageId") REFERENCES "EmailMessage"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "GmailExportJob" ADD CONSTRAINT "GmailExportJob_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
