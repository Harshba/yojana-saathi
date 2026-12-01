import { NextResponse } from "next/server";
import { getDatabase } from "@/db";
import { pilot } from "@/data/pilot";

export const dynamic = "force-dynamic";

/**
 * Live request counters from the prototype database, published next to the
 * static pilot targets. Nothing here is a measure of government service delivery.
 */
export async function GET() {
  const empty = { eligibility: 0, assistance: 0, saathi: 0, contact: 0, views: 0 };
  try {
    const database = await getDatabase();
    const eligibility = database.collection("eligibility_requests");
    const assistance = database.collection("assistance_requests");
    const saathi = database.collection("saathi_applications");
    const contact = database.collection("contact_messages");
    const views = database.collection("scheme_views");
    const [e, a, s, c, v] = await Promise.all([
      eligibility.countDocuments(),
      assistance.countDocuments(),
      saathi.countDocuments(),
      contact.countDocuments(),
      views.countDocuments(),
    ]);
    const byScheme = await assistance.aggregate<{ _id: string; count: number }>([
      { $group: { _id: "$schemeSlug", count: { $sum: 1 } } },
    ]).toArray();

    return NextResponse.json({
      ok: true,
      demo: true,
      requests: {
        eligibility: e,
        assistance: a,
        saathi: s,
        contact: c,
        views: v,
      },
      assistanceByScheme: byScheme.map((row) => ({ slug: row._id, count: row.count })),
      targets: pilot.targets,
      generatedAt: new Date().toISOString(),
    });
  } catch {
    return NextResponse.json({ ok: true, demo: true, requests: empty, assistanceByScheme: [], targets: pilot.targets });
  }
}
