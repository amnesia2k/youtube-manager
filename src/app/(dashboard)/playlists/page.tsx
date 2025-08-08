/* eslint-disable @typescript-eslint/no-empty-function */
/* eslint-disable @next/next/no-img-element */
"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Plus,
  MoreVertical,
  Play,
  Edit,
  Trash2,
  Eye,
  ArrowLeft,
} from "lucide-react";
import { VideoCard } from "@/components/video-card";

const playlists = [
  {
    id: "1",
    name: "Web Development Tutorials",
    description: "Complete web development course from beginner to advanced",
    videoCount: 24,
    thumbnail: "/placeholder.svg?height=180&width=320",
    createdDate: "2024-01-10",
    isPublic: true,
  },
  {
    id: "2",
    name: "JavaScript Fundamentals",
    description: "Master JavaScript from basics to advanced concepts",
    videoCount: 18,
    thumbnail: "/placeholder.svg?height=180&width=320",
    createdDate: "2024-01-08",
    isPublic: false,
  },
  {
    id: "3",
    name: "React Projects",
    description: "Build amazing React applications step by step",
    videoCount: 12,
    thumbnail: "/placeholder.svg?height=180&width=320",
    createdDate: "2024-01-05",
    isPublic: true,
  },
  {
    id: "4",
    name: "DevOps & Deployment",
    description: "Learn Docker, CI/CD, and cloud deployment strategies",
    videoCount: 15,
    thumbnail: "/placeholder.svg?height=180&width=320",
    createdDate: "2024-01-03",
    isPublic: false,
  },
];

const playlistVideos = [
  {
    id: "1",
    title: "HTML & CSS Basics for Beginners",
    channel: "Web Dev Academy",
    duration: "22:15",
    thumbnail: "/placeholder.svg?height=180&width=320",
    addedDate: "2024-01-15",
  },
  {
    id: "2",
    title: "JavaScript Variables and Data Types",
    channel: "Code Academy",
    duration: "18:42",
    thumbnail: "/placeholder.svg?height=180&width=320",
    addedDate: "2024-01-14",
  },
  {
    id: "3",
    title: "Building Your First Website",
    channel: "Web Tutorials",
    duration: "31:28",
    thumbnail: "/placeholder.svg?height=180&width=320",
    addedDate: "2024-01-13",
  },
];

export default function PlaylistPage() {
  const [selectedPlaylist, setSelectedPlaylist] = useState<string | null>(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const selectedPlaylistData = playlists.find((p) => p.id === selectedPlaylist);

  if (selectedPlaylist && selectedPlaylistData) {
    return (
      <div className="flex-1 space-y-6 p-6">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setSelectedPlaylist(null)}
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Playlists
          </Button>
        </div>

        <div className="flex items-start gap-6">
          <div className="w-80 shrink-0">
            <Card>
              <CardContent className="p-6">
                <img
                  src={selectedPlaylistData.thumbnail || "/placeholder.svg"}
                  alt={selectedPlaylistData.name}
                  className="mb-4 aspect-video w-full rounded-lg object-cover"
                />
                <h2 className="mb-2 text-xl font-bold">
                  {selectedPlaylistData.name}
                </h2>
                <p className="text-muted-foreground mb-4 text-sm">
                  {selectedPlaylistData.description}
                </p>
                <div className="mb-4 flex items-center justify-between">
                  <Badge
                    variant={
                      selectedPlaylistData.isPublic ? "default" : "secondary"
                    }
                  >
                    {selectedPlaylistData.isPublic ? "Public" : "Private"}
                  </Badge>
                  <span className="text-muted-foreground text-sm">
                    {selectedPlaylistData.videoCount} videos
                  </span>
                </div>
                <div className="flex gap-2">
                  <Button className="flex-1">
                    <Play className="mr-2 h-4 w-4" />
                    Play All
                  </Button>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="outline" size="icon">
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem
                        onClick={() => setIsEditModalOpen(true)}
                      >
                        <Edit className="mr-2 h-4 w-4" />
                        Edit Playlist
                      </DropdownMenuItem>
                      <DropdownMenuItem className="text-destructive">
                        <Trash2 className="mr-2 h-4 w-4" />
                        Delete Playlist
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="flex-1">
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Videos</h3>
              <div className="space-y-4">
                {playlistVideos.map((video, index) => (
                  <div key={video.id} className="flex items-center gap-4">
                    <span className="text-muted-foreground w-8 text-sm">
                      {index + 1}
                    </span>
                    <VideoCard
                      video={video}
                      viewMode="list"
                      showActions
                      isSelected={false}
                      onSelect={() => {}}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <Dialog open={isEditModalOpen} onOpenChange={setIsEditModalOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Edit Playlist</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="edit-name">Playlist Name</Label>
                <Input
                  id="edit-name"
                  defaultValue={selectedPlaylistData.name}
                />
              </div>
              <div>
                <Label htmlFor="edit-description">Description</Label>
                <Textarea
                  id="edit-description"
                  defaultValue={selectedPlaylistData.description}
                />
              </div>
              <div className="flex justify-end gap-2">
                <Button
                  variant="outline"
                  onClick={() => setIsEditModalOpen(false)}
                >
                  Cancel
                </Button>
                <Button onClick={() => setIsEditModalOpen(false)}>
                  Save Changes
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    );
  }

  return (
    <div className="flex-1 space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Playlists</h1>
          <p className="text-muted-foreground">
            Organize your videos into custom playlists
          </p>
        </div>
        <Dialog open={isCreateModalOpen} onOpenChange={setIsCreateModalOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Create Playlist
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create New Playlist</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="name">Playlist Name</Label>
                <Input id="name" placeholder="Enter playlist name" />
              </div>
              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  placeholder="Describe your playlist"
                />
              </div>
              <div className="flex justify-end gap-2">
                <Button
                  variant="outline"
                  onClick={() => setIsCreateModalOpen(false)}
                >
                  Cancel
                </Button>
                <Button onClick={() => setIsCreateModalOpen(false)}>
                  Create Playlist
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {playlists.map((playlist) => (
          <Card
            key={playlist.id}
            className="cursor-pointer transition-shadow hover:shadow-md"
            onClick={() => setSelectedPlaylist(playlist.id)}
          >
            <CardHeader className="p-0">
              <img
                src={playlist.thumbnail || "/placeholder.svg"}
                alt={playlist.name}
                className="aspect-video w-full rounded-t-lg object-cover"
              />
            </CardHeader>
            <CardContent className="p-4">
              <div className="mb-2 flex items-start justify-between">
                <CardTitle className="line-clamp-2 text-base">
                  {playlist.name}
                </CardTitle>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>
                      <Eye className="mr-2 h-4 w-4" />
                      View
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <Edit className="mr-2 h-4 w-4" />
                      Edit
                    </DropdownMenuItem>
                    <DropdownMenuItem className="text-destructive">
                      <Trash2 className="mr-2 h-4 w-4" />
                      Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
              <p className="text-muted-foreground mb-3 line-clamp-2 text-sm">
                {playlist.description}
              </p>
              <div className="flex items-center justify-between">
                <Badge variant={playlist.isPublic ? "default" : "secondary"}>
                  {playlist.isPublic ? "Public" : "Private"}
                </Badge>
                <span className="text-muted-foreground text-sm">
                  {playlist.videoCount} videos
                </span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
