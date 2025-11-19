import { Link, useLocation } from "wouter";
import { Home, MessageCircle, User, FileText, Megaphone } from "lucide-react";

export function BottomNav() {
  const [location] = useLocation();

  const navItems = [
    { path: "/", icon: Home, label: "الرئيسية", testId: "nav-home" },
    { path: "/posts", icon: FileText, label: "المنشورات", testId: "nav-posts" },
    { path: "/banners", icon: Megaphone, label: "البنرات", testId: "nav-banners" },
    { path: "/messages", icon: MessageCircle, label: "الرسائل", testId: "nav-messages" },
    { path: "/profile", icon: User, label: "حسابي", testId: "nav-profile" },
  ];

  return (
    <nav className="w-full glass-dark border-t border-purple-500/20 z-50 backdrop-blur-xl">
      <div className="grid grid-cols-5 h-16">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location === item.path;
          return (
            <Link
              key={item.path}
              href={item.path}
              data-testid={item.testId}
              className={`flex flex-col items-center justify-center gap-1 transition-all duration-300 relative ${
                isActive ? "scale-110" : "hover-elevate active-elevate-2"
              }`}
            >
              {/* Active indicator glow */}
              {isActive && (
                <div className="absolute inset-0 bg-gradient-to-t from-purple-500/20 to-transparent rounded-t-xl" />
              )}
              
              <div className={`relative ${isActive ? "glow-purple" : ""}`}>
                <Icon
                  className={`w-5 h-5 transition-all duration-300 ${
                    isActive ? "text-primary scale-110" : "text-gray-400"
                  }`}
                />
                {/* Active dot */}
                {isActive && (
                  <span className="absolute -top-1 -right-1 w-2 h-2 bg-primary rounded-full animate-pulse" />
                )}
              </div>
              
              <span
                className={`text-xs transition-all duration-300 ${
                  isActive ? "text-primary font-bold" : "text-gray-400"
                }`}
              >
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
