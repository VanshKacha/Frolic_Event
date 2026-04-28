import { useParams, useNavigate } from "react-router-dom";
import { useApp } from "@/contexts/AppContext";
import MainLayout from "@/components/layout/MainLayout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { MapPin, Calendar, Users, Trophy, IndianRupee, ArrowLeft, Building2 } from "lucide-react";

const statusColors = { upcoming: "secondary", live: "default", completed: "outline" };

export default function EventDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { events, groups } = useApp();

  const event = events.find((e) => e.id === id);
  if (!event) {
    return (
      <MainLayout>
        <div className="container mx-auto px-4 py-24 text-center">
          <p className="text-4xl mb-3">😕</p>
          <h2 className="text-2xl font-bold mb-2">Event Not Found</h2>
          <Button onClick={() => navigate("/events")}>Back to Events</Button>
        </div>
      </MainLayout>
    );
  }

  const registeredGroups = groups.filter((g) => g.eventId === id);

  return (
    <MainLayout>
      <div className="container mx-auto px-4 py-10 max-w-4xl">
        <Button variant="ghost" size="sm" className="mb-6" onClick={() => navigate(-1)}>
          <ArrowLeft className="mr-2 h-4 w-4" /> Back
        </Button>

        {/* Hero Image */}
        {event.image && (
          <div className="rounded-xl overflow-hidden h-64 md:h-80 mb-8 bg-muted">
            <img src={event.image} alt={event.name} className="w-full h-full object-cover" />
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Main Info */}
          <div className="md:col-span-2 space-y-6">
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <Badge variant={statusColors[event.status]} className="capitalize">
                  {event.status}
                </Badge>
              </div>
              <h1 className="text-3xl font-bold">{event.name}</h1>
              <p className="text-primary text-lg font-medium">{event.tagline}</p>
            </div>

            <p className="text-muted-foreground leading-relaxed">{event.description}</p>

            <Separator />

            <div className="grid grid-cols-2 gap-4 text-sm">
              {event.instituteName && (
                <div className="flex items-start gap-2">
                  <Building2 className="h-4 w-4 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="font-medium">{event.instituteName}</p>
                    <p className="text-muted-foreground">{event.departmentName}</p>
                  </div>
                </div>
              )}
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-muted-foreground mt-0.5" />
                <div>
                  <p className="font-medium">Location</p>
                  <p className="text-muted-foreground">{event.location}</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Calendar className="h-4 w-4 text-muted-foreground mt-0.5" />
                <div>
                  <p className="font-medium">Event Date</p>
                  <p className="text-muted-foreground">
                    {new Date(event.eventDate).toLocaleDateString("en-IN", {
                      weekday: "long", day: "numeric", month: "long", year: "numeric",
                    })}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Users className="h-4 w-4 text-muted-foreground mt-0.5" />
                <div>
                  <p className="font-medium">Team Size</p>
                  <p className="text-muted-foreground">
                    {event.minParticipants}–{event.maxParticipants} members
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            <div className="rounded-xl border p-5 space-y-4 bg-card">
              <div className="flex items-center gap-2">
                <Trophy className="h-5 w-5 text-yellow-500" />
                <div>
                  <p className="text-xs text-muted-foreground">Prize Pool</p>
                  <p className="font-bold text-lg text-green-600">{event.prize}</p>
                </div>
              </div>
              <Separator />
              <div className="flex items-center gap-2">
                <IndianRupee className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="text-xs text-muted-foreground">Entry Fee</p>
                  <p className="font-semibold">₹{event.fees} / team</p>
                </div>
              </div>
              <Separator />
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="text-xs text-muted-foreground">Groups Registered</p>
                  <p className="font-semibold">{registeredGroups.length} / {event.maxGroups}</p>
                </div>
              </div>

              {event.status !== "completed" && (
                <Button
                  className="w-full"
                  onClick={() => navigate(`/events/${event.id}/register`)}
                  disabled={registeredGroups.length >= event.maxGroups}
                >
                  {registeredGroups.length >= event.maxGroups ? "Registrations Full" : "Register Now"}
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
