-- OPTIONAL. You do NOT need to run this. The website works without it.
-- The database is not changed by this project (the MIC registration is live).
-- If you never run it, the feature below simply stays switched off.
-- If you ever do run it, the site notices the new column and switches the
-- feature on by itself (see src/lib/optionalColumns.ts). No code change needed.
--
-- Adds an optional application deadline to jobs.
--
-- Safe to run more than once. It only ADDS a nullable column and two indexes:
-- no existing row is changed or deleted.
--
-- Rollback (only if needed):
--   DROP INDEX IF EXISTS "Job_deadline_idx";
--   DROP INDEX IF EXISTS "Job_Timestamp_idx";
--   ALTER TABLE "Job" DROP COLUMN IF EXISTS "deadline";

ALTER TABLE "Job" ADD COLUMN IF NOT EXISTS "deadline" TIMESTAMP(3);

CREATE INDEX IF NOT EXISTS "Job_deadline_idx" ON "Job"("deadline");
CREATE INDEX IF NOT EXISTS "Job_Timestamp_idx" ON "Job"("Timestamp");
