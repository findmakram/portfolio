import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Liveness probe for external uptime monitoring.
 *
 * This intentionally does no outbound work. It answers one question: is the
 * deployment up and routing correctly? The end-to-end audit path is covered
 * separately by the scheduled monitor, which posts a real audit request.
 */
export async function GET() {
    return NextResponse.json(
        {
            status: "ok",
            service: "findmak-audit",
            checkedAt: new Date().toISOString(),
        },
        {
            headers: {
                "cache-control": "no-store, max-age=0",
            },
        }
    );
}
