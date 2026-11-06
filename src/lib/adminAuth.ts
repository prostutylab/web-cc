import { redirect } from "next/navigation";
import { createClient } from "@/utils/supabase/server";

// For admin pages that show personal data: sends visitors who are not signed
// in to the login page. (The admin layout checks too, but a layout is not
// always re-run when moving between pages.)
export async function requireAdminPage(): Promise<void> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login-admin");
}

// Stops an admin change unless someone is signed in. The middleware already keeps
// visitors out of the /admin pages, but a server action is a web address that can
// be called directly, so each action checks for itself. (Every signed-in account
// counts as an admin. There are no roles.)
export async function requireAdmin(): Promise<void> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    throw new Error("You must be signed in to do this.");
  }
}
