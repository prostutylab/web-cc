# Optional SQL (not needed)

Nothing in this folder needs to be run. The website works on your database exactly
as it is, and the MIC registration is live, so the database should not be changed.

These files only exist in case you ever decide to switch on three extra features:

| File | Adds | Feature |
|---|---|---|
| `2026-10-job-deadline.sql` | `Job.deadline` | Job deadlines: expired jobs disappear, "Closing soon" and "Closed" badges, deadline on the job page |
| `2026-10-members-affiliations-fields.sql` | `Member.currentCompany`, `Member.currentRole`, `AffiliatedCompany.tier` | Alumni "where they work now"; Title / Signature / Partner groups on /affiliations |

Each file only ADDS an empty optional column and changes no existing row. If you
run one, the site notices and turns that feature on by itself (see
`src/lib/optionalColumns.ts`). Until then those features are off and cause no
errors. Each file ends with its rollback commands.
