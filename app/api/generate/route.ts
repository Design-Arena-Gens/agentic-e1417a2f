import { NextResponse } from "next/server";
import { generateCampaignPlan, type GenerationRequest } from "@/lib/generator";

const REQUIRED_FIELDS: Array<keyof GenerationRequest> = [
  "niche",
  "offerName",
  "platform",
  "tone",
  "audience",
  "goal"
];

export async function POST(request: Request) {
  try {
    const payload = (await request.json()) as Partial<GenerationRequest>;
    const missing = REQUIRED_FIELDS.filter(
      (field) => !payload[field] || payload[field]?.toString().trim().length === 0
    );

    if (missing.length > 0) {
      return NextResponse.json(
        { error: `Missing required fields: ${missing.join(", ")}` },
        { status: 400 }
      );
    }

    const plan = generateCampaignPlan(payload as GenerationRequest);
    return NextResponse.json({ plan });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unknown error occurred.";
    return NextResponse.json(
      { error: "Failed to generate campaign plan.", details: message },
      { status: 500 }
    );
  }
}
