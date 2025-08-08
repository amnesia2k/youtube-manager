"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { List, Trash2, Grid3X3, LayoutList, Filter } from "lucide-react";
import { VideoCard } from "@/components/video-card";
import { useWatchLater } from "@/hooks/use-watch-later";

const watchLaterVideos = [
  {
    id: "1",
    title: "Building Modern React Applications with Next.js 14",
    channel: "Tech Academy",
    duration: "24:15",
    thumbnail: "/placeholder.svg?height=180&width=320",
    addedDate: "2024-01-15",
  },
  {
    id: "2",
    title: "CSS Grid vs Flexbox: Complete Guide 2024",
    channel: "Web Dev Simplified",
    duration: "18:42",
    thumbnail: "/placeholder.svg?height=180&width=320",
    addedDate: "2024-01-14",
  },
  {
    id: "3",
    title: "TypeScript Advanced Patterns You Should Know",
    channel: "Code with Antonio",
    duration: "31:28",
    thumbnail: "/placeholder.svg?height=180&width=320",
    addedDate: "2024-01-13",
  },
  {
    id: "4",
    title: "Docker for Beginners - Complete Tutorial",
    channel: "TechWorld with Nana",
    duration: "45:12",
    thumbnail: "/placeholder.svg?height=180&width=320",
    addedDate: "2024-01-12",
  },
  {
    id: "5",
    title: "JavaScript ES2024 New Features",
    channel: "JavaScript Mastery",
    duration: "16:33",
    thumbnail: "/placeholder.svg?height=180&width=320",
    addedDate: "2024-01-11",
  },
  {
    id: "6",
    title: "Building a Full Stack App with Supabase",
    channel: "Supabase",
    duration: "52:18",
    thumbnail: "/placeholder.svg?height=180&width=320",
    addedDate: "2024-01-10",
  },
];

const playlists = [
  { id: "1", name: "Web Development" },
  { id: "2", name: "JavaScript Tutorials" },
  { id: "3", name: "React Projects" },
  { id: "4", name: "DevOps & Tools" },
];

export default function WatchLaterPage() {
  const [selectedVideos, setSelectedVideos] = useState<string[]>([]);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [sortBy, setSortBy] = useState("recent");
  const [isPlaylistModalOpen, setIsPlaylistModalOpen] = useState(false);

  const [pageToken, setPageToken] = useState<string | undefined>(undefined);

  const { data, isLoading, isError } = useWatchLater({
    pageToken,
    maxResults: 10,
  });

  console.log(data);

  const handleSelectVideo = (videoId: string) => {
    setSelectedVideos((prev) =>
      prev.includes(videoId)
        ? prev.filter((id) => id !== videoId)
        : [...prev, videoId],
    );
  };

  const handleSelectAll = () => {
    setSelectedVideos(
      selectedVideos.length === watchLaterVideos.length
        ? []
        : watchLaterVideos.map((v) => v.id),
    );
  };

  return (
    <div className="flex-1 space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Watch Later</h1>
          <p className="text-muted-foreground">
            {watchLaterVideos.length} videos saved for later
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="icon"
            onClick={() => setViewMode(viewMode === "grid" ? "list" : "grid")}
          >
            {viewMode === "grid" ? (
              <LayoutList className="h-4 w-4" />
            ) : (
              <Grid3X3 className="h-4 w-4" />
            )}
          </Button>
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-40">
              <Filter className="mr-2 h-4 w-4" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="recent">Recently Added</SelectItem>
              <SelectItem value="title">Title A-Z</SelectItem>
              <SelectItem value="duration">Duration</SelectItem>
              <SelectItem value="channel">Channel</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {selectedVideos.length > 0 && (
        <Card className="border-red-200 bg-red-50 dark:border-red-800 dark:bg-red-950/20">
          <CardContent className="flex items-center justify-between p-4">
            <div className="flex items-center gap-2">
              <Badge variant="secondary">
                {selectedVideos.length} selected
              </Badge>
              <Button variant="ghost" size="sm" onClick={handleSelectAll}>
                {selectedVideos.length === watchLaterVideos.length
                  ? "Deselect All"
                  : "Select All"}
              </Button>
            </div>
            <div className="flex items-center gap-2">
              <Dialog
                open={isPlaylistModalOpen}
                onOpenChange={setIsPlaylistModalOpen}
              >
                <DialogTrigger asChild>
                  <Button size="sm">
                    <List className="mr-2 h-4 w-4" />
                    Move to Playlist
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Move to Playlist</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div>
                      <Label>Select Playlist</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Choose a playlist" />
                        </SelectTrigger>
                        <SelectContent>
                          {playlists.map((playlist) => (
                            <SelectItem key={playlist.id} value={playlist.id}>
                              {playlist.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="flex justify-end gap-2">
                      <Button
                        variant="outline"
                        onClick={() => setIsPlaylistModalOpen(false)}
                      >
                        Cancel
                      </Button>
                      <Button onClick={() => setIsPlaylistModalOpen(false)}>
                        Move Videos
                      </Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
              <Button variant="destructive" size="sm">
                <Trash2 className="mr-2 h-4 w-4" />
                Remove
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="mb-4 flex items-center gap-2">
        <Checkbox
          checked={selectedVideos.length === watchLaterVideos.length}
          onCheckedChange={handleSelectAll}
        />
        <span className="text-muted-foreground text-sm">Select all</span>
      </div>

      <div
        className={
          viewMode === "grid"
            ? "grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
            : "space-y-4"
        }
      >
        {watchLaterVideos.map((video) => (
          <VideoCard
            key={video.id}
            video={video}
            isSelected={selectedVideos.includes(video.id)}
            onSelect={() => handleSelectVideo(video.id)}
            viewMode={viewMode}
            showActions
          />
        ))}
      </div>
    </div>
  );
}
