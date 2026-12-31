import { NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export async function GET() {
  try {
    const supabase = await createServerSupabaseClient();

    const [domainsRes, tiersRes, plansRes] = await Promise.all([
      supabase
        .from("internship_domains")
        .select(
          "id, display_number, slug, name, category, description, focus_areas, icon_key, icon_src, sort_order"
        )
        .eq("is_active", true)
        .order("sort_order", { ascending: true }),
      supabase
        .from("internship_tiers")
        .select(
          "id, tier_order, slug, name, description, concepts_combined, exact_requirements_count"
        )
        .order("tier_order", { ascending: true }),
      supabase
        .from("internship_plans")
        .select(
          "id, slug, days, tier_id, price_inr, currency, project_count, pace_days, grace_period_days, theme_sequence, is_popular, is_best_value, sort_order"
        )
        .eq("is_active", true)
        .order("sort_order", { ascending: true }),
    ]);

    if (domainsRes.error || tiersRes.error || plansRes.error) {
      return NextResponse.json(
        { error: "Unable to load internship catalogue." },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        domains: domainsRes.data,
        tiers: tiersRes.data,
        plans: plansRes.data,
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: "Catalogue service unavailable." },
      { status: 503 }
    );
  }
}
