import { useState } from "react";
import { BottomNav } from "@/components/BottomNav";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Search, Sparkles, Send } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

export default function Messages() {
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedConversation, setSelectedConversation] = useState<string | null>(null);
  const [messageText, setMessageText] = useState("");
  
  const conversations = [
    {
      id: "1",
      user: {
        name: "GamerPro",
        avatar: "https://i.pravatar.cc/150?img=1",
      },
      lastMessage: "شكراً على الدعم! 💖",
      time: "منذ 5 دقائق",
      unread: 2,
      online: true,
    },
    {
      id: "2",
      user: {
        name: "TheVoice",
        avatar: "https://i.pravatar.cc/150?img=2",
      },
      lastMessage: "هل تريد الانضمام للبث؟",
      time: "منذ ساعة",
      unread: 0,
      online: true,
    },
    {
      id: "3",
      user: {
        name: "ChefAhmad",
        avatar: "https://i.pravatar.cc/150?img=3",
      },
      lastMessage: "الوصفة كانت رائعة!",
      time: "منذ 3 ساعات",
      unread: 0,
      online: false,
    },
    {
      id: "4",
      user: {
        name: "DanceStar",
        avatar: "https://i.pravatar.cc/150?img=4",
      },
      lastMessage: "متى البث القادم؟",
      time: "منذ يوم",
      unread: 1,
      online: false,
    },
  ];

  const filteredConversations = conversations.filter(conv =>
    conv.user.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleOpenConversation = (id: string) => {
    setSelectedConversation(id);
    setMessageText("");
  };

  const handleSendMessage = () => {
    if (!messageText.trim()) return;
    
    toast({
      title: "تم إرسال الرسالة",
      description: "سيتم تفعيل المحادثات قريباً",
    });
    setMessageText("");
    setSelectedConversation(null);
  };

  const selectedConv = conversations.find(c => c.id === selectedConversation);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-gray-900 to-black flex items-center justify-center p-4">
      <div className="max-w-sm w-full h-screen relative overflow-hidden shadow-2xl">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-pink-500/10 to-cyan-500/10 animate-pulse" />
        
        <div className="relative h-full flex flex-col glass-dark rounded-2xl overflow-hidden border border-purple-500/20">
          {/* Header */}
          <header className="p-4 border-b border-purple-500/20 glass-dark backdrop-blur-xl">
            <h1 className="text-2xl font-bold mb-4 text-center bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent flex items-center justify-center gap-2">
              <Sparkles className="h-6 w-6 text-purple-400" />
              الرسائل
              <Sparkles className="h-6 w-6 text-pink-400" />
            </h1>
            {/* Search */}
            <div className="relative">
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="ابحث عن محادثة..."
                className="pr-10 glass border-purple-500/20 focus:border-purple-500/40"
                data-testid="input-search-messages"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </header>

          {/* Conversations List */}
          <div className="flex-grow overflow-y-auto">
            {filteredConversations.length > 0 ? (
              filteredConversations.map((conversation, index) => (
                <button
                  key={conversation.id}
                  data-testid={`conversation-${conversation.id}`}
                  onClick={() => handleOpenConversation(conversation.id)}
                  className="w-full p-4 flex items-center gap-3 hover-elevate active-elevate-2 border-b border-purple-500/10 transition-all duration-300 hover:bg-purple-500/5 animate-in fade-in slide-in-from-right-4"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  {/* Avatar with online indicator */}
                  <div className="relative">
                    <Avatar className="ring-2 ring-purple-500/30">
                      <AvatarImage src={conversation.user.avatar} alt={conversation.user.name} />
                      <AvatarFallback className="gradient-purple text-white">{conversation.user.name[0]}</AvatarFallback>
                    </Avatar>
                    {conversation.online && (
                      <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-gray-800 rounded-full pulse-glow" />
                    )}
                  </div>

                  {/* Message Info */}
                  <div className="flex-grow text-right">
                    <div className="flex justify-between items-center mb-1">
                      <p className="font-bold">{conversation.user.name}</p>
                      {conversation.unread > 0 && (
                        <Badge variant="destructive" className="rounded-full h-5 min-w-5 flex items-center justify-center text-xs gradient-pink pulse-glow">
                          {conversation.unread}
                        </Badge>
                      )}
                    </div>
                    <div className="flex justify-between items-center">
                      <p className="text-sm text-muted-foreground truncate max-w-[200px]">
                        {conversation.lastMessage}
                      </p>
                      <p className="text-xs text-muted-foreground whitespace-nowrap mr-2">
                        {conversation.time}
                      </p>
                    </div>
                  </div>
                </button>
              ))
            ) : (
              <div className="flex flex-col items-center justify-center h-64 text-center p-8">
                <div className="glass rounded-2xl p-8">
                  <Search className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
                  <p className="text-foreground mb-2">لا توجد نتائج</p>
                  <p className="text-sm text-muted-foreground">جرب البحث بكلمات أخرى</p>
                </div>
              </div>
            )}
          </div>

          <BottomNav />
        </div>
      </div>

      {/* Chat Dialog */}
      <Dialog open={!!selectedConversation} onOpenChange={() => setSelectedConversation(null)}>
        <DialogContent className="glass-dark border-purple-500/20 max-w-sm">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Avatar className="h-10 w-10 ring-2 ring-purple-500/30">
                <AvatarImage src={selectedConv?.user.avatar} alt={selectedConv?.user.name} />
                <AvatarFallback className="gradient-purple text-white">{selectedConv?.user.name[0]}</AvatarFallback>
              </Avatar>
              <div className="text-right">
                <p className="font-bold">{selectedConv?.user.name}</p>
                <p className="text-xs text-muted-foreground">{selectedConv?.online ? "متصل الآن" : "غير متصل"}</p>
              </div>
            </DialogTitle>
          </DialogHeader>
          
          <div className="py-4 space-y-2">
            <div className="glass rounded-lg p-3 ml-12">
              <p className="text-sm">{selectedConv?.lastMessage}</p>
            </div>
          </div>

          <DialogFooter className="gap-2">
            <div className="flex w-full gap-2">
              <Input
                placeholder="اكتب رسالة..."
                value={messageText}
                onChange={(e) => setMessageText(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
                className="flex-1 glass border-purple-500/20"
              />
              <Button 
                size="icon" 
                className="gradient-purple"
                onClick={handleSendMessage}
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
