/* eslint-disable @next/next/no-img-element */
"use client"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Play, MoreVertical, List, Trash2, ExternalLink } from "lucide-react"

interface Video {
  id: string
  title: string
  channel: string
  duration: string
  thumbnail: string
  addedDate: string
  views?: string
}

interface VideoCardProps {
  video: Video
  isSelected: boolean
  onSelect: () => void
  viewMode: "grid" | "list"
  showActions?: boolean
}

export function VideoCard({ video, isSelected, onSelect, viewMode, showActions = false }: VideoCardProps) {
  if (viewMode === "list") {
    return (
      <Card className="w-full">
        <CardContent className="p-4">
          <div className="flex items-center gap-4">
            {showActions && <Checkbox checked={isSelected} onCheckedChange={onSelect} />}
            <div className="relative">
              <img
                src={video.thumbnail || "/placeholder.svg"}
                alt={video.title}
                className="w-40 aspect-video object-cover rounded-lg"
              />
              <Badge variant="secondary" className="absolute bottom-2 right-2 text-xs bg-black/80 text-white">
                {video.duration}
              </Badge>
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-medium line-clamp-2 mb-1">{video.title}</h3>
              <p className="text-sm text-muted-foreground mb-2">{video.channel}</p>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                {video.views && <span>{video.views}</span>}
                <span>•</span>
                <span>{video.addedDate}</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button size="sm" className="bg-red-600 hover:bg-red-700">
                <Play className="h-4 w-4 mr-2 fill-white" />
                Play
              </Button>
              {showActions && (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>
                      <ExternalLink className="h-4 w-4 mr-2" />
                      Open in YouTube
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <List className="h-4 w-4 mr-2" />
                      Add to Playlist
                    </DropdownMenuItem>
                    <DropdownMenuItem className="text-destructive">
                      <Trash2 className="h-4 w-4 mr-2" />
                      Remove
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="group hover:shadow-md transition-shadow">
      <CardContent className="p-0">
        <div className="relative">
          {showActions && (
            <Checkbox
              checked={isSelected}
              onCheckedChange={onSelect}
              className="absolute top-2 left-2 z-10 bg-white/90 border-white"
            />
          )}
          <img
            src={video.thumbnail || "/placeholder.svg"}
            alt={video.title}
            className="w-full aspect-video object-cover rounded-t-lg"
          />
          <Badge variant="secondary" className="absolute bottom-2 right-2 text-xs bg-black/80 text-white">
            {video.duration}
          </Badge>
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors rounded-t-lg flex items-center justify-center">
            <Button
              size="icon"
              className="opacity-0 group-hover:opacity-100 transition-opacity bg-red-600 hover:bg-red-700"
            >
              <Play className="h-4 w-4 fill-white" />
            </Button>
          </div>
        </div>
        <div className="p-3">
          <div className="flex items-start justify-between mb-2">
            <h3 className="font-medium text-sm line-clamp-2 flex-1">{video.title}</h3>
            {showActions && (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="h-8 w-8 ml-2">
                    <MoreVertical className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem>
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Open in YouTube
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <List className="h-4 w-4 mr-2" />
                    Add to Playlist
                  </DropdownMenuItem>
                  <DropdownMenuItem className="text-destructive">
                    <Trash2 className="h-4 w-4 mr-2" />
                    Remove
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </div>
          <p className="text-sm text-muted-foreground mb-2">{video.channel}</p>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            {video.views && <span>{video.views}</span>}
            {video.views && <span>•</span>}
            <span>{video.addedDate}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}