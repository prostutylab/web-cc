// Shared helpers for the one-off job scripts. Not a script itself.
import "dotenv/config";

export const args = process.argv.slice(2);
export const flag = (name: string) => args.includes(`--${name}`);
export const option = (name: string) =>
  args.find((a) => a.startsWith(`--${name}=`))?.split("=").slice(1).join("=");

// The host part of DATABASE_URL, so you can see which database a script will use.
// The user name and password are never printed.
export function databaseHost(): string {
  const url = process.env.DATABASE_URL;
  if (!url) {
    console.error("DATABASE_URL is not set. Add it to .env first.");
    process.exit(1);
  }
  try {
    return new URL(url).host;
  } catch {
    console.error("DATABASE_URL is not a valid connection string.");
    process.exit(1);
  }
}

// Every script runs as a dry run unless you pass --apply. To write anything you
// must also pass --confirm-host=<host>, copied from the dry run output. This
// stops a script from writing to the wrong database by accident.
export function resolveMode(scriptName: string): { apply: boolean; host: string } {
  const host = databaseHost();
  const apply = flag("apply");
  console.log(`Database host: ${host}`);
  if (!apply) {
    console.log("Mode: DRY RUN (nothing will be changed)\n");
    return { apply: false, host };
  }
  if (option("confirm-host") !== host) {
    console.error(
      `\nRefusing to write. To apply, run again with --apply --confirm-host=${host}`
    );
    console.error(`(Example: npm run ${scriptName} -- --apply --confirm-host=${host})`);
    process.exit(1);
  }
  console.log("Mode: APPLY (the database WILL be changed)\n");
  return { apply: true, host };
}

export function timestamp(): string {
  return new Date().toISOString().replace(/[:.]/g, "-");
}
