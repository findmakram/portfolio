import { NextResponse } from "next/server";

import { AuditError, runAudit } from "@/app/lib/audit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 6;
const hits = new Map<string, number[]>();

function isRateLimited(key: string): boolean {
    const now = Date.now();
    const recent = (hits.get(key) ?? []).filter((time) => now - time < WINDOW_MS);
    recent.push(now);
    hits.set(key, recent);

    if (hits.size > 5000) {
        for (const [existingKey, times] of hits) {
            if (times.every((time) => now - time >= WINDOW_MS)) {
                hits.delete(existingKey);
            }
        }
    }

    return recent.length > MAX_REQUESTS;
}

export async function POST(request: Request) {
    const forwarded = request.headers.get("x-forwarded-for") ?? "";
    const ip = forwarded.split(",")[0]?.trim() || "unknown";

    if (isRateLimited(ip)) {
        return NextResponse.json(
            { error: "Too many audits from this connection. Try again in a few minutes." },
            { status: 429 }
        );
    }

    let body: unknown;
    try {
        body = await request.json();
    } catch {
        return NextResponse.json({ error: "Send a website address to audit." }, { status: 400 });
    }

    const url =
        typeof body === "object" && body !== null && "url" in body
            ? String((body as { url: unknown }).url ?? "")
            : "";

    if (!url.trim()) {
        return NextResponse.json({ error: "Enter a website address to audit." }, { status: 400 });
    }

    if (url.length > 2048) {
        return NextResponse.json({ error: "That address is too long." }, { status: 400 });
    }

    try {
        const result = await runAudit(url);
        return NextResponse.json(result, {
            headers: { "cache-control": "no-store" },
        });
    } catch (error) {
        if (error instanceof AuditError) {
            return NextResponse.json({ error: error.message }, { status: 422 });
        }
        console.error("Audit failed", error);
        return NextResponse.json(
            { error: "Something went wrong running that audit. Try again in a moment." },
            { status: 500 }
        );
    }
}
