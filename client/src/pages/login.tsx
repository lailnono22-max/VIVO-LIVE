import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ParticlesBackground } from "@/components/ParticlesBackground";
import { Facebook, Chrome } from "lucide-react";
import { SiTiktok } from "react-icons/si";

export default function Login() {
  const [, setLocation] = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    // For now, just redirect to home
    setLocation("/");
  };

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4">
      <div className="max-w-sm w-full h-screen bg-gray-800 relative flex flex-col items-center justify-center p-6 text-center overflow-hidden shadow-2xl">
        <ParticlesBackground />
      
      <div className="relative z-10 w-full max-w-xs flex flex-col items-center">
        {/* Logo */}
        <img 
          src="/vivo-logo.png" 
          alt="VIVO LIVE" 
          className="w-32 h-32 mb-4"
          data-testid="logo"
        />
        <h1 className="text-4xl font-bold text-primary mb-8">VIVO LIVE</h1>

        {/* Login Form */}
        <Input
          type="text"
          placeholder="رقم الهاتف أو البريد الإلكتروني"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full bg-gray-800/70 border-gray-700 backdrop-blur-sm mb-4"
          data-testid="input-email"
        />
        <Input
          type="password"
          placeholder="كلمة المرور"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full bg-gray-800/70 border-gray-700 backdrop-blur-sm mb-4"
          data-testid="input-password"
        />
        
        <Button
          onClick={handleLogin}
          className="w-full mb-4"
          data-testid="button-login"
        >
          تسجيل الدخول
        </Button>

        <a href="#" className="text-sm text-primary hover:underline mb-4">
          نسيت كلمة المرور؟
        </a>

        <div className="my-4 text-muted-foreground">أو</div>

        {/* Social Login Buttons */}
        <div className="flex flex-col space-y-3 w-full">
          <Button
            variant="outline"
            className="w-full bg-red-600/20 border-red-600/50 hover:bg-red-600/30 backdrop-blur-sm"
            data-testid="button-google-login"
          >
            <Chrome className="ml-2 h-4 w-4" />
            متابعة باستخدام جوجل
          </Button>
          <Button
            variant="outline"
            className="w-full bg-blue-800/20 border-blue-800/50 hover:bg-blue-800/30 backdrop-blur-sm"
            data-testid="button-facebook-login"
          >
            <Facebook className="ml-2 h-4 w-4" />
            متابعة باستخدام فيسبوك
          </Button>
          <Button
            variant="outline"
            className="w-full bg-black/20 border-gray-700 hover:bg-gray-700/30 backdrop-blur-sm"
            data-testid="button-tiktok-login"
          >
            <SiTiktok className="ml-2 h-4 w-4" />
            متابعة باستخدام تيك توك
          </Button>
        </div>

        <p className="mt-6 text-sm text-muted-foreground">
          ليس لديك حساب؟{" "}
          <a href="#" className="text-primary hover:underline">
            إنشاء حساب
          </a>
        </p>
      </div>
      </div>
    </div>
  );
}
