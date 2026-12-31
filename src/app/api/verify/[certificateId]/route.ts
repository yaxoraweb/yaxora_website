import { NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export async function GET(
  _request: Request,
  context: { params: Promise<{ certificateId: string }> }
) {
  const { certificateId } = await context.params;
  const cleanId = decodeURIComponent(certificateId ?? "").trim().toUpperCase();

  if (!cleanId) {
    return NextResponse.json({ status: "not_found", id: "" }, { status: 200 });
  }

  try {
    const supabase = await createServerSupabaseClient();
    const { data, error } = await supabase.rpc("verify_certificate", {
      p_certificate_id: cleanId,
    });

    if (error || !data) {
      return NextResponse.json({ status: "error", id: cleanId }, { status: 500 });
    }

    return NextResponse.json(data, { status: 200 });
  } catch {
    return NextResponse.json({ status: "error", id: cleanId }, { status: 503 });
  }
}
