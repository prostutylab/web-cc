-- Board-In: Express 2026 applications. Additive only: creates one new table,
-- touches nothing that exists. Matches model BoardInExpressRegistration.
CREATE TABLE IF NOT EXISTS "BoardInExpressRegistration" (
    "id" TEXT NOT NULL,
    "fullName" TEXT NOT NULL,
    "studentId" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "phone" TEXT NOT NULL,
    "batch" TEXT NOT NULL,
    "department" TEXT NOT NULL,
    "answers" JSONB NOT NULL,
    "scores" JSONB NOT NULL,
    "suggestedClusters" TEXT[],
    "preferredCluster" TEXT NOT NULL,
    "cvUrl" TEXT NOT NULL,
    "portfolioUrl" TEXT,
    "skills" TEXT[],
    "otherSkill" TEXT,
    "linkedinUrl" TEXT,
    "fact" TEXT NOT NULL,
    "emailSentAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "BoardInExpressRegistration_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX IF NOT EXISTS "BoardInExpressRegistration_studentId_key"
    ON "BoardInExpressRegistration"("studentId");
CREATE UNIQUE INDEX IF NOT EXISTS "BoardInExpressRegistration_email_key"
    ON "BoardInExpressRegistration"("email");
