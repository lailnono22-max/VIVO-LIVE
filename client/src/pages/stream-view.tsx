import { useState, useEffect, useRef } from "react";
import { useParams, useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ChatMessage } from "@/components/ChatMessage";
import { GiftItem } from "@/components/GiftItem";
import { VsBattle } from "@/components/VsBattle";
import { X, Send, Gift as GiftIcon, Heart, Share2, Eye, Sparkles } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { useToast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";
import type { StreamWithUser, ChatMessageWithUser, Gift } from "@shared/schema";

export default function StreamView() {
  const { toast } = useToast();
  const { id } = useParams();
  const [, setLocation] = useLocation();
  const [message, setMessage] = useState("");
  const [showGifts, setShowGifts] = useState(false);
  const [selectedGift, setSelectedGift] = useState<Gift | null>(null);
  const [isFollowing, setIsFollowing] = useState(false);
  const [liked, setLiked] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const { data: stream } = useQuery<StreamWithUser>({
    queryKey: ["/api/streams", id],
  });

  const { data: messages = [] } = useQuery<ChatMessageWithUser[]>({
    queryKey: ["/api/streams", id, "messages"],
  });

  const { data: gifts = [] } = useQuery<Gift[]>({
    queryKey: ["/api/gifts"],
  });

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSendMessage = () => {
    if (!message.trim()) return;
    toast({
      title: "تم إرسال الرسالة",
      description: message,
    });
    setMessage("");
  };

  const handleSendGift = () => {
    if (!selectedGift) return;
    toast({
      title: "تم إرسال الهدية 🎁",
      description: `أرسلت ${selectedGift.name} بنجاح!`,
    });
    setShowGifts(false);
    setSelectedGift(null);
  };

  const handleFollow = () => {
    setIsFollowing(!isFollowing);
    toast({
      title: isFollowing ? "تم إلغاء المتابعة" : "تمت المتابعة",
      description: isFollowing ? "لم تعد تتابع هذا المستخدم" : "أصبحت الآن تتابع هذا المستخدم",
    });
  };

  const handleLike = () => {
    setLiked(!liked);
    toast({
      title: liked ? "تم إلغاء الإعجاب" : "أعجبك هذا البث",
    });
  };

  const handleShare = () => {
    toast({
      title: "مشاركة البث",
      description: "تم نسخ رابط البث!",
    });
  };

  if (!stream) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-purple-900 via-gray-900 to-black">
        <div className="glass rounded-2xl p-8">
          <Sparkles className="h-12 w-12 mx-auto mb-4 text-primary animate-pulse" />
          <p className="text-white">جاري التحميل...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-gray-900 to-black flex items-center justify-center">
      <div className="max-w-sm w-full h-screen relative flex flex-col overflow-hidden shadow-2xl">
        {/* Video/Battle View */}
        <div className="absolute inset-0 bg-black">
          {stream.isBattle ? (
            <VsBattle stream={stream} />
          ) : (
            <div className="w-full h-full flex items-center justify-center relative">
              <img
                src={stream.thumbnailUrl || "/placeholder-stream.jpg"}
                alt={stream.title}
                className="w-full h-full object-cover"
              />
              {/* Dark overlay for better text visibility */}
              <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/80" />
            </div>
          )}
        </div>

        {/* Overlay UI */}
        <div className="absolute inset-0 flex flex-col pointer-events-none">
          {/* Header with glassmorphism */}
          <div className="p-3 flex justify-between items-start text-white glass-dark border-b border-purple-500/20 pointer-events-auto backdrop-blur-xl">
            <div className="flex items-center glass rounded-full p-2 gap-2 glow-purple">
              <Avatar className="w-10 h-10 border-2 border-purple-500/50 ring-2 ring-purple-500/20">
                <AvatarImage src={stream.user.avatar} alt={stream.user.username} />
                <AvatarFallback className="gradient-purple text-white">{stream.user.username[0]}</AvatarFallback>
              </Avatar>
              <div className="mr-2">
                <p className="font-bold text-sm" data-testid="streamer-name">{stream.user.username}</p>
                <p className="text-xs text-gray-300 flex items-center gap-1">
                  {stream.user.agencyName && (
                    <Badge className="text-xs px-2 py-0 h-auto gradient-cyan">
                      {stream.user.agencyName}
                    </Badge>
                  )}
                </p>
              </div>
              <Button 
                size="sm" 
                className={`h-auto py-1 px-3 text-sm transition-all duration-300 ${
                  isFollowing ? "bg-gray-700" : "gradient-purple"
                }`}
                onClick={handleFollow}
                data-testid="button-follow"
              >
                {isFollowing ? "متابَع ✓" : "متابعة"}
              </Button>
            </div>
            
            <div className="flex items-center gap-2">
              {/* Viewer Count */}
              <div className="glass rounded-full px-3 py-1 flex items-center gap-1 glow-cyan">
                <Eye className="h-4 w-4 text-cyan-400" />
                <span className="text-sm font-bold" data-testid="viewer-count">
                  {stream.viewerCount.toLocaleString("ar-EG")}
                </span>
              </div>
              
              {/* Close Button */}
              <Button
                size="icon"
                variant="ghost"
                className="glass rounded-full hover:bg-red-500/20 transition-all duration-300"
                onClick={() => setLocation("/")}
                data-testid="button-close"
              >
                <X className="h-5 w-5" />
              </Button>
            </div>
          </div>

          {/* Side Actions */}
          <div className="absolute left-3 top-1/2 -translate-y-1/2 flex flex-col gap-4 pointer-events-auto">
            <button
              onClick={handleLike}
              className="glass rounded-full p-3 hover-elevate transition-all duration-300 group"
              data-testid="button-like"
            >
              <Heart className={`h-6 w-6 transition-all duration-300 ${liked ? 'text-red-500 fill-current scale-110' : 'text-white'}`} />
            </button>
            <button
              onClick={handleShare}
              className="glass rounded-full p-3 hover-elevate transition-all duration-300"
              data-testid="button-share"
            >
              <Share2 className="h-6 w-6 text-white" />
            </button>
          </div>

          {/* Stream Title & Tags */}
          <div className="absolute top-20 left-3 right-3 pointer-events-none">
            <div className="glass rounded-lg p-3 max-w-xs">
              <p className="text-white font-bold text-sm mb-2">{stream.title}</p>
              {stream.tags && stream.tags.length > 0 && (
                <div className="flex gap-1 flex-wrap">
                  {stream.tags.map((tag, index) => (
                    <Badge key={index} variant="secondary" className="text-xs glass-dark">
                      #{tag}
                    </Badge>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Chat & Bottom Controls */}
          <div className="flex-grow flex flex-col justify-end p-3 gap-2 pointer-events-auto">
            {/* Chat Messages */}
            <ScrollArea className="h-48 pr-2" data-testid="chat-area">
              <div className="space-y-2">
                {messages.map((msg) => (
                  <ChatMessage key={msg.id} message={msg} />
                ))}
                <div ref={chatEndRef} />
              </div>
            </ScrollArea>

            {/* Input Bar with glassmorphism */}
            <div className="flex items-center gap-2 glass-dark rounded-full p-2 backdrop-blur-xl">
              <Input
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
                placeholder="اكتب رسالة..."
                className="flex-grow bg-transparent border-0 text-white placeholder:text-gray-400 focus-visible:ring-0"
                data-testid="input-chat"
              />
              <Button
                size="icon"
                variant="ghost"
                className="glass flex-shrink-0 hover:glow-purple transition-all duration-300 rounded-full"
                onClick={() => setShowGifts(true)}
                data-testid="button-gifts"
              >
                <GiftIcon className="h-5 w-5 text-yellow-400" />
              </Button>
              <Button
                size="icon"
                className="gradient-purple flex-shrink-0 rounded-full shadow-lg hover:shadow-purple-500/50 transition-all duration-300"
                onClick={handleSendMessage}
                data-testid="button-send"
              >
                <Send className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>

        {/* Gifts Sheet with improved design */}
        <Sheet open={showGifts} onOpenChange={setShowGifts}>
          <SheetContent side="bottom" className="glass-dark border-purple-500/20 rounded-t-3xl backdrop-blur-xl">
            <SheetHeader>
              <SheetTitle className="text-right flex items-center justify-center gap-2">
                <Sparkles className="h-5 w-5 text-purple-400" />
                إرسال هدية
                <Sparkles className="h-5 w-5 text-pink-400" />
              </SheetTitle>
            </SheetHeader>
            <div className="grid grid-cols-4 gap-4 my-4" data-testid="gifts-grid">
              {gifts.map((gift) => (
                <GiftItem
                  key={gift.id}
                  gift={gift}
                  isSelected={selectedGift?.id === gift.id}
                  onSelect={setSelectedGift}
                />
              ))}
            </div>
            <div className="flex justify-between items-center pt-3 border-t border-purple-500/20">
              <div className="glass rounded-full px-4 py-2 text-yellow-400 font-bold glow-purple">
                🪙 1,500
              </div>
              <Button
                onClick={handleSendGift}
                disabled={!selectedGift}
                className="gradient-purple px-6"
                data-testid="button-send-gift"
              >
                إرسال {selectedGift && `(${selectedGift.price} 🪙)`}
              </Button>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </div>
  );
}
