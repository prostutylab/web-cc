-- Adds an optional application deadline to jobs.
--
-- Safe to run more than once. It only ADDS a nullable column and two indexes:
-- no existing row is changed or deleted.
--
-- Run this BEFORE deploying the code that reads Job.deadline, for example in
-- the Supabase SQL editor, or with:  npx prisma db execute --file prisma/sql/2026-10-job-deadline.sql
--
-- Rollback (only if needed):
--   DROP INDEX IF EXISTS "Job_deadline_idx";
--   DROP INDEX IF EXISTS "Job_Timestamp_idx";
--   ALTER TABLE "Job" DROP COLUMN IF EXISTS "deadline";

ALTER TABLE "Job" ADD COLUMN IF NOT EXISTS "deadline" TIMESTAMP(3);

CREATE INDEX IF NOT EXISTS "Job_deadline_idx" ON "Job"("deadline");
CREATE INDEX IF NOT EXISTS "Job_Timestamp_idx" ON "Job"("Timestamp");
