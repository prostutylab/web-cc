-- OPTIONAL. You do NOT need to run this. The website works without it.
-- The database is not changed by this project (the MIC registration is live).
-- If you never run it, the feature below simply stays switched off.
-- If you ever do run it, the site notices the new column and switches the
-- feature on by itself (see src/lib/optionalColumns.ts). No code change needed.
--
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
-- Rollback (only if needed):
--   ALTER TABLE "Member" DROP COLUMN IF EXISTS "currentCompany";
--   ALTER TABLE "Member" DROP COLUMN IF EXISTS "currentRole";
--   ALTER TABLE "AffiliatedCompany" DROP COLUMN IF EXISTS "tier";

ALTER TABLE "Member" ADD COLUMN IF NOT EXISTS "currentCompany" TEXT;
ALTER TABLE "Member" ADD COLUMN IF NOT EXISTS "currentRole" TEXT;
ALTER TABLE "AffiliatedCompany" ADD COLUMN IF NOT EXISTS "tier" TEXT;
