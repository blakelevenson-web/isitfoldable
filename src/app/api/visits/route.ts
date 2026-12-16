import { NextRequest, NextResponse } from "next/server";
import { createVisit, getAllVisits } from "@/lib/queries";

// All visits, newest first (used by the admin "Recent Reviews" edit list)
export async function GET() {
  return NextResponse.json(await getAllVisits("recent"));
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const {
    shopId, date, sliceType,
    scoreOverall, scoreDough, scoreSauce, scoreCheese, scoreFoldability,
    comments, photoUrl,
  } = body;

  if (!shopId || !date || !sliceType) {
    return NextResponse.json({ error: "Shop, date, and slice type are required." }, { status: 400 });
  }

  for (const [name, val] of Object.entries({ scoreOverall, scoreDough, scoreSauce, scoreCheese, scoreFoldability })) {
    if (typeof val !== "number" || isNaN(val) || val < 0 || val > 10) {
      return NextResponse.json({ error: `${name} must be a number between 0 and 10.` }, { status: 400 });
    }
  }

  const visit = await createVisit({
    shopId, date, sliceType,
    scoreOverall, scoreDough, scoreSauce, scoreCheese, scoreFoldability,
    comments: comments || undefined,
    photoUrl: photoUrl || undefined,
  });

  return NextResponse.json(visit, { status: 201 });
}
