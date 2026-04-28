import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useApp } from "@/contexts/AppContext";
import MainLayout from "@/components/layout/MainLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft, Plus, Trash2, Users } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const emptyParticipant = () => ({
  name: "", email: "", phone: "", enrollmentNumber: "", instituteName: "", city: "",
});

export default function EventRegister() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { events, currentUser, addGroup, addParticipant } = useApp();
  const { toast } = useToast();

  const event = events.find((e) => e.id === id);

  const [groupName, setGroupName] = useState("");
  const [participants, setParticipants] = useState([
    { ...emptyParticipant(), isLeader: true },
  ]);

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

  if (!currentUser) {
    return (
      <MainLayout>
        <div className="container mx-auto px-4 py-24 text-center">
          <p className="text-4xl mb-3">🔐</p>
          <h2 className="text-2xl font-bold mb-2">Login Required</h2>
          <p className="text-muted-foreground mb-6">You must be logged in to register for events.</p>
          <Button onClick={() => navigate("/login")}>Login</Button>
        </div>
      </MainLayout>
    );
  }

  const updateParticipant = (index, field, value) => {
    setParticipants((prev) => prev.map((p, i) => (i === index ? { ...p, [field]: value } : p)));
  };

  const addMember = () => {
    if (participants.length < event.maxParticipants) {
      setParticipants((prev) => [...prev, { ...emptyParticipant(), isLeader: false }]);
    }
  };

  const removeMember = (index) => {
    if (index === 0) return;
    setParticipants((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!groupName.trim()) {
      toast({ title: "Error", description: "Please enter a group name.", variant: "destructive" });
      return;
    }
    if (participants.length < event.minParticipants) {
      toast({
        title: "Error",
        description: `Minimum ${event.minParticipants} participants required.`,
        variant: "destructive",
      });
      return;
    }

    const groupId = Date.now().toString();
    addGroup({
      name: groupName,
      eventId: event.id,
      eventName: event.name,
      isPaymentDone: false,
      isPresent: false,
      participantCount: participants.length,
    });

    participants.forEach((p) => {
      addParticipant({ ...p, groupId });
    });

    toast({ title: "Registered!", description: `Group "${groupName}" registered successfully.` });
    navigate("/my-groups");
  };

  return (
    <MainLayout>
      <div className="container mx-auto px-4 py-10 max-w-2xl">
        <Button variant="ghost" size="sm" className="mb-6" onClick={() => navigate(-1)}>
          <ArrowLeft className="mr-2 h-4 w-4" /> Back
        </Button>

        <div className="mb-6">
          <h1 className="text-2xl font-bold">Register for {event.name}</h1>
          <p className="text-muted-foreground text-sm mt-1">
            Team size: {event.minParticipants}–{event.maxParticipants} members
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Group Name */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Group Details</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <Label htmlFor="groupName">Group / Team Name *</Label>
                <Input
                  id="groupName"
                  placeholder="e.g. Code Warriors"
                  value={groupName}
                  onChange={(e) => setGroupName(e.target.value)}
                  required
                />
              </div>
            </CardContent>
          </Card>

          {/* Participants */}
          <div className="space-y-4">
            {participants.map((p, index) => (
              <Card key={index}>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-base flex items-center gap-2">
                      <Users className="h-4 w-4" />
                      {index === 0 ? "Team Leader" : `Member ${index + 1}`}
                    </CardTitle>
                    {index > 0 && (
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7 text-destructive hover:text-destructive"
                        onClick={() => removeMember(index)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <Label>Full Name *</Label>
                      <Input value={p.name} onChange={(e) => updateParticipant(index, "name", e.target.value)} required placeholder="John Doe" />
                    </div>
                    <div className="space-y-1">
                      <Label>Email *</Label>
                      <Input type="email" value={p.email} onChange={(e) => updateParticipant(index, "email", e.target.value)} required placeholder="john@example.com" />
                    </div>
                    <div className="space-y-1">
                      <Label>Phone *</Label>
                      <Input value={p.phone} onChange={(e) => updateParticipant(index, "phone", e.target.value)} required placeholder="9876543210" />
                    </div>
                    <div className="space-y-1">
                      <Label>Enrollment No. *</Label>
                      <Input value={p.enrollmentNumber} onChange={(e) => updateParticipant(index, "enrollmentNumber", e.target.value)} required placeholder="EN2024001" />
                    </div>
                    <div className="space-y-1">
                      <Label>Institute Name *</Label>
                      <Input value={p.instituteName} onChange={(e) => updateParticipant(index, "instituteName", e.target.value)} required placeholder="Tech University" />
                    </div>
                    <div className="space-y-1">
                      <Label>City *</Label>
                      <Input value={p.city} onChange={(e) => updateParticipant(index, "city", e.target.value)} required placeholder="Mumbai" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {participants.length < event.maxParticipants && (
            <Button type="button" variant="outline" className="w-full" onClick={addMember}>
              <Plus className="mr-2 h-4 w-4" /> Add Member
            </Button>
          )}

          <Separator />

          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>Entry Fee: <strong className="text-foreground">₹{event.fees}</strong></span>
            <span>Members: <strong className="text-foreground">{participants.length}</strong></span>
          </div>

          <Button type="submit" className="w-full" size="lg">
            Complete Registration
          </Button>
        </form>
      </div>
    </MainLayout>
  );
}
