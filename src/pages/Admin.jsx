import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "@/contexts/AppContext";
import MainLayout from "@/components/layout/MainLayout";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Plus, Pencil, Trash2, Shield } from "lucide-react";

// ─── Reusable confirm delete dialog ───────────────────────────────────────────
function ConfirmDialog({ open, onClose, onConfirm, title = "Delete item?" }) {
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
        </DialogHeader>
        <p className="text-sm text-muted-foreground">This action cannot be undone.</p>
        <DialogFooter className="gap-2">
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button variant="destructive" onClick={onConfirm}>Delete</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// ─── Institutes Tab ────────────────────────────────────────────────────────────
function InstitutesTab() {
  const { institutes, addInstitute, updateInstitute, deleteInstitute } = useApp();
  const { toast } = useToast();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name: "", description: "", image: "" });
  const [deleteId, setDeleteId] = useState(null);

  const openAdd = () => { setEditing(null); setForm({ name: "", description: "", image: "" }); setOpen(true); };
  const openEdit = (inst) => { setEditing(inst); setForm({ name: inst.name, description: inst.description, image: inst.image || "" }); setOpen(true); };

  const handleSave = () => {
    if (!form.name.trim()) return;
    if (editing) { updateInstitute(editing.id, form); toast({ title: "Updated" }); }
    else { addInstitute(form); toast({ title: "Added" }); }
    setOpen(false);
  };

  const handleDelete = () => {
    deleteInstitute(deleteId);
    setDeleteId(null);
    toast({ title: "Deleted" });
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Button size="sm" onClick={openAdd}><Plus className="mr-1 h-4 w-4" /> Add Institute</Button>
      </div>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Description</TableHead>
            <TableHead className="w-24">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {institutes.map((inst) => (
            <TableRow key={inst.id}>
              <TableCell className="font-medium">{inst.name}</TableCell>
              <TableCell className="text-muted-foreground text-sm max-w-xs truncate">{inst.description}</TableCell>
              <TableCell>
                <div className="flex gap-1">
                  <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => openEdit(inst)}><Pencil className="h-3.5 w-3.5" /></Button>
                  <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" onClick={() => setDeleteId(inst.id)}><Trash2 className="h-3.5 w-3.5" /></Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle>{editing ? "Edit" : "Add"} Institute</DialogTitle></DialogHeader>
          <div className="space-y-3">
            <div className="space-y-1"><Label>Name *</Label><Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
            <div className="space-y-1"><Label>Description</Label><Input value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></div>
            <div className="space-y-1"><Label>Image URL</Label><Input value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} /></div>
          </div>
          <DialogFooter><Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button><Button onClick={handleSave}>Save</Button></DialogFooter>
        </DialogContent>
      </Dialog>
      <ConfirmDialog open={!!deleteId} onClose={() => setDeleteId(null)} onConfirm={handleDelete} />
    </div>
  );
}

// ─── Departments Tab ───────────────────────────────────────────────────────────
function DepartmentsTab() {
  const { departments, institutes, addDepartment, updateDepartment, deleteDepartment } = useApp();
  const { toast } = useToast();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name: "", description: "", instituteId: "" });
  const [deleteId, setDeleteId] = useState(null);

  const openAdd = () => { setEditing(null); setForm({ name: "", description: "", instituteId: "" }); setOpen(true); };
  const openEdit = (d) => { setEditing(d); setForm({ name: d.name, description: d.description, instituteId: d.instituteId }); setOpen(true); };
  const handleSave = () => {
    if (!form.name.trim() || !form.instituteId) return;
    editing ? updateDepartment(editing.id, form) : addDepartment(form);
    toast({ title: editing ? "Updated" : "Added" });
    setOpen(false);
  };
  const handleDelete = () => { deleteDepartment(deleteId); setDeleteId(null); toast({ title: "Deleted" }); };

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Button size="sm" onClick={openAdd}><Plus className="mr-1 h-4 w-4" /> Add Department</Button>
      </div>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Institute</TableHead>
            <TableHead className="w-24">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {departments.map((d) => (
            <TableRow key={d.id}>
              <TableCell className="font-medium">{d.name}</TableCell>
              <TableCell className="text-muted-foreground text-sm">{institutes.find((i) => i.id === d.instituteId)?.name || "—"}</TableCell>
              <TableCell>
                <div className="flex gap-1">
                  <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => openEdit(d)}><Pencil className="h-3.5 w-3.5" /></Button>
                  <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" onClick={() => setDeleteId(d.id)}><Trash2 className="h-3.5 w-3.5" /></Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle>{editing ? "Edit" : "Add"} Department</DialogTitle></DialogHeader>
          <div className="space-y-3">
            <div className="space-y-1"><Label>Name *</Label><Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
            <div className="space-y-1"><Label>Description</Label><Input value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></div>
            <div className="space-y-1">
              <Label>Institute *</Label>
              <Select value={form.instituteId} onValueChange={(v) => setForm({ ...form, instituteId: v })}>
                <SelectTrigger><SelectValue placeholder="Select institute" /></SelectTrigger>
                <SelectContent>{institutes.map((i) => <SelectItem key={i.id} value={i.id}>{i.name}</SelectItem>)}</SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter><Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button><Button onClick={handleSave}>Save</Button></DialogFooter>
        </DialogContent>
      </Dialog>
      <ConfirmDialog open={!!deleteId} onClose={() => setDeleteId(null)} onConfirm={handleDelete} />
    </div>
  );
}

// ─── Events Tab ────────────────────────────────────────────────────────────────
function EventsTab() {
  const { events, departments, addEvent, updateEvent, deleteEvent } = useApp();
  const { toast } = useToast();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const empty = { name: "", tagline: "", description: "", departmentId: "", fees: "", prize: "", minParticipants: "", maxParticipants: "", location: "", maxGroups: "", eventDate: "", status: "upcoming", image: "" };
  const [form, setForm] = useState(empty);
  const [deleteId, setDeleteId] = useState(null);

  const openAdd = () => { setEditing(null); setForm(empty); setOpen(true); };
  const openEdit = (ev) => { setEditing(ev); setForm({ ...ev }); setOpen(true); };
  const f = (field) => (e) => setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSave = () => {
    if (!form.name.trim()) return;
    const payload = { ...form, fees: Number(form.fees), minParticipants: Number(form.minParticipants), maxParticipants: Number(form.maxParticipants), maxGroups: Number(form.maxGroups) };
    editing ? updateEvent(editing.id, payload) : addEvent(payload);
    toast({ title: editing ? "Updated" : "Added" });
    setOpen(false);
  };
  const handleDelete = () => { deleteEvent(deleteId); setDeleteId(null); toast({ title: "Deleted" }); };

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Button size="sm" onClick={openAdd}><Plus className="mr-1 h-4 w-4" /> Add Event</Button>
      </div>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Date</TableHead>
            <TableHead>Fee</TableHead>
            <TableHead className="w-24">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {events.map((ev) => (
            <TableRow key={ev.id}>
              <TableCell className="font-medium">{ev.name}</TableCell>
              <TableCell><Badge variant="secondary" className="capitalize">{ev.status}</Badge></TableCell>
              <TableCell className="text-sm">{new Date(ev.eventDate).toLocaleDateString("en-IN")}</TableCell>
              <TableCell className="text-sm">₹{ev.fees}</TableCell>
              <TableCell>
                <div className="flex gap-1">
                  <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => openEdit(ev)}><Pencil className="h-3.5 w-3.5" /></Button>
                  <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" onClick={() => setDeleteId(ev.id)}><Trash2 className="h-3.5 w-3.5" /></Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-lg max-h-[85vh] overflow-y-auto">
          <DialogHeader><DialogTitle>{editing ? "Edit" : "Add"} Event</DialogTitle></DialogHeader>
          <div className="space-y-3">
            {[["name","Name *"],["tagline","Tagline"],["location","Location"],["prize","Prize"],["image","Image URL"],["eventDate","Event Date (YYYY-MM-DD)"]].map(([field, lbl]) => (
              <div key={field} className="space-y-1"><Label>{lbl}</Label><Input value={form[field]} onChange={f(field)} /></div>
            ))}
            <div className="grid grid-cols-2 gap-3">
              {[["fees","Fee (₹)"],["minParticipants","Min Members"],["maxParticipants","Max Members"],["maxGroups","Max Groups"]].map(([field,lbl]) => (
                <div key={field} className="space-y-1"><Label>{lbl}</Label><Input type="number" value={form[field]} onChange={f(field)} /></div>
              ))}
            </div>
            <div className="space-y-1">
              <Label>Department</Label>
              <Select value={form.departmentId} onValueChange={(v) => setForm((p) => ({ ...p, departmentId: v }))}>
                <SelectTrigger><SelectValue placeholder="Select department" /></SelectTrigger>
                <SelectContent>{departments.map((d) => <SelectItem key={d.id} value={d.id}>{d.name}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div className="space-y-1">
              <Label>Status</Label>
              <Select value={form.status} onValueChange={(v) => setForm((p) => ({ ...p, status: v }))}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {["upcoming","live","completed"].map((s) => <SelectItem key={s} value={s} className="capitalize">{s}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter><Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button><Button onClick={handleSave}>Save</Button></DialogFooter>
        </DialogContent>
      </Dialog>
      <ConfirmDialog open={!!deleteId} onClose={() => setDeleteId(null)} onConfirm={handleDelete} />
    </div>
  );
}

// ─── Groups Tab ────────────────────────────────────────────────────────────────
function GroupsTab() {
  const { groups, updateGroup, deleteGroup } = useApp();
  const { toast } = useToast();
  const [deleteId, setDeleteId] = useState(null);

  const toggle = (id, field) => {
    const group = groups.find((g) => g.id === id);
    updateGroup(id, { [field]: !group[field] });
    toast({ title: "Updated" });
  };

  const handleDelete = () => { deleteGroup(deleteId); setDeleteId(null); toast({ title: "Deleted" }); };

  return (
    <div className="space-y-4">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Group</TableHead>
            <TableHead>Event</TableHead>
            <TableHead>Members</TableHead>
            <TableHead>Payment</TableHead>
            <TableHead>Present</TableHead>
            <TableHead className="w-16">Del</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {groups.map((g) => (
            <TableRow key={g.id}>
              <TableCell className="font-medium">{g.name}</TableCell>
              <TableCell className="text-sm text-muted-foreground">{g.eventName}</TableCell>
              <TableCell>{g.participantCount}</TableCell>
              <TableCell>
                <button onClick={() => toggle(g.id, "isPaymentDone")}>
                  <Badge variant={g.isPaymentDone ? "default" : "destructive"}>{g.isPaymentDone ? "Paid" : "Unpaid"}</Badge>
                </button>
              </TableCell>
              <TableCell>
                <button onClick={() => toggle(g.id, "isPresent")}>
                  <Badge variant={g.isPresent ? "default" : "outline"}>{g.isPresent ? "Yes" : "No"}</Badge>
                </button>
              </TableCell>
              <TableCell>
                <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" onClick={() => setDeleteId(g.id)}><Trash2 className="h-3.5 w-3.5" /></Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <ConfirmDialog open={!!deleteId} onClose={() => setDeleteId(null)} onConfirm={handleDelete} />
    </div>
  );
}

// ─── Winners Tab ───────────────────────────────────────────────────────────────
function WinnersTab() {
  const { winners, events, groups, addWinner, deleteWinner } = useApp();
  const { toast } = useToast();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ eventId: "", groupId: "", position: "1", prize: "" });
  const [deleteId, setDeleteId] = useState(null);

  const handleSave = () => {
    const ev = events.find((e) => e.id === form.eventId);
    const gr = groups.find((g) => g.id === form.groupId);
    if (!ev || !gr) return;
    addWinner({ eventId: ev.id, eventName: ev.name, groupId: gr.id, groupName: gr.name, position: Number(form.position), prize: form.prize });
    toast({ title: "Winner added" });
    setOpen(false);
  };
  const handleDelete = () => { deleteWinner(deleteId); setDeleteId(null); toast({ title: "Deleted" }); };

  const positionEmoji = { 1: "🥇", 2: "🥈", 3: "🥉" };

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Button size="sm" onClick={() => { setForm({ eventId: "", groupId: "", position: "1", prize: "" }); setOpen(true); }}>
          <Plus className="mr-1 h-4 w-4" /> Add Winner
        </Button>
      </div>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Pos</TableHead>
            <TableHead>Group</TableHead>
            <TableHead>Event</TableHead>
            <TableHead>Prize</TableHead>
            <TableHead className="w-16">Del</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {winners.map((w) => (
            <TableRow key={w.id}>
              <TableCell>{positionEmoji[w.position]}</TableCell>
              <TableCell className="font-medium">{w.groupName}</TableCell>
              <TableCell className="text-sm text-muted-foreground">{w.eventName}</TableCell>
              <TableCell className="text-green-600 font-medium">{w.prize}</TableCell>
              <TableCell>
                <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" onClick={() => setDeleteId(w.id)}><Trash2 className="h-3.5 w-3.5" /></Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle>Add Winner</DialogTitle></DialogHeader>
          <div className="space-y-3">
            <div className="space-y-1">
              <Label>Event</Label>
              <Select value={form.eventId} onValueChange={(v) => setForm((p) => ({ ...p, eventId: v }))}>
                <SelectTrigger><SelectValue placeholder="Select event" /></SelectTrigger>
                <SelectContent>{events.map((e) => <SelectItem key={e.id} value={e.id}>{e.name}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div className="space-y-1">
              <Label>Group</Label>
              <Select value={form.groupId} onValueChange={(v) => setForm((p) => ({ ...p, groupId: v }))}>
                <SelectTrigger><SelectValue placeholder="Select group" /></SelectTrigger>
                <SelectContent>{groups.filter((g) => !form.eventId || g.eventId === form.eventId).map((g) => <SelectItem key={g.id} value={g.id}>{g.name}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div className="space-y-1">
              <Label>Position</Label>
              <Select value={form.position} onValueChange={(v) => setForm((p) => ({ ...p, position: v }))}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">🥇 1st</SelectItem>
                  <SelectItem value="2">🥈 2nd</SelectItem>
                  <SelectItem value="3">🥉 3rd</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1"><Label>Prize</Label><Input placeholder="₹50,000" value={form.prize} onChange={(e) => setForm((p) => ({ ...p, prize: e.target.value }))} /></div>
          </div>
          <DialogFooter><Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button><Button onClick={handleSave}>Save</Button></DialogFooter>
        </DialogContent>
      </Dialog>
      <ConfirmDialog open={!!deleteId} onClose={() => setDeleteId(null)} onConfirm={handleDelete} />
    </div>
  );
}

// ─── Main Admin Page ───────────────────────────────────────────────────────────
export default function Admin() {
  const { currentUser, isAdmin } = useApp();
  const navigate = useNavigate();

  if (!currentUser || !isAdmin) {
    return (
      <MainLayout>
        <div className="container mx-auto px-4 py-24 text-center">
          <Shield className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
          <h2 className="text-2xl font-bold mb-2">Access Denied</h2>
          <p className="text-muted-foreground mb-6">You don't have permission to view this page.</p>
          <Button onClick={() => navigate("/")}>Go Home</Button>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="container mx-auto px-4 py-10">
        <div className="mb-8">
          <h1 className="text-3xl font-bold flex items-center gap-2">
            <Shield className="h-7 w-7 text-primary" /> Admin Panel
          </h1>
          <p className="text-muted-foreground text-sm mt-1">Manage all data for Frolic</p>
        </div>

        <Tabs defaultValue="events">
          <TabsList className="mb-6 flex-wrap h-auto gap-1">
            <TabsTrigger value="events">Events</TabsTrigger>
            <TabsTrigger value="institutes">Institutes</TabsTrigger>
            <TabsTrigger value="departments">Departments</TabsTrigger>
            <TabsTrigger value="groups">Groups</TabsTrigger>
            <TabsTrigger value="winners">Winners</TabsTrigger>
          </TabsList>

          <Card>
            <CardHeader>
              <CardTitle className="text-base capitalize">Manage Data</CardTitle>
            </CardHeader>
            <CardContent>
              <TabsContent value="events"><EventsTab /></TabsContent>
              <TabsContent value="institutes"><InstitutesTab /></TabsContent>
              <TabsContent value="departments"><DepartmentsTab /></TabsContent>
              <TabsContent value="groups"><GroupsTab /></TabsContent>
              <TabsContent value="winners"><WinnersTab /></TabsContent>
            </CardContent>
          </Card>
        </Tabs>
      </div>
    </MainLayout>
  );
}
