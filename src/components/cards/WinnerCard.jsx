import { Card, CardContent } from "@/components/ui/card";
import { Trophy } from "lucide-react";

const positionColors = {
  1: "text-yellow-500",
  2: "text-gray-400",
  3: "text-amber-600",
};

const positionLabels = { 1: "1st", 2: "2nd", 3: "3rd" };
const medalEmoji = { 1: "🥇", 2: "🥈", 3: "🥉" };

export default function WinnerCard({ winner }) {
  return (
    <Card className="overflow-hidden hover:shadow-md transition-shadow">
      <CardContent className="p-5 flex items-center gap-4">
        <div className="text-4xl">{medalEmoji[winner.position]}</div>
        <div className="flex-1 min-w-0">
          <p className={`text-lg font-bold ${positionColors[winner.position]}`}>
            {positionLabels[winner.position]} Place
          </p>
          <p className="font-semibold truncate">{winner.groupName}</p>
          <p className="text-sm text-muted-foreground truncate">{winner.eventName}</p>
        </div>
        <div className="flex items-center gap-1 text-green-600 font-bold">
          <Trophy className="h-4 w-4" />
          <span>{winner.prize}</span>
        </div>
      </CardContent>
    </Card>
  );
}
