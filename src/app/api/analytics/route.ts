import { NextRequest, NextResponse } from "next/server";
import { recordEvent, sessionIdFrom } from "@/lib/analytics";

const ALLOWED_TYPES = new Set(["pageview", "cta_click", "form_view", "form_submit"]);

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    if (!body || typeof body !== "object") {
      return NextResponse.json({ error: "bad request" }, { status: 400 });
    }

    const type = String(body.type ?? "");
    if (!ALLOWED_TYPES.has(type)) {
      return NextResponse.json({ error: "bad type" }, { status: 400 });
    }

    const path = typeof body.path === "string" && body.path.length < 256 ? body.path : "/";
    const referrer =
      typeof body.referrer === "string" && body.referrer.length < 512 ? body.referrer : null;
    const meta = body.meta && typeof body.meta === "object" ? body.meta : undefined;

    const userAgent = req.headers.get("user-agent") ?? "";
    const forwarded = req.headers.get("x-forwarded-for") ?? "";
    const ip = forwarded.split(",")[0].trim() || "unknown";
    const sessionId = sessionIdFrom(ip, userAgent);

    await recordEvent({
      type: type as "pageview" | "cta_click" | "form_view" | "form_submit",
      path,
      referrer,
      userAgent: userAgent.slice(0, 512),
      sessionId,
      meta,
    });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "server error" }, { status: 500 });
  }
}
