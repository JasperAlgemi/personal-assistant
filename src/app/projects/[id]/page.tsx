"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";

interface Assignment {
  id: string;
  role: string | null;
  assignedAt: string;
  unassignedAt?: string | null;
  person: {
    id: string;
    name: string;
  };
}

interface ProjectResponsibility {
  id: string;
  name: string;
  person: { id: string; name: string };
}

interface ProjectDetail {
  id: string;
  name: string;
  priority: "low" | "medium" | "high" | "critical";
  deadline: string | null;
  deliverables: string | null;
  workload: number | null;
  notes: string | null;
  status: "active" | "completed" | "archived";
  currentAssignments: Assignment[];
  pastAssignments: Assignment[];
  responsibilities: ProjectResponsibility[];
}

interface Person {
  id: string;
  name: string;
}

export default function ProjectDetailPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const [project, setProject] = useState<ProjectDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Form state
  const [name, setName] = useState("");
  const [priority, setPriority] = useState("medium");
  const [deadline, setDeadline] = useState("");
  const [deliverables, setDeliverables] = useState("");
  const [workload, setWorkload] = useState("");
  const [notes, setNotes] = useState("");
  const [status, setStatus] = useState("active");

  // Assignment state
  const [allPeople, setAllPeople] = useState<Person[]>([]);
  const [selectedPersonId, setSelectedPersonId] = useState("");
  const [assignRole, setAssignRole] = useState("");
  const [assigning, setAssigning] = useState(false);

  const [deleteOpen, setDeleteOpen] = useState(false);

  function loadProject() {
    setLoading(true);
    fetch(`/api/projects/${params.id}`)
      .then((res) => res.json())
      .then((data: ProjectDetail) => {
        setProject(data);
        setName(data.name);
        setPriority(data.priority);
        setDeadline(data.deadline ?? "");
        setDeliverables(data.deliverables ?? "");
        setWorkload(data.workload?.toString() ?? "");
        setNotes(data.notes ?? "");
        setStatus(data.status);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    loadProject();
    fetch("/api/people")
      .then((res) => res.json())
      .then((data) => setAllPeople(data))
      .catch(console.error);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params.id]);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);

    try {
      const res = await fetch(`/api/projects/${params.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          priority,
          deadline: deadline || null,
          deliverables: deliverables || null,
          workload: workload ? parseInt(workload, 10) : null,
          notes: notes || null,
          status,
        }),
      });

      if (res.ok) {
        loadProject();
      }
    } catch (error) {
      console.error("Failed to update project:", error);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    try {
      const res = await fetch(`/api/projects/${params.id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        router.push("/projects");
      }
    } catch (error) {
      console.error("Failed to delete project:", error);
    }
  }

  async function handleAssign() {
    if (!selectedPersonId) return;
    setAssigning(true);

    try {
      const res = await fetch(`/api/projects/${params.id}/assignments`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          personId: selectedPersonId,
          role: assignRole || null,
        }),
      });

      if (res.ok) {
        setSelectedPersonId("");
        setAssignRole("");
        loadProject();
      }
    } catch (error) {
      console.error("Failed to assign person:", error);
    } finally {
      setAssigning(false);
    }
  }

  async function handleUnassign(personId: string) {
    try {
      const res = await fetch(`/api/projects/${params.id}/assignments`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ personId }),
      });

      if (res.ok) {
        loadProject();
      }
    } catch (error) {
      console.error("Failed to unassign person:", error);
    }
  }

  if (loading) {
    return <p className="text-muted-foreground">Loading...</p>;
  }

  if (!project) {
    return <p className="text-muted-foreground">Project not found.</p>;
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <Link
            href="/projects"
            className="text-sm text-muted-foreground hover:text-foreground"
          >
            &larr; Back to Projects
          </Link>
          <h1 className="text-2xl font-bold">{project.name}</h1>
        </div>

        <Dialog open={deleteOpen} onOpenChange={(open) => setDeleteOpen(open)}>
          <DialogTrigger render={<Button variant="destructive" />}>
            Delete
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Delete Project</DialogTitle>
              <DialogDescription>
                Are you sure you want to delete &quot;{project.name}&quot;? This
                action cannot be undone.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <DialogClose render={<Button variant="outline" />}>
                Cancel
              </DialogClose>
              <Button variant="destructive" onClick={handleDelete}>
                Delete
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <Tabs defaultValue="details">
        <TabsList>
          <TabsTrigger value="details">Details</TabsTrigger>
          <TabsTrigger value="responsibilities">Responsibilities</TabsTrigger>
          <TabsTrigger value="assignments">Assignments</TabsTrigger>
        </TabsList>

        <TabsContent value="details">
          <Card>
            <CardHeader>
              <CardTitle>Edit Project</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSave} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Name *</Label>
                  <Input
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Priority</Label>
                    <Select value={priority} onValueChange={(v) => v && setPriority(v)}>
                      <SelectTrigger className="w-full">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="low">Low</SelectItem>
                        <SelectItem value="medium">Medium</SelectItem>
                        <SelectItem value="high">High</SelectItem>
                        <SelectItem value="critical">Critical</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>Status</Label>
                    <Select value={status} onValueChange={(v) => v && setStatus(v)}>
                      <SelectTrigger className="w-full">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="active">Active</SelectItem>
                        <SelectItem value="completed">Completed</SelectItem>
                        <SelectItem value="archived">Archived</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="deadline">Deadline</Label>
                    <Input
                      id="deadline"
                      type="date"
                      value={deadline}
                      onChange={(e) => setDeadline(e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="workload">Workload</Label>
                    <Input
                      id="workload"
                      type="number"
                      value={workload}
                      onChange={(e) => setWorkload(e.target.value)}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="deliverables">Deliverables</Label>
                  <Textarea
                    id="deliverables"
                    value={deliverables}
                    onChange={(e) => setDeliverables(e.target.value)}
                    rows={3}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="notes">Notes</Label>
                  <Textarea
                    id="notes"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    rows={3}
                  />
                </div>

                <Button type="submit" disabled={saving}>
                  {saving ? "Saving..." : "Save"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="responsibilities">
          <Card>
            <CardHeader>
              <CardTitle>Responsibilities</CardTitle>
            </CardHeader>
            <CardContent>
              {project.responsibilities.length === 0 ? (
                <p className="text-sm text-muted-foreground">
                  No responsibilities linked to this project.
                </p>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Responsibility</TableHead>
                      <TableHead>Person</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {project.responsibilities.map((resp) => (
                      <TableRow key={resp.id}>
                        <TableCell className="font-medium">
                          {resp.name}
                        </TableCell>
                        <TableCell>
                          <Link
                            href={`/people/${resp.person.id}`}
                            className="hover:underline"
                          >
                            {resp.person.name}
                          </Link>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="assignments">
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Current Assignments</CardTitle>
              </CardHeader>
              <CardContent>
                {project.currentAssignments.length === 0 ? (
                  <p className="text-sm text-muted-foreground">
                    No one is currently assigned.
                  </p>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Person</TableHead>
                        <TableHead>Role</TableHead>
                        <TableHead>Assigned</TableHead>
                        <TableHead></TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {project.currentAssignments.map((a) => (
                        <TableRow key={a.id}>
                          <TableCell className="font-medium">
                            {a.person.name}
                          </TableCell>
                          <TableCell>{a.role ?? "-"}</TableCell>
                          <TableCell>
                            {new Date(a.assignedAt).toLocaleDateString()}
                          </TableCell>
                          <TableCell>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleUnassign(a.person.id)}
                            >
                              Remove
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Add Person</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-end gap-3">
                  <div className="flex-1 space-y-2">
                    <Label>Person</Label>
                    <Select
                      value={selectedPersonId}
                      onValueChange={(v) => v && setSelectedPersonId(v)}
                    >
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Select a person" />
                      </SelectTrigger>
                      <SelectContent>
                        {allPeople.map((p) => (
                          <SelectItem key={p.id} value={p.id}>
                            {p.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex-1 space-y-2">
                    <Label htmlFor="assignRole">Role (optional)</Label>
                    <Input
                      id="assignRole"
                      value={assignRole}
                      onChange={(e) => setAssignRole(e.target.value)}
                    />
                  </div>
                  <Button
                    onClick={handleAssign}
                    disabled={!selectedPersonId || assigning}
                  >
                    {assigning ? "Assigning..." : "Assign"}
                  </Button>
                </div>
              </CardContent>
            </Card>

            {project.pastAssignments.length > 0 && (
              <>
                <Separator />
                <Card>
                  <CardHeader>
                    <CardTitle>Assignment History</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Person</TableHead>
                          <TableHead>Role</TableHead>
                          <TableHead>Assigned</TableHead>
                          <TableHead>Unassigned</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {project.pastAssignments.map((a) => (
                          <TableRow key={a.id}>
                            <TableCell className="font-medium">
                              {a.person.name}
                            </TableCell>
                            <TableCell>{a.role ?? "-"}</TableCell>
                            <TableCell>
                              {new Date(a.assignedAt).toLocaleDateString()}
                            </TableCell>
                            <TableCell>
                              {a.unassignedAt
                                ? new Date(a.unassignedAt).toLocaleDateString()
                                : "-"}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
              </>
            )}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
