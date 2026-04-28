import { useApp } from "@/contexts/AppContext";
import MainLayout from "@/components/layout/MainLayout";
import WinnerCard from "@/components/cards/WinnerCard";
import { Trophy } from "lucide-react";

export default function Winners() {
  const { winners } = useApp();

  return (
    <MainLayout>
      <div className="container mx-auto px-4 py-10">
        <div className="text-center mb-10 space-y-2">
          <div className="flex justify-center">
            <Trophy className="h-12 w-12 text-yellow-500" />
          </div>
          <h1 className="text-3xl font-bold">Hall of Fame</h1>
          <p className="text-muted-foreground">Celebrating the champions of Frolic</p>
        </div>

        {winners.length === 0 ? (
          <div className="text-center py-24 text-muted-foreground">
            <p className="text-4xl mb-3">🏆</p>
            <p className="text-lg font-medium">No winners yet</p>
            <p className="text-sm">Check back after events conclude</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {winners.map((winner) => (
              <WinnerCard key={winner.id} winner={winner} />
            ))}
          </div>
        )}
      </div>
    </MainLayout>
  );
}
