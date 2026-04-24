import crypto from "node:crypto";
import { prisma } from "./db";

const SALT = process.env.ANALYTICS_SALT ?? "apexdevs-local-salt";

export function sessionIdFrom(ip: string, userAgent: string): string {
  const day = new Date().toISOString().slice(0, 10);
  return crypto
    .createHash("sha256")
    .update(`${ip}|${userAgent}|${day}|${SALT}`)
    .digest("hex")
    .slice(0, 32);
}

type RecordArgs = {
  type: "pageview" | "cta_click" | "form_view" | "form_submit";
  path?: string;
  meta?: Record<string, unknown>;
  sessionId: string;
  referrer?: string | null;
  userAgent?: string | null;
};

export async function recordEvent(args: RecordArgs) {
  await prisma.analyticsEvent.create({
    data: {
      type: args.type,
      path: args.path ?? "/",
      meta: args.meta ? JSON.stringify(args.meta) : null,
      sessionId: args.sessionId,
      referrer: args.referrer ?? null,
      userAgent: args.userAgent ?? null,
    },
  });
}
