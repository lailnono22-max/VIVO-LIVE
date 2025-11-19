import { useState } from "react";
import { BottomNav } from "@/components/BottomNav";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Sparkles, Gift, Trophy, Users } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";

export default function Banners() {
  const { toast } = useToast();
  const [selectedBanner, setSelectedBanner] = useState<string | null>(null);
  
  const banners = [
    {
      id: "1",
      title: "عرض خاص - 50% خصم على الكوينز",
      description: "اشحن الآن واحصل على 50% كوينز إضافية! العرض محدود لمدة 24 ساعة فقط",
      image: "https://picsum.photos/seed/banner1/400/200",
      tag: "عرض محدود",
      tagColor: "destructive" as const,
      icon: Gift,
      action: "اشحن الآن",
    },
    {
      id: "2",
      title: "مسابقة الأسبوع - جوائز قيمة",
      description: "شارك في البثوث واربح جوائز تصل إلى 100,000 كوين! سجل الآن واحصل على فرصتك",
      image: "https://picsum.photos/seed/banner2/400/200",
      tag: "جديد",
      tagColor: "default" as const,
      icon: Trophy,
      action: "شارك الآن",
    },
    {
      id: "3",
      title: "انضم لأفضل الوكالات",
      description: "سجل في وكالتنا واحصل على دعم مستمر ومكافآت شهرية + نسبة أرباح عالية",
      image: "https://picsum.photos/seed/banner3/400/200",
      tag: "مميز",
      tagColor: "secondary" as const,
      icon: Users,
      action: "انضم الآن",
    },
  ];

  const handleAction = (bannerId: string, action: string) => {
    setSelectedBanner(bannerId);
  };

  const confirmAction = () => {
    const banner = banners.find(b => b.id === selectedBanner);
    toast({
      title: "تم بنجاح!",
      description: `سيتم تفعيل "${banner?.title}" قريباً`,
    });
    setSelectedBanner(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-gray-900 to-black flex items-center justify-center p-4">
      <div className="max-w-sm w-full h-screen relative overflow-hidden shadow-2xl">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-pink-500/10 to-cyan-500/10 animate-pulse" />
        
        <div className="relative h-full flex flex-col glass-dark rounded-2xl overflow-hidden border border-purple-500/20">
          {/* Header */}
          <header className="p-4 border-b border-purple-500/20 glass-dark backdrop-blur-xl">
            <h1 className="text-2xl font-bold text-center bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent flex items-center justify-center gap-2">
              <Sparkles className="h-6 w-6 text-purple-400 animate-pulse" />
              البنرات والعروض
              <Sparkles className="h-6 w-6 text-pink-400 animate-pulse" />
            </h1>
          </header>

          {/* Banners List */}
          <div className="flex-grow overflow-y-auto p-4 space-y-4">
            {banners.map((banner, index) => {
              const Icon = banner.icon;
              return (
                <div
                  key={banner.id}
                  className="animate-in fade-in slide-in-from-right-4"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <Card className="overflow-hidden glass-dark border-purple-500/20 hover:border-purple-500/40 transition-all duration-300 hover:shadow-xl hover:shadow-purple-500/20 group" data-testid={`banner-${banner.id}`}>
                    {/* Banner Image */}
                    <div className="relative overflow-hidden">
                      <img
                        src={banner.image}
                        alt={banner.title}
                        className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                      <Badge
                        variant={banner.tagColor}
                        className="absolute top-2 right-2 shadow-lg pulse-glow"
                      >
                        {banner.tag}
                      </Badge>
                      <div className="absolute bottom-2 right-2">
                        <div className="glass rounded-full p-2 glow-purple">
                          <Icon className="h-6 w-6 text-purple-400" />
                        </div>
                      </div>
                      {/* Shimmer effect */}
                      <div className="absolute inset-0 shimmer opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    </div>

                    {/* Banner Content */}
                    <div className="p-4">
                      <h3 className="font-bold text-lg mb-2 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                        {banner.title}
                      </h3>
                      <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                        {banner.description}
                      </p>
                      <Button 
                        className="w-full gradient-purple hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300" 
                        onClick={() => handleAction(banner.id, banner.action)}
                        data-testid={`button-banner-${banner.id}`}
                      >
                        <Icon className="ml-2 h-4 w-4" />
                        {banner.action}
                      </Button>
                    </div>
                  </Card>
                </div>
              );
            })}
          </div>

          <BottomNav />
        </div>
      </div>

      {/* Confirmation Dialog */}
      <Dialog open={!!selectedBanner} onOpenChange={() => setSelectedBanner(null)}>
        <DialogContent className="glass-dark border-purple-500/20">
          <DialogHeader>
            <DialogTitle>تأكيد العملية</DialogTitle>
            <DialogDescription>
              هل أنت متأكد من متابعة هذا الإجراء؟
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-2">
            <Button variant="ghost" onClick={() => setSelectedBanner(null)}>
              إلغاء
            </Button>
            <Button className="gradient-purple" onClick={confirmAction}>
              تأكيد
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
