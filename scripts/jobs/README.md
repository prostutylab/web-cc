# Job data scripts

One-off scripts for cleaning up the existing jobs. **They are not run by the app and
nothing here has been run against your real database.** Each one is a dry run
unless you pass `--apply`, and writing also needs `--confirm-host=<host>` (the
dry run prints the exact command), so a script cannot change the wrong database
by accident.

They read `DATABASE_URL` from `.env`. Check the host printed on the first line of
every run. The logo script also needs the three `IMAGEKIT_*` values.

## Order

(None of these scripts changes the database structure. They only read jobs and, when you approve it, fix some records or logos.)

1. **No database change is needed.** The site works on your database as it is. Job
   deadlines, and the closed-job rules that depend on them, stay switched off until
   a deadline column exists. `prisma/sql/optional/` holds an optional SQL file for
   that, which you do not have to run.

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

- Only if a deadline column exists: a job whose deadline has passed disappears from the public list and the home
  page, and its own page shows "This job is closed". The HSBC deadline fix is skipped while there is no deadline column.
- A job with no deadline is never hidden automatically, because the site cannot
  know it is closed. Jobs with no deadline that were added more than 90 days ago
  get a "may already be closed" notice on their page, and a warning in the admin
  list. Add a real deadline in the admin job form, or delete the job.
- `scripts/jobs/backups/` is ignored by git. Keep those files until you are sure
  the change is right.
