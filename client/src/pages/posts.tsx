import { useState } from "react";
import { BottomNav } from "@/components/BottomNav";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Heart, MessageCircle, Share2, Sparkles } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function Posts() {
  const { toast } = useToast();
  const [posts, setPosts] = useState([
    {
      id: "1",
      user: {
        name: "GamerPro",
        avatar: "https://i.pravatar.cc/150?img=1",
      },
      content: "بث مباشر اليوم الساعة 8 مساءً! 🎮🔥",
      image: "https://picsum.photos/seed/post1/400/300",
      likes: 234,
      comments: 45,
      time: "منذ ساعتين",
      isLiked: false,
    },
    {
      id: "2",
      user: {
        name: "TheVoice",
        avatar: "https://i.pravatar.cc/150?img=2",
      },
      content: "شكراً لكل من حضر البث أمس 💖",
      likes: 456,
      comments: 89,
      time: "منذ 5 ساعات",
      isLiked: false,
    },
    {
      id: "3",
      user: {
        name: "DanceStar",
        avatar: "https://i.pravatar.cc/150?img=3",
      },
      content: "تعلموا الرقصة الجديدة معايا في البث القادم! 💃✨",
      image: "https://picsum.photos/seed/post3/400/300",
      likes: 789,
      comments: 123,
      time: "منذ 8 ساعات",
      isLiked: false,
    },
  ]);

  const handleLike = (postId: string) => {
    setPosts(posts.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          isLiked: !post.isLiked,
          likes: post.isLiked ? post.likes - 1 : post.likes + 1
        };
      }
      return post;
    }));
  };

  const handleComment = (postId: string) => {
    toast({
      title: "التعليقات",
      description: "سيتم فتح التعليقات قريباً",
    });
  };

  const handleShare = (postId: string) => {
    toast({
      title: "مشاركة المنشور",
      description: "تم نسخ رابط المنشور!",
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-gray-900 to-black flex items-center justify-center p-4">
      <div className="max-w-sm w-full h-screen relative overflow-hidden shadow-2xl">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-pink-500/10 to-cyan-500/10 animate-pulse" />
        
        <div className="relative h-full flex flex-col glass-dark rounded-2xl overflow-hidden border border-purple-500/20">
          {/* Header */}
          <header className="p-4 border-b border-purple-500/20 glass-dark backdrop-blur-xl">
            <h1 className="text-2xl font-bold text-center bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent flex items-center justify-center gap-2">
              <Sparkles className="h-6 w-6 text-purple-400" />
              المنشورات
              <Sparkles className="h-6 w-6 text-pink-400" />
            </h1>
          </header>

          {/* Posts Feed */}
          <div className="flex-grow overflow-y-auto p-4 space-y-4">
            {posts.map((post, index) => (
              <div
                key={post.id}
                className="animate-in fade-in slide-in-from-bottom-4"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <Card className="p-4 glass-dark border-purple-500/20 hover:border-purple-500/40 transition-all duration-300 hover:shadow-xl hover:shadow-purple-500/20" data-testid={`post-${post.id}`}>
                  {/* Post Header */}
                  <div className="flex items-center gap-3 mb-3">
                    <Avatar className="ring-2 ring-purple-500/30">
                      <AvatarImage src={post.user.avatar} alt={post.user.name} />
                      <AvatarFallback className="gradient-purple text-white">{post.user.name[0]}</AvatarFallback>
                    </Avatar>
                    <div className="flex-grow">
                      <p className="font-bold">{post.user.name}</p>
                      <p className="text-xs text-muted-foreground">{post.time}</p>
                    </div>
                  </div>

                  {/* Post Content */}
                  <p className="mb-3">{post.content}</p>

                  {/* Post Image */}
                  {post.image && (
                    <div className="relative rounded-md overflow-hidden mb-3 group">
                      <img
                        src={post.image}
                        alt="Post"
                        className="w-full rounded-md group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 shimmer opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>
                  )}

                  {/* Post Actions */}
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className={`gap-2 ${post.isLiked ? 'text-red-500' : ''}`}
                      onClick={() => handleLike(post.id)}
                      data-testid={`button-like-${post.id}`}
                    >
                      <Heart className={`h-4 w-4 ${post.isLiked ? 'fill-current' : ''}`} />
                      <span>{post.likes}</span>
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className="gap-2"
                      onClick={() => handleComment(post.id)}
                      data-testid={`button-comment-${post.id}`}
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>{post.comments}</span>
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className="gap-2"
                      onClick={() => handleShare(post.id)}
                      data-testid={`button-share-${post.id}`}
                    >
                      <Share2 className="h-4 w-4" />
                    </Button>
                  </div>
                </Card>
              </div>
            ))}
          </div>

          <BottomNav />
        </div>
      </div>
    </div>
  );
}
