import { supabase } from "@/lib/supabase";

export async function GET() {
  const { data, error } = await supabase
    .from("matches")
    .insert([
      {
        id: "ind-vs-test",
        opponent: "Australia",
        match_date: "2026-01-01",
        tournament: "Test Series",
        venue: "Melbourne",
        result: "India won",
        format: "Test"
      }
    ]);

  return Response.json({ data, error });
}