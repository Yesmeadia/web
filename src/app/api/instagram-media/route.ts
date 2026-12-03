import { NextRequest, NextResponse } from "next/server";
import { fetchInstagramEmbedMedia } from "@/utils/instagramEmbed";
import { extractReelId, instagramReels } from "@/utils/instagramReels";

const ALLOWED_REEL_IDS = new Set(
  instagramReels
    .map((reel) => extractReelId(reel.url))
    .filter((id): id is string => Boolean(id))
);

export async function GET(request: NextRequest) {
  const requestedId = request.nextUrl.searchParams.get("id") || "";
  const kind = request.nextUrl.searchParams.get("kind") === "video" ? "video" : "thumb";

  const matchedReelId = Array.from(ALLOWED_REEL_IDS).find(
    (id) => id === requestedId
  );
  if (!matchedReelId) {
    return NextResponse.json({ error: "Invalid media ID" }, { status: 400 });
  }

  try {
    const { thumbnailUrl, videoUrl } = await fetchInstagramEmbedMedia(
      matchedReelId
    );
    const mediaUrl = kind === "video" ? videoUrl : thumbnailUrl;
    if (!mediaUrl) {
      return NextResponse.json({ error: "Media not found" }, { status: 404 });
    }

    const headers: HeadersInit = {
      "User-Agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
    };

    const range = request.headers.get("range");
    if (range && /^bytes=\d*-\d*$/.test(range)) {
      headers["Range"] = range;
    }

    const upstream = await fetch(mediaUrl, { headers, redirect: "error" });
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
