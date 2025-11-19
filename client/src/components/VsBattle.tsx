import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { StreamWithUser } from "@shared/schema";

interface VsBattleProps {
  stream: StreamWithUser;
}

export function VsBattle({ stream }: VsBattleProps) {
  if (!stream.isBattle || !stream.battleOpponent) {
    return null;
  }

  const score1 = stream.battleScore1 || 0;
  const score2 = stream.battleScore2 || 0;
  const total = score1 + score2 || 1;
  const score1Percent = (score1 / total) * 100;
  const score2Percent = (score2 / total) * 100;

  return (
    <div className="w-full h-full flex flex-col pt-16" data-testid="vs-battle-view">
      {/* Split screen with streamers */}
      <div className="flex-1 grid grid-cols-2 gap-1 relative">
        {/* Streamer 1 */}
        <div className="relative bg-gradient-to-br from-cyan-900/30 to-transparent">
          <img
            src={stream.user.avatar || "/placeholder-avatar.jpg"}
            alt={stream.user.displayName}
            className="w-full h-full object-cover"
          />
          <div className="absolute bottom-4 left-4 text-white">
            <Avatar className="w-12 h-12 border-2 border-cyan-400 mb-2">
              <AvatarImage src={stream.user.avatar} alt={stream.user.displayName} />
              <AvatarFallback>{stream.user.displayName[0]}</AvatarFallback>
            </Avatar>
            <p className="font-bold text-sm">{stream.user.displayName}</p>
            <p className="text-2xl font-black text-cyan-400">{score1.toLocaleString("ar-EG")}</p>
          </div>
        </div>

        {/* Streamer 2 */}
        <div className="relative bg-gradient-to-bl from-purple-900/30 to-transparent">
          <img
            src={stream.battleOpponent.avatar || "/placeholder-avatar.jpg"}
            alt={stream.battleOpponent.displayName}
            className="w-full h-full object-cover"
          />
          <div className="absolute bottom-4 right-4 text-white text-right">
            <Avatar className="w-12 h-12 border-2 border-purple-500 mb-2 mr-auto">
              <AvatarImage src={stream.battleOpponent.avatar} alt={stream.battleOpponent.displayName} />
              <AvatarFallback>{stream.battleOpponent.displayName[0]}</AvatarFallback>
            </Avatar>
            <p className="font-bold text-sm">{stream.battleOpponent.displayName}</p>
            <p className="text-2xl font-black text-purple-400">{score2.toLocaleString("ar-EG")}</p>
          </div>
        </div>

        {/* VS Badge */}
        <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-center z-10">
          <div className="bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full p-2 w-20 h-20 flex items-center justify-center shadow-lg transform -rotate-12 animate-pulse">
            <span className="text-white font-black text-3xl italic" data-testid="vs-badge">VS</span>
          </div>
        </div>
      </div>

      {/* Score Bar */}
      <div className="w-3/4 mx-auto my-2 h-6 bg-gray-700 rounded-full flex overflow-hidden border-2 border-gray-600">
        <div
          className="bg-cyan-400 transition-all duration-500"
          style={{ width: `${score1Percent}%` }}
          data-testid="score-bar-1"
        />
        <div
          className="bg-purple-500 transition-all duration-500"
          style={{ width: `${score2Percent}%` }}
          data-testid="score-bar-2"
        />
      </div>
    </div>
  );
}
