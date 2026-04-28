import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapPin, Calendar, Users, Trophy, IndianRupee } from "lucide-react";

const statusColors = {
  upcoming: "secondary",
  live: "default",
  completed: "outline",
};

export default function EventCard({ event }) {
  const navigate = useNavigate();

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow flex flex-col">
      {/* Image */}
      <div className="relative h-48 bg-muted overflow-hidden">
        {event.image ? (
          <img
            src={event.image}
            alt={event.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-muted-foreground text-4xl">🎉</div>
        )}
        <Badge
          variant={statusColors[event.status] || "secondary"}
          className="absolute top-3 right-3 capitalize"
        >
          {event.status}
        </Badge>
      </div>

      <CardContent className="flex-1 p-5 space-y-3">
        <div>
          <h3 className="font-bold text-lg leading-tight">{event.name}</h3>
          <p className="text-sm text-primary font-medium">{event.tagline}</p>
        </div>

        <p className="text-sm text-muted-foreground line-clamp-2">{event.description}</p>

        <div className="space-y-1.5 text-sm text-muted-foreground">
          {event.instituteName && (
            <div className="flex items-center gap-2">
              <Trophy className="h-4 w-4 shrink-0" />
              <span className="truncate">{event.instituteName} — {event.departmentName}</span>
            </div>
          )}
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 shrink-0" />
            <span>{event.location}</span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 shrink-0" />
            <span>{new Date(event.eventDate).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</span>
          </div>
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 shrink-0" />
            <span>{event.minParticipants}–{event.maxParticipants} participants/team</span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-1">
          <div className="flex items-center gap-1 text-sm font-semibold text-green-600">
            <Trophy className="h-4 w-4" />
            <span>{event.prize}</span>
          </div>
          <div className="flex items-center gap-1 text-sm font-medium">
            <IndianRupee className="h-3.5 w-3.5" />
            <span>{event.fees}/team</span>
          </div>
        </div>
      </CardContent>

      <CardFooter className="p-5 pt-0 gap-2">
        <Button
          variant="outline"
          size="sm"
          className="flex-1"
          onClick={() => navigate(`/events/${event.id}`)}
        >
          View Details
        </Button>
        {event.status !== "completed" && (
          <Button
            size="sm"
            className="flex-1"
            onClick={() => navigate(`/events/${event.id}/register`)}
          >
            Register
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
