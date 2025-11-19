import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ProfileStats } from "@/components/ProfileStats";
import { BottomNav } from "@/components/BottomNav";
import { Wallet, Shield, FileText, Users, Settings, LogOut, Edit, Trophy, Star, Crown, Zap, TrendingUp, Award } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import type { User } from "@shared/schema";

export default function Profile() {
  const { toast } = useToast();
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [showWalletDialog, setShowWalletDialog] = useState(false);
  const [editForm, setEditForm] = useState({
    displayName: "",
    bio: "",
  });
  const [followerCount, setFollowerCount] = useState(0);
  const [followingCount, setFollowingCount] = useState(0);
  const [coinsCount, setCoinsCount] = useState(0);

  const { data: user } = useQuery<User>({
    queryKey: ["/api/user/me"],
  });

  useEffect(() => {
    if (user) {
      // Animated counter effect
      const animateCounter = (target: number, setter: (n: number) => void) => {
        let current = 0;
        const increment = target / 30;
        const timer = setInterval(() => {
          current += increment;
          if (current >= target) {
            setter(target);
            clearInterval(timer);
          } else {
            setter(Math.floor(current));
          }
        }, 30);
      };

      animateCounter(user.followersCount, setFollowerCount);
      animateCounter(user.followingCount, setFollowingCount);
      animateCounter(user.coins || 0, setCoinsCount);
    }
  }, [user]);

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-purple-900 via-gray-900 to-black">
        <div className="glass-card rounded-2xl p-8">
          <div className="animate-pulse flex flex-col items-center">
            <Crown className="h-12 w-12 mb-4 text-primary" />
            <p className="text-white">جاري التحميل...</p>
          </div>
        </div>
      </div>
    );
  }

  const achievements = [
    { id: 1, icon: Trophy, label: "نجم متألق", color: "text-yellow-400", unlocked: true },
    { id: 2, icon: Crown, label: "ملك البث", color: "text-purple-400", unlocked: true },
    { id: 3, icon: Star, label: "نجم الأسبوع", color: "text-cyan-400", unlocked: true },
    { id: 4, icon: Zap, label: "طاقة نارية", color: "text-orange-400", unlocked: false },
    { id: 5, icon: Award, label: "بطل المعارك", color: "text-pink-400", unlocked: false },
    { id: 6, icon: TrendingUp, label: "نجم صاعد", color: "text-green-400", unlocked: true },
  ];

  const handleEditProfile = () => {
    setEditForm({
      displayName: user.displayName,
      bio: user.bio || "",
    });
    setShowEditDialog(true);
  };

  const handleSaveProfile = () => {
    toast({
      title: "تم الحفظ بنجاح",
      description: "تم تحديث الملف الشخصي",
    });
    setShowEditDialog(false);
  };

  const handleWallet = () => {
    setShowWalletDialog(true);
  };

  const handleAction = (action: string) => {
    toast({
      title: action,
      description: "سيتم تفعيل هذه الميزة قريباً",
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-gray-900 to-black flex items-center justify-center p-4">
      <div className="max-w-sm w-full h-screen relative overflow-hidden shadow-2xl">
        {/* Animated background */}
        <div className="absolute inset-0 gradient-animated opacity-30" />
        
        <div className="relative h-full flex flex-col glass-dark rounded-2xl overflow-hidden border border-purple-500/20">
          <div className="flex-grow overflow-y-auto">
            {/* Hero Cover Banner */}
            <div className="relative h-32 overflow-hidden">
              <div className="absolute inset-0 gradient-animated" />
              <div className="absolute inset-0 bg-black/20" />
              
              {/* Edit button */}
              <Button
                size="icon"
                variant="ghost"
                className="absolute top-2 left-2 glass rounded-full z-10"
                onClick={handleEditProfile}
                data-testid="button-edit-cover"
              >
                <Edit className="h-4 w-4" />
              </Button>
            </div>

            {/* Profile Avatar & Info */}
            <div className="relative px-4 -mt-16">
              <div className="flex flex-col items-center">
                {/* Avatar with rank badge */}
                <div className="relative">
                  <Avatar className="w-32 h-32 border-4 border-background shadow-2xl ring-4 ring-purple-500/30">
                    <AvatarImage src={user.avatar} alt={user.displayName} />
                    <AvatarFallback className="text-4xl gradient-purple text-white">{user.displayName[0]}</AvatarFallback>
                  </Avatar>
                  {/* Rank Badge */}
                  <div className="absolute -bottom-2 left-1/2 -translate-x-1/2">
                    <Badge className="gradient-gold badge-shine px-3 py-1 font-bold shadow-lg" data-testid="badge-rank">
                      <Crown className="h-3 w-3 ml-1" />
                      VIP
                    </Badge>
                  </div>
                </div>

                {/* Name & Username */}
                <div className="text-center mt-4">
                  <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent" data-testid="profile-display-name">
                    {user.displayName}
                  </h2>
                  <p className="text-muted-foreground" data-testid="profile-username">@{user.username}</p>
                  
                  {user.bio && (
                    <p className="text-sm text-muted-foreground mt-2 max-w-xs mx-auto leading-relaxed">{user.bio}</p>
                  )}
                  
                  {user.agencyName && (
                    <div className="mt-3 inline-flex items-center glass-card rounded-full px-4 py-2 glow-cyan">
                      <Users className="h-4 w-4 text-cyan-400 ml-2" />
                      <span className="text-cyan-300 font-bold text-sm">{user.agencyName}</span>
                    </div>
                  )}
                </div>

                {/* Stats Row with animated counters */}
                <div className="grid grid-cols-3 gap-4 w-full mt-6 mb-6">
                  <button 
                    className="glass-card rounded-xl p-3 hover-elevate transition-all duration-300 parallax"
                    onClick={() => handleAction("المتابعون")}
                    data-testid="button-followers"
                  >
                    <span className="font-bold text-2xl block bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent animate-count">
                      {followerCount.toLocaleString("ar-EG")}
                    </span>
                    <span className="text-muted-foreground text-xs">متابع</span>
                  </button>
                  
                  <button 
                    className="glass-card rounded-xl p-3 hover-elevate transition-all duration-300 parallax"
                    onClick={() => handleAction("المتابَعون")}
                    data-testid="button-following"
                  >
                    <span className="font-bold text-2xl block bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent animate-count">
                      {followingCount.toLocaleString("ar-EG")}
                    </span>
                    <span className="text-muted-foreground text-xs">أتابعه</span>
                  </button>
                  
                  <button 
                    className="glass-card rounded-xl p-3 hover-elevate transition-all duration-300 parallax glow-purple"
                    onClick={handleWallet}
                    data-testid="button-coins-stat"
                  >
                    <span className="font-bold text-2xl block text-yellow-400 animate-count">
                      {coinsCount.toLocaleString("ar-EG")}
                    </span>
                    <span className="text-muted-foreground text-xs">كوين</span>
                  </button>
                </div>

                {/* Achievements Section */}
                <div className="w-full mb-6">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-bold text-lg flex items-center gap-2">
                      <Trophy className="h-5 w-5 text-yellow-400" />
                      الإنجازات
                    </h3>
                    <Badge variant="secondary" className="text-xs">
                      {achievements.filter(a => a.unlocked).length}/{achievements.length}
                    </Badge>
                  </div>
                  
                  <div className="grid grid-cols-3 gap-3">
                    {achievements.map((achievement) => {
                      const Icon = achievement.icon;
                      return (
                        <div
                          key={achievement.id}
                          className={`glass-card rounded-lg p-3 flex flex-col items-center gap-2 transition-all duration-300 ${
                            achievement.unlocked ? 'hover-elevate parallax' : 'opacity-40'
                          }`}
                          data-testid={`achievement-${achievement.id}`}
                        >
                          <Icon className={`h-6 w-6 ${achievement.unlocked ? achievement.color : 'text-gray-600'}`} />
                          <span className="text-xs text-center leading-tight">{achievement.label}</span>
                          {achievement.unlocked && (
                            <div className="w-full h-1 gradient-gold rounded-full" />
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Stats Grid */}
                <div className="w-full mb-6">
                  <ProfileStats user={user} />
                </div>

                {/* Action Buttons - Grouped by importance */}
                <div className="w-full space-y-2">
                  {/* Primary Actions */}
                  <div className="space-y-2">
                    <Button
                      className="w-full gradient-purple shadow-lg hover:shadow-purple-500/50 transition-all duration-300 justify-start"
                      onClick={handleWallet}
                      data-testid="button-wallet"
                    >
                      <Wallet className="ml-3 h-5 w-5" />
                      <span className="flex-1 text-right">المحفظة</span>
                      <Badge className="gradient-gold badge-shine">
                        {coinsCount.toLocaleString("ar-EG")}
                      </Badge>
                    </Button>

                    <Button
                      className="w-full gradient-success shadow-lg hover:shadow-green-500/50 transition-all duration-300 justify-start"
                      onClick={() => handleAction("التحقق من الهوية")}
                      data-testid="button-kyc"
                    >
                      <Shield className="ml-3 h-5 w-5" />
                      التحقق من الهوية (KYC)
                    </Button>
                  </div>

                  {/* Secondary Actions */}
                  <div className="space-y-2 pt-2">
                    <Button
                      variant="ghost"
                      className="w-full justify-start glass-card hover:shadow-lg transition-all duration-300"
                      onClick={handleEditProfile}
                      data-testid="button-edit-profile"
                    >
                      <Edit className="ml-3 h-5 w-5 text-purple-400" />
                      تعديل الملف الشخصي
                    </Button>
                    
                    <Button
                      variant="ghost"
                      className="w-full justify-start glass-card hover:shadow-lg transition-all duration-300"
                      onClick={() => handleAction("الانضمام إلى وكالة")}
                      data-testid="button-agency"
                    >
                      <Users className="ml-3 h-5 w-5 text-cyan-400" />
                      الانضمام إلى وكالة
                    </Button>
                    
                    <Button
                      variant="ghost"
                      className="w-full justify-start glass-card hover:shadow-lg transition-all duration-300"
                      onClick={() => handleAction("سياسة الوكالة")}
                      data-testid="button-policy"
                    >
                      <FileText className="ml-3 h-5 w-5 text-cyan-400" />
                      Agency Policy
                    </Button>
                    
                    <Button
                      variant="ghost"
                      className="w-full justify-start glass-card hover:shadow-lg transition-all duration-300"
                      onClick={() => handleAction("الإعدادات")}
                      data-testid="button-settings"
                    >
                      <Settings className="ml-3 h-5 w-5 text-gray-400" />
                      الإعدادات
                    </Button>
                  </div>

                  {/* Danger Zone */}
                  <div className="pt-2">
                    <Button
                      variant="ghost"
                      className="w-full justify-start glass-card hover:shadow-lg hover:shadow-red-500/20 transition-all duration-300"
                      onClick={() => handleAction("تسجيل الخروج")}
                      data-testid="button-logout"
                    >
                      <LogOut className="ml-3 h-5 w-5 text-red-400" />
                      تسجيل الخروج
                    </Button>
                  </div>
                </div>

                {/* Bottom spacing */}
                <div className="h-20" />
              </div>
            </div>
          </div>

          <BottomNav />
        </div>
      </div>

      {/* Edit Profile Dialog */}
      <Dialog open={showEditDialog} onOpenChange={setShowEditDialog}>
        <DialogContent className="glass-dark border-purple-500/20">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Edit className="h-5 w-5 text-purple-400" />
              تعديل الملف الشخصي
            </DialogTitle>
            <DialogDescription>قم بتحديث معلوماتك الشخصية</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <Label htmlFor="displayName">الاسم</Label>
              <Input
                id="displayName"
                value={editForm.displayName}
                onChange={(e) => setEditForm({...editForm, displayName: e.target.value})}
                className="glass border-purple-500/20 mt-2"
                data-testid="input-edit-name"
              />
            </div>
            <div>
              <Label htmlFor="bio">النبذة التعريفية</Label>
              <Textarea
                id="bio"
                value={editForm.bio}
                onChange={(e) => setEditForm({...editForm, bio: e.target.value})}
                className="glass border-purple-500/20 resize-none mt-2"
                rows={3}
                data-testid="textarea-edit-bio"
              />
            </div>
          </div>
          <DialogFooter className="gap-2">
            <Button variant="ghost" onClick={() => setShowEditDialog(false)} data-testid="button-cancel-edit">
              إلغاء
            </Button>
            <Button className="gradient-purple" onClick={handleSaveProfile} data-testid="button-save-edit">
              حفظ التغييرات
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Wallet Dialog */}
      <Dialog open={showWalletDialog} onOpenChange={setShowWalletDialog}>
        <DialogContent className="glass-dark border-purple-500/20">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Wallet className="h-6 w-6 text-yellow-400" />
              المحفظة
            </DialogTitle>
            <DialogDescription>رصيدك الحالي من الكوينز</DialogDescription>
          </DialogHeader>
          <div className="py-6">
            <div className="glass-card rounded-2xl p-6 glow-purple text-center">
              <p className="text-6xl font-bold text-yellow-400 mb-2 animate-count">
                {coinsCount.toLocaleString("ar-EG")}
              </p>
              <p className="text-muted-foreground">كوين</p>
              
              {/* Quick stats */}
              <div className="grid grid-cols-2 gap-3 mt-6">
                <div className="glass rounded-lg p-3">
                  <TrendingUp className="h-5 w-5 text-green-400 mx-auto mb-1" />
                  <p className="text-xs text-muted-foreground">اليوم</p>
                  <p className="font-bold text-green-400">+250</p>
                </div>
                <div className="glass rounded-lg p-3">
                  <Star className="h-5 w-5 text-purple-400 mx-auto mb-1" />
                  <p className="text-xs text-muted-foreground">هذا الأسبوع</p>
                  <p className="font-bold text-purple-400">+1,580</p>
                </div>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button className="w-full gradient-gold text-black font-bold" onClick={() => setShowWalletDialog(false)} data-testid="button-recharge">
              شحن الرصيد
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
