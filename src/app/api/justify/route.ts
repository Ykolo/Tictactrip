import { NextRequest, NextResponse } from "next/server";
import { justifyText } from "../_lib/justify";
import { checkLimit, getRemaining, getResetTime } from "../_lib/rateLimiter";

export const POST = async (req: NextRequest) => {
  try {
    const authHeader = req.headers.get("Authorization");
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return NextResponse.json(
        { error: "Missing or invalid token" },
        { status: 403 }
      );
    }

    const token = authHeader.replace("Bearer ", "").trim();

    // Lecture du texte brut
    const text = await req.text();
    const words = text.trim().split(/\s+/);
    const wordCount = words.length;

    // Vérifie le quota
    const allowed = checkLimit(token, wordCount);
    if (!allowed) {
      return NextResponse.json(
        {
          error: "Payment Required",
          remaining: getRemaining(token),
          reset: new Date(getResetTime(token)).toISOString(),
        },
        { status: 402 }
      );
    }

    // Justifie le texte
    const justified = justifyText(text);
    return new Response(justified, {
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  } catch (error: unknown) {
    if (error instanceof Error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    } else {
      return NextResponse.json({ error: "Unknown error" }, { status: 500 });
    }
  }
};
