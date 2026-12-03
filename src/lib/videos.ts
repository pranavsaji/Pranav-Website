// Pranav Innovates videos come from the channel's own feed (pranavinnovates.com/videos.json, written by Video Studio
// when a video goes live), so /videos and /channels stay current without a redeploy.

export const VIDEO_REVALIDATE = 21600; // 6 hours

const FEEDS = ["https://pranavinnovates.com/videos.json", "https://pranavinnovates.pages.dev/videos.json"];

// Feed series names that read badly on a public page.
const SERIES_LABEL: Record<string, string> = { "Recovered from studio": "More videos" };

export type Video = {
  title: string;
  url: string;
  series: string | null;
  published: string | null;
  summary: string;
  youtube: string | null;
  thumbnail: string | null;
  instagram: string | null;
};

export async function getVideos(): Promise<Video[]> {
  for (const feed of FEEDS) {
    try {
      const r = await fetch(feed, { next: { revalidate: VIDEO_REVALIDATE } });
      if (!r.ok) continue;
      const data = await r.json();
      if (Array.isArray(data?.videos)) {
        return data.videos
          .filter((v: Video) => typeof v?.title === "string" && typeof v?.url === "string" && v.url.startsWith("https://"))
          .map((v: Video) => ({ ...v, series: v.series ? (SERIES_LABEL[v.series] ?? v.series) : null }));
      }
    } catch {
      // try the next feed
    }
  }
  return [];
}

export function videoDay(v: Video) {
  if (!v.published) return "";
  const d = new Date(v.published);
  return isNaN(d.getTime())
    ? ""
    : d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "America/Los_Angeles" });
}

function youtubeId(url: string | null) {
  const m = url?.match(/(?:v=|youtu\.be\/|shorts\/)([A-Za-z0-9_-]{11})/);
  return m ? m[1] : null;
}

// schema.org VideoObject for one video, so search and AI engines can attribute the video to Pranav.
export function videoSchema(v: Video) {
  const id = youtubeId(v.youtube);
  return {
    "@type": "VideoObject",
    name: v.title,
    description: v.summary || v.title,
    url: v.url,
    ...(v.thumbnail ? { thumbnailUrl: v.thumbnail } : {}),
    ...(v.published ? { uploadDate: v.published } : {}),
    ...(id ? { embedUrl: `https://www.youtube.com/embed/${id}` } : {}),
    creator: { "@id": "https://pranav-saji.com/#pranav-saji" },
  };
}
