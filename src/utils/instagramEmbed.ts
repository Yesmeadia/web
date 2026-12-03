export interface EmbedMediaUrls {
  thumbnailUrl?: string;
  videoUrl?: string;
}

function unescapeEmbedUrl(raw: string): string {
  return raw
    .replace(/\\\\\//g, "/")
    .replace(/\\\//g, "/")
    .replace(/\\u0025/g, "%")
    .replace(/\\u0026/g, "&");
}

export function isAllowedInstagramCdn(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== "https:" || parsed.port || parsed.username || parsed.password) {
      return false;
    }
    const host = parsed.hostname.toLowerCase();
    return (
      host === "scontent.cdninstagram.com" ||
      host.endsWith(".cdninstagram.com") ||
      host.endsWith(".fbcdn.net")
    );
  } catch {
    return false;
  }
}

export async function fetchInstagramEmbedMedia(
  reelId: string
): Promise<EmbedMediaUrls> {
  if (!/^[A-Za-z0-9_-]+$/.test(reelId)) {
    return {};
  }

  try {
    const res = await fetch(`https://www.instagram.com/reel/${reelId}/embed/`, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
      },
      next: { revalidate: 3600 },
    });

    if (!res.ok) return {};
    const html = await res.text();

    const thumbMatch =
      html.match(/\\"display_url\\":\\"([^"]+)\\"/) ||
      html.match(/"display_url":"([^"]+)"/);
    const videoMatch =
      html.match(/\\"video_url\\":\\"([^"]+)\\"/) ||
      html.match(/"video_url":"([^"]+)"/);

    const thumbnailUrl = thumbMatch ? unescapeEmbedUrl(thumbMatch[1]) : undefined;
    const videoUrl = videoMatch ? unescapeEmbedUrl(videoMatch[1]) : undefined;

    return {
      thumbnailUrl:
        thumbnailUrl && isAllowedInstagramCdn(thumbnailUrl)
          ? thumbnailUrl
          : undefined,
      videoUrl:
        videoUrl && isAllowedInstagramCdn(videoUrl) ? videoUrl : undefined,
    };
  } catch {
    return {};
  }
}
