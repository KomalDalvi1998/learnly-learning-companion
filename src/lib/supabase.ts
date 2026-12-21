import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env["VITE_SUPABASE_URL"] as string | undefined;
const supabaseKey = import.meta.env["VITE_SUPABASE_PUBLISHABLE_KEY"] as string | undefined;

export const supabaseConfigured = Boolean(supabaseUrl && supabaseKey);

export const supabase = createClient(
  supabaseUrl || "http://127.0.0.1:54321",
  supabaseKey || "public-anon-key",
);

export async function testSupabaseConnection() {
  if (!supabaseConfigured) {
    console.error("Supabase is not configured. Set VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY.");
    return;
  }

  const { error } = await supabase.from("connection_test").select("*").limit(1);

  if (error) {
    console.error("Supabase test:", error.message);
    return;
  }

  console.log("Supabase connection successful");
}
