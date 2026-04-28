import { useNavigate } from "react-router-dom";
import { useApp } from "@/contexts/AppContext";
import MainLayout from "@/components/layout/MainLayout";
import GroupCard from "@/components/cards/GroupCard";
import { Button } from "@/components/ui/button";
import { Users } from "lucide-react";

export default function MyGroups() {
  const { currentUser, groups, participants } = useApp();
  const navigate = useNavigate();

  if (!currentUser) {
    return (
      <MainLayout>
        <div className="container mx-auto px-4 py-24 text-center">
          <p className="text-4xl mb-3">🔐</p>
          <h2 className="text-2xl font-bold mb-2">Login Required</h2>
          <p className="text-muted-foreground mb-6">Please log in to view your groups.</p>
          <Button onClick={() => navigate("/login")}>Login</Button>
        </div>
      </MainLayout>
    );
  }

  // Find groups that include this user's email as a participant
  const userParticipants = participants.filter(
    (p) => p.email.toLowerCase() === currentUser.email.toLowerCase()
  );
  const userGroupIds = new Set(userParticipants.map((p) => p.groupId));
  const userGroups = groups.filter((g) => userGroupIds.has(g.id));

  return (
    <MainLayout>
      <div className="container mx-auto px-4 py-10">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">My Groups</h1>
            <p className="text-muted-foreground text-sm mt-1">All teams you've registered with</p>
          </div>
          <Button onClick={() => navigate("/events")}>
            Browse Events
          </Button>
        </div>

        {userGroups.length === 0 ? (
          <div className="text-center py-24 text-muted-foreground">
            <div className="flex justify-center mb-4">
              <Users className="h-12 w-12 opacity-30" />
            </div>
            <p className="text-lg font-medium">No groups yet</p>
            <p className="text-sm mb-6">Register for an event to create your first group</p>
            <Button onClick={() => navigate("/events")}>Explore Events</Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {userGroups.map((group) => (
              <GroupCard key={group.id} group={group} />
            ))}
          </div>
        )}
      </div>
    </MainLayout>
  );
}
