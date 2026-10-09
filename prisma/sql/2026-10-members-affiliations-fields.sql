-- Adds three OPTIONAL fields. No existing row is changed or deleted, and it is
-- safe to run more than once.
--
--   Member.currentCompany, Member.currentRole
--       Shown on the alumni page only when filled in. Fill them in only for
--       alumni who agreed to have them shown.
--   AffiliatedCompany.tier
--       "title", "signature" or "partner", for the tier groups on /affiliations.
--       Empty counts as "partner". Set it in the admin affiliation form.
--
-- Run this BEFORE deploying the code that reads these columns, for example in
-- the Supabase SQL editor, or with:
--   npx prisma db execute --file prisma/sql/2026-10-members-affiliations-fields.sql
--
-- Rollback (only if needed):
--   ALTER TABLE "Member" DROP COLUMN IF EXISTS "currentCompany";
--   ALTER TABLE "Member" DROP COLUMN IF EXISTS "currentRole";
--   ALTER TABLE "AffiliatedCompany" DROP COLUMN IF EXISTS "tier";

ALTER TABLE "Member" ADD COLUMN IF NOT EXISTS "currentCompany" TEXT;
ALTER TABLE "Member" ADD COLUMN IF NOT EXISTS "currentRole" TEXT;
ALTER TABLE "AffiliatedCompany" ADD COLUMN IF NOT EXISTS "tier" TEXT;
