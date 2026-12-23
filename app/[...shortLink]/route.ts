import type { NextRequest } from "next/server";

// The visitor goes to the short domain themselves, rather than this server looking the link up
// for them, so that clicks are counted with their real location and device.
export function GET(request: NextRequest) {
    const { pathname, search } = request.nextUrl;

    return new Response(null, {
        status: 302,
        headers: { Location: `https://go.bsb.dev${pathname}${search}`, "Cache-Control": "no-store" },
    });
}
