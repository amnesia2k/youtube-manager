/* eslint-disable @typescript-eslint/no-empty-function */
"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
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
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Search, Filter, Clock, List, Plus } from "lucide-react";
import { VideoCard } from "@/components/video-card";

const searchResults = [
  {
    id: "1",
    title: "React 18 New Features and Updates",
    channel: "React Official",
    duration: "28:45",
    thumbnail: "/placeholder.svg?height=180&width=320",
    views: "1.2M views",
    publishedDate: "2 weeks ago",
  },
  {
    id: "2",
    title: "Complete Node.js Tutorial for Beginners",
    channel: "Programming with Mosh",
    duration: "1:24:32",
    thumbnail: "/placeholder.svg?height=180&width=320",
    views: "856K views",
    publishedDate: "1 month ago",
  },
  {
    id: "3",
    title: "CSS Grid Layout - Complete Guide",
    channel: "Web Dev Simplified",
    duration: "32:18",
    thumbnail: "/placeholder.svg?height=180&width=320",
    views: "642K views",
    publishedDate: "3 weeks ago",
  },
  {
    id: "4",
    title: "TypeScript in 100 Seconds",
    channel: "Fireship",
    duration: "2:15",
    thumbnail: "/placeholder.svg?height=180&width=320",
    views: "2.1M views",
    publishedDate: "1 week ago",
  },
  {
    id: "5",
    title: "Building a Full Stack App with Next.js 14",
    channel: "Code with Antonio",
    duration: "3:45:22",
    thumbnail: "/placeholder.svg?height=180&width=320",
    views: "423K views",
    publishedDate: "5 days ago",
  },
  {
    id: "6",
    title: "Docker Crash Course for Developers",
    channel: "TechWorld with Nana",
    duration: "1:12:45",
    thumbnail: "/placeholder.svg?height=180&width=320",
    views: "789K views",
    publishedDate: "2 weeks ago",
  },
];

const playlists = [
  { id: "1", name: "Web Development" },
  { id: "2", name: "JavaScript Tutorials" },
  { id: "3", name: "React Projects" },
  { id: "4", name: "DevOps & Tools" },
];

export default function SearchPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("relevance");
  const [duration, setDuration] = useState("any");
  const [isPlaylistModalOpen, setIsPlaylistModalOpen] = useState(false);
  const [selectedVideoId, setSelectedVideoId] = useState<string | null>(null);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // Search functionality would be implemented here
    console.log("Searching for:", searchQuery);
  };

  const handleAddToWatchLater = (videoId: string) => {
    console.log("Adding to Watch Later:", videoId);
  };

  const handleAddToPlaylist = (videoId: string) => {
    setSelectedVideoId(videoId);
    setIsPlaylistModalOpen(true);
  };

  return (
    <div className="flex-1 space-y-6 p-6">
      <div>
        <h1 className="mb-2 text-3xl font-bold tracking-tight">
          Search YouTube
        </h1>
        <p className="text-muted-foreground">
          Find videos and add them to your Watch Later or playlists
        </p>
      </div>

      <form onSubmit={handleSearch} className="flex gap-2">
        <div className="relative flex-1">
          <Search className="text-muted-foreground absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 transform" />
          <Input
            placeholder="Search for videos..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <Button type="submit">Search</Button>
      </form>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4" />
          <span className="text-sm font-medium">Filters:</span>
        </div>
        <Select value={sortBy} onValueChange={setSortBy}>
          <SelectTrigger className="w-40">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="relevance">Relevance</SelectItem>
            <SelectItem value="date">Upload Date</SelectItem>
            <SelectItem value="views">View Count</SelectItem>
            <SelectItem value="rating">Rating</SelectItem>
          </SelectContent>
        </Select>
        <Select value={duration} onValueChange={setDuration}>
          <SelectTrigger className="w-40">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="any">Any Duration</SelectItem>
            <SelectItem value="short">Under 4 minutes</SelectItem>
            <SelectItem value="medium">4-20 minutes</SelectItem>
            <SelectItem value="long">Over 20 minutes</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {searchQuery && (
        <div className="flex items-center gap-2">
          <span className="text-muted-foreground text-sm">
            Showing results for:
          </span>
          <Badge variant="secondary">{searchQuery}</Badge>
          <span className="text-muted-foreground text-sm">
            ({searchResults.length} results)
          </span>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {searchResults.map((video) => (
          <div key={video.id} className="group">
            <VideoCard
              video={{
                ...video,
                addedDate: video.publishedDate,
              }}
              viewMode="grid"
              isSelected={false}
              onSelect={() => {}}
              showActions={false}
            />
            <div className="mt-2 flex gap-2">
              <Button
                size="sm"
                variant="outline"
                className="flex-1 bg-transparent"
                onClick={() => handleAddToWatchLater(video.id)}
              >
                <Clock className="mr-2 h-4 w-4" />
                Watch Later
              </Button>
              <Button
                size="sm"
                variant="outline"
                className="flex-1 bg-transparent"
                onClick={() => handleAddToPlaylist(video.id)}
              >
                <List className="mr-2 h-4 w-4" />
                Add to Playlist
              </Button>
            </div>
          </div>
        ))}
      </div>

      <Dialog open={isPlaylistModalOpen} onOpenChange={setIsPlaylistModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add to Playlist</DialogTitle>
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
            <Button variant="outline" className="w-full bg-transparent">
              <Plus className="mr-2 h-4 w-4" />
              Create New Playlist
            </Button>
            <div className="flex justify-end gap-2">
              <Button
                variant="outline"
                onClick={() => setIsPlaylistModalOpen(false)}
              >
                Cancel
              </Button>
              <Button onClick={() => setIsPlaylistModalOpen(false)}>
                Add to Playlist
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
