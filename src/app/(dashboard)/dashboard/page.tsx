import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, List, Play, TrendingUp } from "lucide-react";

const stats = [
  {
    title: "Watch Later",
    value: "47",
    description: "Videos to watch",
    icon: Clock,
    color: "bg-blue-500",
  },
  {
    title: "Playlists",
    value: "12",
    description: "Created playlists",
    icon: List,
    color: "bg-green-500",
  },
  {
    title: "Total Videos",
    value: "234",
    description: "Across all playlists",
    icon: Play,
    color: "bg-red-500",
  },
  {
    title: "This Week",
    value: "8",
    description: "Videos added",
    icon: TrendingUp,
    color: "bg-purple-500",
  },
];

const recentActivity = [
  {
    action: "Added to Watch Later",
    video: "How to Build a React App",
    time: "2 hours ago",
  },
  {
    action: "Created playlist",
    video: "JavaScript Tutorials",
    time: "1 day ago",
  },
  {
    action: "Removed from playlist",
    video: "CSS Grid Tutorial",
    time: "2 days ago",
  },
  {
    action: "Added to Watch Later",
    video: "Next.js 14 Features",
    time: "3 days ago",
  },
];

export default async function DashboardPage() {
  return (
    <div className="flex-1 space-y-6 p-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome back! Here&apos;s an overview of your YouTube content.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {stat.title}
              </CardTitle>
              <div className={`rounded-md p-2 ${stat.color}`}>
                <stat.icon className="h-4 w-4 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-muted-foreground text-xs">
                {stat.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivity.map((activity, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="space-y-1">
                    <p className="text-sm font-medium">{activity.video}</p>
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="text-xs">
                        {activity.action}
                      </Badge>
                      <span className="text-muted-foreground text-xs">
                        {activity.time}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="hover:bg-muted/50 flex cursor-pointer items-center justify-between rounded-lg border p-3">
                <span className="text-sm font-medium">Search YouTube</span>
                <Badge>New</Badge>
              </div>
              <div className="hover:bg-muted/50 flex cursor-pointer items-center justify-between rounded-lg border p-3">
                <span className="text-sm font-medium">Create Playlist</span>
              </div>
              <div className="hover:bg-muted/50 flex cursor-pointer items-center justify-between rounded-lg border p-3">
                <span className="text-sm font-medium">Sync Watch Later</span>
              </div>
              <div className="hover:bg-muted/50 flex cursor-pointer items-center justify-between rounded-lg border p-3">
                <span className="text-sm font-medium">Export Data</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
