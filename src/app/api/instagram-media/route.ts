import { NextRequest, NextResponse } from "next/server";

const ALLOWED_HOST_PATTERN =
  /^(?:[a-z0-9-]+\.)+(?:cdninstagram\.com|fbcdn\.net)$/;

function buildSafeInstagramCdnUrl(rawUrl: string): string | null {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== "https:") return null;
    if (parsed.username || parsed.password || parsed.port) return null;

    const host = parsed.hostname.toLowerCase();
    if (!ALLOWED_HOST_PATTERN.test(host)) return null;

    const safeUrl = new URL(parsed.pathname + parsed.search, `https://${host}`);
    return safeUrl.toString();
  } catch {
    return null;
  }
}

export async function GET(request: NextRequest) {
  const rawUrl = request.nextUrl.searchParams.get("url") || "";
  const safeUrl = buildSafeInstagramCdnUrl(rawUrl);
  if (!safeUrl) {
    return NextResponse.json({ error: "Invalid media URL" }, { status: 400 });
  }

  try {
    const headers: HeadersInit = {
      "User-Agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
    };

    const range = request.headers.get("range");
    if (range && /^bytes=\d*-\d*$/.test(range)) {
      headers["Range"] = range;
    }

    const upstream = await fetch(safeUrl, { headers, redirect: "error" });
    if (!upstream.ok && upstream.status !== 206) {
      return NextResponse.json(
        { error: "Upstream media fetch failed" },
        { status: upstream.status }
      );
    }

    const responseHeaders = new Headers();
    const contentType = upstream.headers.get("content-type");
    const contentLength = upstream.headers.get("content-length");
    const contentRange = upstream.headers.get("content-range");
    const acceptRanges = upstream.headers.get("accept-ranges");

    if (contentType) responseHeaders.set("Content-Type", contentType);
    if (contentLength) responseHeaders.set("Content-Length", contentLength);
    if (contentRange) responseHeaders.set("Content-Range", contentRange);
    if (acceptRanges) responseHeaders.set("Accept-Ranges", acceptRanges);
    responseHeaders.set("Cache-Control", "public, max-age=3600");

    return new NextResponse(upstream.body, {
      status: upstream.status,
      headers: responseHeaders,
    });
  } catch {
    return NextResponse.json(
      { error: "Failed to proxy media" },
      { status: 502 }
    );
  }
}
