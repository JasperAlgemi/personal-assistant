import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { projects, projectAssignments } from "@/db/schema";
import { eq, and, isNull, sql } from "drizzle-orm";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl;
    const status = searchParams.get("status");
    const priority = searchParams.get("priority");

    const conditions = [];
    if (status) {
      conditions.push(eq(projects.status, status as "active" | "completed" | "archived"));
    }
    if (priority) {
      conditions.push(eq(projects.priority, priority as "low" | "medium" | "high" | "critical"));
    }

    const assignmentCountSq = db
      .select({
        projectId: projectAssignments.projectId,
        count: sql<number>`count(*)`.as("count"),
      })
      .from(projectAssignments)
      .where(isNull(projectAssignments.unassignedAt))
      .groupBy(projectAssignments.projectId)
      .as("assignment_count");

    const result = await db
      .select({
        id: projects.id,
        name: projects.name,
        priority: projects.priority,
        deadline: projects.deadline,
        deliverables: projects.deliverables,
        workload: projects.workload,
        notes: projects.notes,
        status: projects.status,
        createdAt: projects.createdAt,
        updatedAt: projects.updatedAt,
        currentAssignmentCount: sql<number>`coalesce(${assignmentCountSq.count}, 0)`.mapWith(Number),
      })
      .from(projects)
      .leftJoin(assignmentCountSq, eq(projects.id, assignmentCountSq.projectId))
      .where(conditions.length > 0 ? and(...conditions) : undefined)
      .orderBy(projects.createdAt);

    return NextResponse.json(result);
  } catch (error) {
    console.error("Error listing projects:", error);
    return NextResponse.json({ error: "Failed to list projects" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, priority, deadline, deliverables, workload, notes, status } = body;

    if (!name) {
      return NextResponse.json({ error: "Name is required" }, { status: 400 });
    }

    const [project] = await db
      .insert(projects)
      .values({
        name,
        priority,
        deadline,
        deliverables,
        workload,
        notes,
        status,
      })
      .returning();

    return NextResponse.json(project, { status: 201 });
  } catch (error) {
    console.error("Error creating project:", error);
    return NextResponse.json({ error: "Failed to create project" }, { status: 500 });
  }
}
