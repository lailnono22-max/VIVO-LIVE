import { Button } from "@/components/ui/button";
import type { Gift } from "@shared/schema";

interface GiftItemProps {
  gift: Gift;
  onSelect: (gift: Gift) => void;
  isSelected?: boolean;
}

export function GiftItem({ gift, onSelect, isSelected = false }: GiftItemProps) {
  return (
    <button
      onClick={() => onSelect(gift)}
      data-testid={`gift-item-${gift.id}`}
      className={`flex flex-col items-center gap-1 p-2 rounded-md hover-elevate active-elevate-2 ${
        isSelected ? "bg-primary/20 border-2 border-primary" : ""
      }`}
    >
      <div className="w-16 h-16 bg-gray-700 rounded-md flex items-center justify-center text-3xl">
        {gift.emoji}
      </div>
      <span className="text-sm truncate w-full text-center">{gift.name}</span>
      <span className="text-xs text-yellow-400 font-semibold">
        {gift.coinPrice} 🪙
      </span>
    </button>
  );
}
