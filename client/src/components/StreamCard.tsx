import { Link } from "wouter";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Users, Eye } from "lucide-react";
import type { StreamWithUser } from "@shared/schema";

interface StreamCardProps {
  stream: StreamWithUser;
}

export function StreamCard({ stream }: StreamCardProps) {
  return (
    <Link href={`/stream/${stream.id}`}>
      <div
        className="group relative aspect-[9/16] rounded-xl overflow-hidden cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-2xl"
        data-testid={`stream-card-${stream.id}`}
      >
        {/* Background Image with overlay */}
        <div className="absolute inset-0">
          <img
            src={stream.thumbnail || "/placeholder-stream.jpg"}
            alt={stream.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
        </div>

        {/* Glassmorphism overlay on hover */}
        <div className="absolute inset-0 glass opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Live Badge with animation */}
        <div className="absolute top-2 right-2 z-10">
          <Badge variant="destructive" className="gradient-pink font-bold shadow-lg pulse-glow">
            <span className="relative flex h-2 w-2 ml-1">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
            </span>
            مباشر
          </Badge>
        </div>

        {/* Battle Badge */}
        {stream.isBattle && (
          <div className="absolute top-2 left-2 z-10">
            <Badge className="gradient-orange font-bold shadow-lg">
              ⚔️ معركة
            </Badge>
          </div>
        )}

        {/* Viewer Count */}
        <div className="absolute top-12 right-2 z-10 glass rounded-full px-2 py-1 flex items-center gap-1 glow-cyan">
          <Eye className="h-3 w-3 text-cyan-400" />
          <span className="text-xs font-bold text-white">{stream.viewerCount}</span>
        </div>

        {/* Bottom Info */}
        <div className="absolute bottom-0 left-0 right-0 p-3 z-10 transform group-hover:translate-y-0 transition-transform duration-300">
          {/* User Info */}
          <div className="flex items-center gap-2 mb-2">
            <Avatar className="h-8 w-8 border-2 border-white/50 shadow-lg ring-2 ring-purple-500/30">
              <AvatarImage src={stream.user.avatar} alt={stream.user.username} />
              <AvatarFallback className="gradient-purple text-white">{stream.user.username[0]}</AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <p className="text-white font-bold text-sm truncate drop-shadow-lg">
                {stream.user.username}
              </p>
              {stream.user.agencyName && (
                <p className="text-white/90 text-xs truncate drop-shadow-lg flex items-center gap-1">
                  <Users className="h-3 w-3" />
                  {stream.user.agencyName}
                </p>
              )}
            </div>
          </div>

          {/* Stream Title */}
          <p className="text-white text-xs line-clamp-2 drop-shadow-lg font-medium mb-2">
            {stream.title}
          </p>

          {/* Tags */}
          {stream.tags && stream.tags.length > 0 && (
            <div className="flex gap-1 flex-wrap">
              {stream.tags.slice(0, 2).map((tag, index) => (
                <Badge
                  key={index}
                  variant="secondary"
                  className="text-xs glass text-white"
                >
                  #{tag}
                </Badge>
              ))}
            </div>
          )}
        </div>

        {/* Hover Effect Shine */}
        <div className="absolute inset-0 shimmer opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
        
        {/* Border glow on hover */}
        <div className="absolute inset-0 rounded-xl border-2 border-transparent group-hover:border-purple-500/50 transition-all duration-300" />
      </div>
    </Link>
  );
}
