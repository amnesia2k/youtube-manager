import { type NextRequest } from "next/server";
import getYouTubeClient from "@/lib/youtube";

export async function GET(req: NextRequest) {
  const youtube = await getYouTubeClient(req);

  const params = new URL(req.url).searchParams;
  const pageToken = params.get("pageToken") ?? undefined;
  const maxResults = parseInt(params.get("maxResults") ?? "10");

  const res = await youtube.playlistItems.list({
    part: ["snippet", "contentDetails"],
    maxResults,
    playlistId: "WL",
    pageToken,
  });

  return Response.json(res.data);
}
