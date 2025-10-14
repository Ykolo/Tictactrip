import { NextResponse } from "next/server";
import { v4 as uuidv4 } from "uuid";

// Table en mémoire (email → token)
const tokens = new Map<string, string>();

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const email = body.email?.trim();

    if (!email) {
      return NextResponse.json({ error: "Missing email" }, { status: 400 });
    }

    // Si l'email a déjà un token, on le réutilise
    if (tokens.has(email)) {
      return NextResponse.json({ token: tokens.get(email) });
    }

    const token = uuidv4();
    tokens.set(email, token);

    return NextResponse.json({ token });
  } catch (err) {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }
}
