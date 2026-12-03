import { NextResponse } from "next/server";
import { fetchInstagramEmbedMedia } from "@/utils/instagramEmbed";
import {
  extractReelId,
  instagramReels,
  type InstagramReelItem,
} from "@/utils/instagramReels";

interface GraphMediaItem {
  id: string;
  media_type?: string;
  media_product_type?: string;
  media_url?: string;
  thumbnail_url?: string;
  permalink?: string;
}

function toProxiedUrl(reelId: string, kind: "thumb" | "video"): string {
  return `/api/instagram-media?id=${encodeURIComponent(reelId)}&kind=${kind}`;
}

async function fetchReelMediaFromEmbed(
  reel: InstagramReelItem
): Promise<InstagramReelItem> {
  const reelId = extractReelId(reel.url);
  if (!reelId) return reel;

  const { thumbnailUrl, videoUrl } = await fetchInstagramEmbedMedia(reelId);

  return {
    ...reel,
    thumbnailUrl: thumbnailUrl ? toProxiedUrl(reelId, "thumb") : reel.thumbnailUrl,
    videoUrl: videoUrl ? toProxiedUrl(reelId, "video") : reel.videoUrl,
  };
}

export async function GET() {
  const token = process.env.INSTAGRAM_ACCESS_TOKEN;

  if (token) {
    try {
      const endpoint = new URL("https://graph.instagram.com/me/media");
      endpoint.searchParams.set(
        "fields",
        "id,media_type,media_product_type,media_url,thumbnail_url,permalink"
      );
      endpoint.searchParams.set("limit", "20");
      endpoint.searchParams.set("access_token", token);

      const res = await fetch(endpoint.toString(), {
        next: { revalidate: 3600 },
      });

      if (res.ok) {
        const data = (await res.json()) as { data?: GraphMediaItem[] };
        const reels: InstagramReelItem[] = (data.data || [])
          .filter(
            (item) =>
              item.media_product_type === "REELS" ||
              item.media_type === "VIDEO" ||
              item.permalink?.includes("/reel/")
          )
          .slice(0, 6)
          .map((item) => ({
            id: item.id,
            url: item.permalink || "",
            thumbnailUrl: item.thumbnail_url,
            videoUrl: item.media_url,
          }));

        if (reels.length > 0) {
          return NextResponse.json({ source: "instagram", reels });
        }
      }
    } catch (error) {
      console.error("Failed to fetch Instagram Graph API reels:", error);
    }
  }

  const enriched = await Promise.all(
    instagramReels.slice(0, 6).map(fetchReelMediaFromEmbed)
  );

  return NextResponse.json({
    source: "embed",
    reels: enriched,
  });
}
