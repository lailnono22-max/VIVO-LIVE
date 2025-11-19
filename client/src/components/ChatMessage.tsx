import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { ChatMessageWithUser } from "@shared/schema";

interface ChatMessageProps {
  message: ChatMessageWithUser;
}

const usernameColors = [
  "text-yellow-400",
  "text-cyan-400",
  "text-pink-400",
  "text-green-400",
  "text-orange-400",
  "text-purple-400",
];

export function ChatMessage({ message }: ChatMessageProps) {
  const colorIndex = message.username.length % usernameColors.length;
  const usernameColor = usernameColors[colorIndex];

  if (message.isGift) {
    return (
      <div className="text-yellow-300 font-semibold text-sm animate-in slide-in-from-bottom-2" data-testid={`chat-gift-${message.id}`}>
        {message.username} أرسل {message.giftName}
      </div>
    );
  }

  return (
    <div className="flex items-start gap-2 animate-in slide-in-from-bottom-2" data-testid={`chat-message-${message.id}`}>
      {message.userAvatar && (
        <Avatar className="w-6 h-6 flex-shrink-0">
          <AvatarImage src={message.userAvatar} alt={message.username} />
          <AvatarFallback className="text-xs">{message.username[0]}</AvatarFallback>
        </Avatar>
      )}
      <p className="text-sm">
        <span className={`font-bold ${usernameColor}`}>{message.username}:</span>{" "}
        <span className="text-white">{message.message}</span>
      </p>
    </div>
  );
}
