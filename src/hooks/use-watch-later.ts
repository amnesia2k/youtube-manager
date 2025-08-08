import { useQuery } from "@tanstack/react-query";

type WatchLaterResponse = {
  items: {
    id: string;
    snippet?: {
      title?: string;
      description?: string;
      thumbnails?: {
        default?: { url: string };
        medium?: { url: string };
        high?: { url: string };
      };
      resourceId?: {
        videoId?: string;
      };
    };
  }[];
  nextPageToken?: string;
  prevPageToken?: string;
  pageInfo?: {
    totalResults: number;
    resultsPerPage: number;
  };
};

type Options = {
  pageToken?: string;
  maxResults?: number;
};

export function useWatchLater({ pageToken, maxResults = 10 }: Options) {
  return useQuery<WatchLaterResponse>({
    queryKey: ["watch-later", pageToken, maxResults],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (pageToken) params.append("pageToken", pageToken);
      if (maxResults) params.append("maxResults", maxResults.toString());

      const res = await fetch(`/api/youtube/watch-later?${params}`);
      if (!res.ok) throw new Error("Failed to fetch Watch Later items");
      return res.json() as Promise<WatchLaterResponse>;
    },
    staleTime: 1000 * 60 * 5, // 5 mins
  });
}
