import { useNavigate } from "react-router-dom";
import { useApp } from "@/contexts/AppContext";
import MainLayout from "@/components/layout/MainLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Calendar, Users, Trophy, Mail, Phone } from "lucide-react";

export default function UserDashboard() {
  const { currentUser, groups, participants, events } = useApp();
  const navigate = useNavigate();

  if (!currentUser) {
    return (
      <MainLayout>
        <div className="container mx-auto px-4 py-24 text-center">
          <p className="text-4xl mb-3">🔐</p>
          <h2 className="text-2xl font-bold mb-2">Login Required</h2>
          <Button onClick={() => navigate("/login")}>Login</Button>
        </div>
      </MainLayout>
    );
  }

  const userParticipants = participants.filter(
    (p) => p.email.toLowerCase() === currentUser.email.toLowerCase()
  );
  const userGroupIds = new Set(userParticipants.map((p) => p.groupId));
  const userGroups = groups.filter((g) => userGroupIds.has(g.id));
  const registeredEventIds = new Set(userGroups.map((g) => g.eventId));
  const registeredEvents = events.filter((e) => registeredEventIds.has(e.id));

  const stats = [
    { label: "Events Joined", value: registeredEvents.length, icon: Calendar },
    { label: "Groups", value: userGroups.length, icon: Users },
    { label: "Paid Registrations", value: userGroups.filter((g) => g.isPaymentDone).length, icon: Trophy },
  ];

  return (
    <MainLayout>
      <div className="container mx-auto px-4 py-10 max-w-5xl space-y-8">
        <h1 className="text-3xl font-bold">Dashboard</h1>

        {/* Profile */}
        <Card>
          <CardContent className="p-6 flex items-center gap-5">
            <Avatar className="h-16 w-16">
              <AvatarFallback className="bg-primary text-primary-foreground text-2xl">
                {currentUser.name?.charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div className="space-y-1 flex-1">
              <div className="flex items-center gap-3">
                <h2 className="text-xl font-bold">{currentUser.name}</h2>
                <Badge variant={currentUser.role === "admin" ? "default" : "secondary"} className="capitalize">
                  {currentUser.role}
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground flex items-center gap-1.5">
                <Mail className="h-3.5 w-3.5" /> {currentUser.email}
              </p>
              {currentUser.phone && (
                <p className="text-sm text-muted-foreground flex items-center gap-1.5">
                  <Phone className="h-3.5 w-3.5" /> {currentUser.phone}
                </p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4">
          {stats.map(({ label, value, icon: Icon }) => (
            <Card key={label}>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">{label}</CardTitle>
              </CardHeader>
              <CardContent className="flex items-center gap-3">
                <Icon className="h-6 w-6 text-primary" />
                <span className="text-3xl font-bold">{value}</span>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Registered Events */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold">Registered Events</h2>
            <Button variant="outline" size="sm" onClick={() => navigate("/events")}>
              Browse More
            </Button>
          </div>
          {registeredEvents.length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center text-muted-foreground">
                <p>You haven't registered for any events yet.</p>
                <Button className="mt-4" onClick={() => navigate("/events")}>
                  Explore Events
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-3">
              {registeredEvents.map((event) => (
                <Card key={event.id} className="hover:shadow-sm transition-shadow cursor-pointer" onClick={() => navigate(`/events/${event.id}`)}>
                  <CardContent className="p-4 flex items-center justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold truncate">{event.name}</p>
                      <p className="text-sm text-muted-foreground">{event.location} · {new Date(event.eventDate).toLocaleDateString("en-IN")}</p>
                    </div>
                    <Badge variant="secondary" className="capitalize shrink-0">{event.status}</Badge>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </MainLayout>
  );
}
