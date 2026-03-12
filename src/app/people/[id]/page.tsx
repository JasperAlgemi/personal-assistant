"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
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

interface Schedule {
  id: string;
  personId: string;
  dayOfWeek: number;
  startTime: string;
  endTime: string;
}

interface ProjectAssignment {
  id: string;
  role: string | null;
  assignedAt: string;
  unassignedAt?: string | null;
  project: {
    id: string;
    name: string;
    priority: string;
    status: string;
    workload: number | null;
  };
}

interface Responsibility {
  id: string;
  name: string;
  projects: { id: string; name: string }[];
}

interface PersonDetail {
  id: string;
  name: string;
  responsibilities: Responsibility[];
  schedules: Schedule[];
  currentAssignments: ProjectAssignment[];
  pastAssignments: ProjectAssignment[];
}

interface ProjectOption {
  id: string;
  name: string;
}

const DAY_LABELS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];

interface DaySchedule {
  startTime: string;
  endTime: string;
}

export default function PersonDetailPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const [person, setPerson] = useState<PersonDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [savingSchedule, setSavingSchedule] = useState(false);

  // Form state
  const [name, setName] = useState("");

  // Schedule state: index 0-4 for Mon-Fri
  const [schedule, setSchedule] = useState<DaySchedule[]>(
    Array.from({ length: 5 }, () => ({ startTime: "", endTime: "" }))
  );

  const [deleteOpen, setDeleteOpen] = useState(false);

  // Responsibilities state
  const [allProjects, setAllProjects] = useState<ProjectOption[]>([]);
  const [newRespName, setNewRespName] = useState("");
  const [newRespProjectIds, setNewRespProjectIds] = useState<string[]>([]);
  const [addingResp, setAddingResp] = useState(false);
  const [editingRespId, setEditingRespId] = useState<string | null>(null);
  const [editRespName, setEditRespName] = useState("");
  const [editRespProjectIds, setEditRespProjectIds] = useState<string[]>([]);
  const [savingResp, setSavingResp] = useState(false);

  function loadPerson() {
    setLoading(true);
    fetch(`/api/people/${params.id}`)
      .then((res) => res.json())
      .then((data: PersonDetail) => {
        setPerson(data);
        setName(data.name);

        // Map schedules to day slots
        const newSchedule: DaySchedule[] = Array.from({ length: 5 }, () => ({
          startTime: "",
          endTime: "",
        }));
        for (const s of data.schedules) {
          if (s.dayOfWeek >= 0 && s.dayOfWeek <= 4) {
            newSchedule[s.dayOfWeek] = {
              startTime: s.startTime.slice(0, 5),
              endTime: s.endTime.slice(0, 5),
            };
          }
        }
        setSchedule(newSchedule);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    loadPerson();
    fetch("/api/projects")
      .then((res) => res.json())
      .then((data) =>
        setAllProjects(data.map((p: ProjectOption) => ({ id: p.id, name: p.name })))
      )
      .catch(console.error);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params.id]);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);

    try {
      const res = await fetch(`/api/people/${params.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
        }),
      });

      if (res.ok) {
        loadPerson();
      }
    } catch (error) {
      console.error("Failed to update person:", error);
    } finally {
      setSaving(false);
    }
  }

  async function handleSaveSchedule() {
    setSavingSchedule(true);

    // Build entries only for days that have times filled in
    const entries = schedule
      .map((day, index) => ({
        dayOfWeek: index,
        startTime: day.startTime,
        endTime: day.endTime,
      }))
      .filter((entry) => entry.startTime && entry.endTime);

    try {
      const res = await fetch(`/api/people/${params.id}/schedule`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(entries),
      });

      if (res.ok) {
        loadPerson();
      }
    } catch (error) {
      console.error("Failed to update schedule:", error);
    } finally {
      setSavingSchedule(false);
    }
  }

  async function handleDelete() {
    try {
      const res = await fetch(`/api/people/${params.id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        router.push("/people");
      }
    } catch (error) {
      console.error("Failed to delete person:", error);
    }
  }

  function updateScheduleDay(
    dayIndex: number,
    field: "startTime" | "endTime",
    value: string
  ) {
    setSchedule((prev) =>
      prev.map((day, i) => (i === dayIndex ? { ...day, [field]: value } : day))
    );
  }

  // Responsibility handlers
  function toggleProjectId(
    projectId: string,
    selected: string[],
    setter: (ids: string[]) => void
  ) {
    if (selected.includes(projectId)) {
      setter(selected.filter((id) => id !== projectId));
    } else {
      setter([...selected, projectId]);
    }
  }

  async function handleAddResponsibility() {
    if (!newRespName.trim()) return;
    setAddingResp(true);

    try {
      const res = await fetch("/api/responsibilities", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: newRespName.trim(),
          personId: params.id,
          projectIds: newRespProjectIds,
        }),
      });

      if (res.ok) {
        setNewRespName("");
        setNewRespProjectIds([]);
        loadPerson();
      }
    } catch (error) {
      console.error("Failed to add responsibility:", error);
    } finally {
      setAddingResp(false);
    }
  }

  function startEditResp(resp: Responsibility) {
    setEditingRespId(resp.id);
    setEditRespName(resp.name);
    setEditRespProjectIds(resp.projects.map((p) => p.id));
  }

  function cancelEditResp() {
    setEditingRespId(null);
    setEditRespName("");
    setEditRespProjectIds([]);
  }

  async function handleSaveResp(respId: string) {
    setSavingResp(true);

    try {
      const res = await fetch(`/api/responsibilities/${respId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: editRespName.trim(),
          projectIds: editRespProjectIds,
        }),
      });

      if (res.ok) {
        setEditingRespId(null);
        loadPerson();
      }
    } catch (error) {
      console.error("Failed to update responsibility:", error);
    } finally {
      setSavingResp(false);
    }
  }

  async function handleDeleteResp(respId: string) {
    try {
      const res = await fetch(`/api/responsibilities/${respId}`, {
        method: "DELETE",
      });

      if (res.ok) {
        loadPerson();
      }
    } catch (error) {
      console.error("Failed to delete responsibility:", error);
    }
  }

  if (loading) {
    return <p className="text-muted-foreground">Loading...</p>;
  }

  if (!person) {
    return <p className="text-muted-foreground">Person not found.</p>;
  }

  const currentAssignments = person.currentAssignments;
  const pastAssignments = person.pastAssignments;

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <Link
            href="/people"
            className="text-sm text-muted-foreground hover:text-foreground"
          >
            &larr; Back to People
          </Link>
          <h1 className="text-2xl font-bold">{person.name}</h1>
        </div>

        <Dialog open={deleteOpen} onOpenChange={(open) => setDeleteOpen(open)}>
          <DialogTrigger render={<Button variant="destructive" />}>
            Delete
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Delete Person</DialogTitle>
              <DialogDescription>
                Are you sure you want to delete &quot;{person.name}&quot;? This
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
          <TabsTrigger value="schedule">Schedule</TabsTrigger>
          <TabsTrigger value="projects">Projects</TabsTrigger>
        </TabsList>

        <TabsContent value="details">
          <Card>
            <CardHeader>
              <CardTitle>Edit Person</CardTitle>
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

                <Button type="submit" disabled={saving}>
                  {saving ? "Saving..." : "Save"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="responsibilities">
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Responsibilities</CardTitle>
              </CardHeader>
              <CardContent>
                {person.responsibilities.length === 0 ? (
                  <p className="text-sm text-muted-foreground">
                    No responsibilities yet.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {person.responsibilities.map((resp) =>
                      editingRespId === resp.id ? (
                        <div
                          key={resp.id}
                          className="rounded-md border p-4 space-y-3"
                        >
                          <div className="space-y-2">
                            <Label>Name</Label>
                            <Input
                              value={editRespName}
                              onChange={(e) => setEditRespName(e.target.value)}
                            />
                          </div>
                          <div className="space-y-2">
                            <Label>Linked Projects</Label>
                            <div className="space-y-1 max-h-40 overflow-y-auto">
                              {allProjects.map((proj) => (
                                <label
                                  key={proj.id}
                                  className="flex items-center gap-2 text-sm"
                                >
                                  <input
                                    type="checkbox"
                                    checked={editRespProjectIds.includes(proj.id)}
                                    onChange={() =>
                                      toggleProjectId(
                                        proj.id,
                                        editRespProjectIds,
                                        setEditRespProjectIds
                                      )
                                    }
                                  />
                                  {proj.name}
                                </label>
                              ))}
                            </div>
                          </div>
                          <div className="flex gap-2">
                            <Button
                              size="sm"
                              onClick={() => handleSaveResp(resp.id)}
                              disabled={savingResp}
                            >
                              {savingResp ? "Saving..." : "Save"}
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={cancelEditResp}
                            >
                              Cancel
                            </Button>
                          </div>
                        </div>
                      ) : (
                        <div
                          key={resp.id}
                          className="flex items-center justify-between rounded-md border p-3"
                        >
                          <div className="space-y-1">
                            <span className="font-medium">{resp.name}</span>
                            {resp.projects.length > 0 && (
                              <div className="flex flex-wrap gap-1">
                                {resp.projects.map((proj) => (
                                  <Link
                                    key={proj.id}
                                    href={`/projects/${proj.id}`}
                                    onClick={(e) => e.stopPropagation()}
                                  >
                                    <Badge variant="secondary">
                                      {proj.name}
                                    </Badge>
                                  </Link>
                                ))}
                              </div>
                            )}
                          </div>
                          <div className="flex gap-2">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => startEditResp(resp)}
                            >
                              Edit
                            </Button>
                            <Button
                              size="sm"
                              variant="destructive"
                              onClick={() => handleDeleteResp(resp.id)}
                            >
                              Delete
                            </Button>
                          </div>
                        </div>
                      )
                    )}
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Add Responsibility</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="newRespName">Name</Label>
                    <Input
                      id="newRespName"
                      value={newRespName}
                      onChange={(e) => setNewRespName(e.target.value)}
                      placeholder="e.g. Security, Deployment"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Link to Projects</Label>
                    <div className="space-y-1 max-h-40 overflow-y-auto">
                      {allProjects.map((proj) => (
                        <label
                          key={proj.id}
                          className="flex items-center gap-2 text-sm"
                        >
                          <input
                            type="checkbox"
                            checked={newRespProjectIds.includes(proj.id)}
                            onChange={() =>
                              toggleProjectId(
                                proj.id,
                                newRespProjectIds,
                                setNewRespProjectIds
                              )
                            }
                          />
                          {proj.name}
                        </label>
                      ))}
                    </div>
                  </div>
                  <Button
                    onClick={handleAddResponsibility}
                    disabled={!newRespName.trim() || addingResp}
                  >
                    {addingResp ? "Adding..." : "Add"}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="schedule">
          <Card>
            <CardHeader>
              <CardTitle>Weekly Schedule</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {DAY_LABELS.map((dayLabel, index) => (
                  <div
                    key={dayLabel}
                    className="grid grid-cols-[120px_1fr_1fr] items-center gap-3"
                  >
                    <span className="text-sm font-medium">{dayLabel}</span>
                    <Input
                      type="time"
                      value={schedule[index].startTime}
                      onChange={(e) =>
                        updateScheduleDay(index, "startTime", e.target.value)
                      }
                    />
                    <Input
                      type="time"
                      value={schedule[index].endTime}
                      onChange={(e) =>
                        updateScheduleDay(index, "endTime", e.target.value)
                      }
                    />
                  </div>
                ))}

                <Button
                  onClick={handleSaveSchedule}
                  disabled={savingSchedule}
                  className="mt-2"
                >
                  {savingSchedule ? "Saving..." : "Save Schedule"}
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="projects">
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Current Projects</CardTitle>
              </CardHeader>
              <CardContent>
                {currentAssignments.length === 0 ? (
                  <p className="text-sm text-muted-foreground">
                    No current project assignments.
                  </p>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Project</TableHead>
                        <TableHead>Role</TableHead>
                        <TableHead>Assigned</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {currentAssignments.map((a) => (
                        <TableRow key={a.id}>
                          <TableCell>
                            <Link
                              href={`/projects/${a.project.id}`}
                              className="font-medium hover:underline"
                            >
                              {a.project.name}
                            </Link>
                          </TableCell>
                          <TableCell>{a.role ?? "-"}</TableCell>
                          <TableCell>
                            {new Date(a.assignedAt).toLocaleDateString()}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                )}
              </CardContent>
            </Card>

            {pastAssignments.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Past Projects</CardTitle>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Project</TableHead>
                        <TableHead>Role</TableHead>
                        <TableHead>Assigned</TableHead>
                        <TableHead>Unassigned</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {pastAssignments.map((a) => (
                        <TableRow key={a.id}>
                          <TableCell>
                            <Link
                              href={`/projects/${a.project.id}`}
                              className="font-medium hover:underline"
                            >
                              {a.project.name}
                            </Link>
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
            )}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
