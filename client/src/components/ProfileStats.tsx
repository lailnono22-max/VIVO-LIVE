import type { User } from "@shared/schema";

interface ProfileStatsProps {
  user: User;
}

export function ProfileStats({ user }: ProfileStatsProps) {
  return (
    <div className="bg-gray-800 rounded-md p-3 flex justify-around text-center my-4">
      <div>
        <p className="font-bold text-primary text-xl" data-testid="diamonds-count">
          💎 {user.diamonds.toLocaleString("ar-EG")}
        </p>
        <p className="text-sm text-gray-400">Diamonds</p>
      </div>
      <div className="w-px bg-gray-700" />
      <div>
        <p className="font-bold text-yellow-400 text-xl" data-testid="coins-count">
          🪙 {user.coins.toLocaleString("ar-EG")}
        </p>
        <p className="text-sm text-gray-400">Coins</p>
      </div>
    </div>
  );
}
