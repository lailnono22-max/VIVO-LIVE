import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { StreamCard } from "@/components/StreamCard";
import { BottomNav } from "@/components/BottomNav";
import { Search, Bell, Sparkles } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import type { StreamWithUser } from "@shared/schema";

export default function Home() {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState<"suggested" | "nearby">("suggested");

  const { data: streams, isLoading } = useQuery<StreamWithUser[]>({
    queryKey: ["/api/streams", activeTab],
  });

  const handleSearch = () => {
    toast({
      title: "البحث",
      description: "سيتم فتح البحث قريباً",
    });
  };

  const handleNotifications = () => {
    toast({
      title: "الإشعارات",
      description: "لديك 3 إشعارات جديدة",
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-gray-900 to-black flex items-center justify-center p-4">
      <div className="max-w-sm w-full h-screen relative overflow-hidden shadow-2xl">
        {/* Animated background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-pink-500/10 to-cyan-500/10 animate-pulse" />
        
        <div className="relative h-full flex flex-col glass-dark rounded-2xl overflow-hidden border border-purple-500/20">
          {/* Header with glassmorphism */}
          <header className="relative z-20 p-4 flex justify-between items-center glass-dark border-b border-purple-500/20">
            <div className="flex items-center glass rounded-full p-1 gap-1 glow-purple">
              <Button
                size="sm"
                variant={activeTab === "suggested" ? "default" : "ghost"}
                className={`px-4 py-1.5 rounded-full text-sm h-auto min-h-0 transition-all duration-300 ${
                  activeTab === "suggested" ? "gradient-purple shadow-lg scale-105" : ""
                }`}
                onClick={() => setActiveTab("suggested")}
                data-testid="button-tab-suggested"
              >
                <Sparkles className="h-3 w-3 ml-1" />
                مقترح
              </Button>
              <Button
                size="sm"
                variant={activeTab === "nearby" ? "default" : "ghost"}
                className={`px-4 py-1.5 rounded-full text-sm h-auto min-h-0 transition-all duration-300 ${
                  activeTab === "nearby" ? "gradient-purple shadow-lg scale-105" : ""
                }`}
                onClick={() => setActiveTab("nearby")}
                data-testid="button-tab-nearby"
              >
                قريب منك
              </Button>
            </div>
            <div className="flex items-center gap-2">
              <Button
                size="icon"
                variant="ghost"
                className="glass rounded-full hover:glow-cyan transition-all duration-300"
                onClick={handleSearch}
                data-testid="button-search"
              >
                <Search className="h-5 w-5" />
              </Button>
              <Button
                size="icon"
                variant="ghost"
                className="glass rounded-full hover:glow-pink transition-all duration-300 relative"
                onClick={handleNotifications}
                data-testid="button-notifications"
              >
                <Bell className="h-5 w-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full animate-pulse" />
              </Button>
            </div>
          </header>

          {/* Stream Grid with animations */}
          <div className="flex-grow p-2 overflow-y-auto">
            {isLoading ? (
              <div className="grid grid-cols-2 gap-3">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <Skeleton key={i} className="aspect-[9/16] rounded-xl shimmer" />
                ))}
              </div>
            ) : streams && streams.length > 0 ? (
              <div className="grid grid-cols-2 gap-3" data-testid="streams-grid">
                {streams.map((stream, index) => (
                  <div
                    key={stream.id}
                    className="animate-in fade-in slide-in-from-bottom-4"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <StreamCard stream={stream} />
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-64 text-center">
                <div className="glass rounded-2xl p-8">
                  <Sparkles className="h-16 w-16 mx-auto mb-4 text-primary animate-pulse" />
                  <p className="text-foreground mb-2 font-bold">لا توجد بثوث مباشرة حالياً</p>
                  <p className="text-sm text-muted-foreground">تحقق مرة أخرى قريباً!</p>
                </div>
              </div>
            )}
          </div>

          <BottomNav />
        </div>
      </div>
    </div>
  );
}
