import { useNavigate } from "react-router-dom";
import { useApp } from "@/contexts/AppContext";
import MainLayout from "@/components/layout/MainLayout";
import EventCard from "@/components/cards/EventCard";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Zap, Trophy, Users, Calendar } from "lucide-react";
import heroImage from "@/assets/hero-event.jpg";

export default function Index() {
  const { events } = useApp();
  const navigate = useNavigate();
  const featuredEvents = events.slice(0, 3);

  const stats = [
    { icon: Calendar, label: "Events", value: events.length + "+" },
    { icon: Users, label: "Participants", value: "500+" },
    { icon: Trophy, label: "Prize Pool", value: "₹2L+" },
  ];

  return (
    <MainLayout>
      {/* Hero */}
      <section className="relative py-24 px-4 text-center" style={{ backgroundImage: `url(${heroImage})`, backgroundSize: "cover", backgroundPosition: "center", backgroundRepeat: "no-repeat" }}>
        <div className="absolute inset-0 bg-black/60" />
        <div className="container relative z-10 mx-auto max-w-3xl space-y-6">
          <Badge variant="secondary" className="text-sm px-4 py-1">
            🎉 The biggest inter-college fest
          </Badge>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white">
            Welcome to <span className="text-primary">Frolic</span>
          </h1>
          <p className="text-lg text-white/80 max-w-xl mx-auto">
            Compete, connect, and celebrate with students from across colleges. Register for events, form your team, and win big!
          </p>
          <div className="flex items-center justify-center gap-4 flex-wrap">
            <Button size="lg" onClick={() => navigate("/events")}>
              <Zap className="mr-2 h-5 w-5" /> Explore Events
            </Button>
            <Button size="lg" variant="outline" onClick={() => navigate("/register")}>
              Get Started
            </Button>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y bg-muted/40 py-10 px-4">
        <div className="container mx-auto grid grid-cols-3 gap-8 max-w-2xl text-center">
          {stats.map(({ icon: Icon, label, value }) => (
            <div key={label} className="space-y-1">
              <div className="flex justify-center">
                <Icon className="h-7 w-7 text-primary" />
              </div>
              <p className="text-2xl font-bold">{value}</p>
              <p className="text-sm text-muted-foreground">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Events */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold">Featured Events</h2>
              <p className="text-muted-foreground text-sm mt-1">Don't miss out on these exciting competitions</p>
            </div>
            <Button variant="outline" onClick={() => navigate("/events")}>
              View All
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 bg-primary text-primary-foreground text-center">
        <div className="container mx-auto max-w-xl space-y-4">
          <h2 className="text-3xl font-bold">Ready to compete?</h2>
          <p className="opacity-80">Create your account and register for events in minutes.</p>
          <Button
            size="lg"
            variant="secondary"
            onClick={() => navigate("/register")}
          >
            Join Frolic Now
          </Button>
        </div>
      </section>
    </MainLayout>
  );
}
