export interface YouTubeVideo {
  videoId: string;
  title: string;
  thumbnail: string;
  published: string;
}

interface LockupViewModel {
  contentId?: string;
  contentType?: string;
  contentImage?: {
    thumbnailViewModel?: {
      image?: {
        sources?: { url: string }[];
      };
    };
  };
  metadata?: {
    lockupMetadataViewModel?: {
      title?: { content?: string };
      metadata?: {
        contentMetadataViewModel?: {
          metadataRows?: {
            metadataParts?: {
              text?: { content?: string };
            }[];
          }[];
        };
      };
    };
  };
}

interface RichItemContent {
  lockupViewModel?: LockupViewModel;
}

interface RichItemRenderer {
  content?: RichItemContent;
}

function collectVideos(data: unknown): YouTubeVideo[] {
  const videos: YouTubeVideo[] = [];

  const tabs = (data as any)?.contents?.twoColumnBrowseResultsRenderer?.tabs ?? [];
  const videosTab = tabs.find(
    (t: any) => t?.tabRenderer?.title === "Videos"
  );
  if (!videosTab) return videos;

  const contents =
    videosTab?.tabRenderer?.content?.richGridRenderer?.contents ?? [];

  for (const item of contents) {
    const richItem: RichItemRenderer | undefined = item?.richItemRenderer;
    if (!richItem) continue;

    const lockup = richItem?.content?.lockupViewModel;
    if (!lockup) continue;

    const videoId = lockup.contentId;
    const contentType = lockup.contentType;
    if (!videoId || contentType === "SHORT_VIDEO") continue;

    const title =
      lockup.metadata?.lockupMetadataViewModel?.title?.content ?? "";
    if (!title) continue;

    const sources =
      lockup.contentImage?.thumbnailViewModel?.image?.sources ?? [];
    const thumbnail = sources.length > 0 ? sources[sources.length - 1].url : "";

    const rows =
      lockup.metadata?.lockupMetadataViewModel?.metadata
        ?.contentMetadataViewModel?.metadataRows ?? [];
    const parts = rows.flatMap((r) => r.metadataParts ?? []);
    const published =
      parts
        .map((p) => p.text?.content ?? "")
        .filter((t) => t.includes("hace") || t.includes("año") || /\d/.test(t))
        .filter((t) => !t.includes("vista"))
        .slice(-1)[0] ?? "";

    videos.push({ videoId, title, thumbnail, published });
  }

  return videos;
}

export async function getLatestVideos(maxResults = 9): Promise<YouTubeVideo[]> {
  const res = await fetch("https://www.youtube.com/@dpm3battery/videos", {
    headers: {
      "User-Agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
    },
    next: { revalidate: 3600 },
  });

  if (!res.ok) return [];

  const html = await res.text();
  const match = html.match(/ytInitialData\s*=\s*({.+?});/);
  if (!match) return [];

  try {
    const data = JSON.parse(match[1]);
    const all = collectVideos(data);
    return all.slice(0, maxResults);
  } catch {
    return [];
  }
}
