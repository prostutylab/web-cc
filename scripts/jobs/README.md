# Job data scripts

One-off scripts for cleaning up the existing jobs. **They are not run by the app and
nothing here has been run against your real database.** Each one is a dry run
unless you pass `--apply`, and writing also needs `--confirm-host=<host>` (the
dry run prints the exact command), so a script cannot change the wrong database
by accident.

They read `DATABASE_URL` from `.env`. Check the host printed on the first line of
every run. The logo script also needs the three `IMAGEKIT_*` values.

## Order

1. **Add the deadline column** (once). Run `prisma/sql/2026-10-job-deadline.sql`
   in the Supabase SQL editor. It only adds a nullable column and two indexes, it
   is safe to run twice, and it changes no existing row. **Do this before
   deploying the new code**, because the site now reads `Job.deadline`. The file
   ends with the rollback commands.

2. **See what needs attention** (read-only):

   ```
   npm run jobs:report
   ```

3. **Self-host the company logos.** First look at the dry run (it downloads the
   logos and checks them but uploads nothing):

   ```
   npm run jobs:logos
   ```

   Then, if you are happy:

   ```
   npm run jobs:logos -- --apply --confirm-host=<host from the dry run>
   ```

   The old URLs are saved to `scripts/jobs/backups/logos-<time>.json` first.
   A logo that can no longer be downloaded is skipped and left alone. The site
   then shows the company's first letter instead of a broken image. For those
   jobs, upload a new logo in the admin job form.

4. **Fix individual records.** Open `scripts/jobs/fixes.json`. Each entry is a
   proposed change with the reason. Change `"approved"` to `true` only for the
   ones you agree with (edit or delete the rest), then:

   ```
   npm run jobs:fix
   npm run jobs:fix -- --apply --confirm-host=<host>
   ```

   The first command shows before and after for each approved entry. The old
   values are saved to `scripts/jobs/backups/fixes-<time>.json`.

## Notes

- A job whose deadline has passed disappears from the public list and the home
  page, and its own page shows "This job is closed". After you apply the HSBC
  deadline fix, that job counts as closed.
- A job with no deadline is never hidden automatically, because the site cannot
  know it is closed. Jobs with no deadline that were added more than 90 days ago
  get a "may already be closed" notice on their page, and a warning in the admin
  list. Add a real deadline in the admin job form, or delete the job.
- `scripts/jobs/backups/` is ignored by git. Keep those files until you are sure
  the change is right.
