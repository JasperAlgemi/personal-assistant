import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { projects, projectAssignments, people, responsibilityProjects, responsibilities } from "@/db/schema";
import { eq, and, isNull, isNotNull } from "drizzle-orm";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const project = await db.query.projects.findFirst({
      where: eq(projects.id, id),
    });

    if (!project) {
      return NextResponse.json({ error: "Project not found" }, { status: 404 });
    }

    const currentAssignments = await db
      .select({
        id: projectAssignments.id,
        role: projectAssignments.role,
        assignedAt: projectAssignments.assignedAt,
        person: {
          id: people.id,
          name: people.name,
        },
      })
      .from(projectAssignments)
      .innerJoin(people, eq(projectAssignments.personId, people.id))
      .where(
        and(
          eq(projectAssignments.projectId, id),
          isNull(projectAssignments.unassignedAt)
        )
      );

    const pastAssignments = await db
      .select({
        id: projectAssignments.id,
        role: projectAssignments.role,
        assignedAt: projectAssignments.assignedAt,
        unassignedAt: projectAssignments.unassignedAt,
        person: {
          id: people.id,
          name: people.name,
        },
      })
      .from(projectAssignments)
      .innerJoin(people, eq(projectAssignments.personId, people.id))
      .where(
        and(
          eq(projectAssignments.projectId, id),
          isNotNull(projectAssignments.unassignedAt)
        )
      );

    // Fetch responsibilities linked to this project via responsibility_projects
    const linkedResponsibilities = await db
      .select({
        id: responsibilities.id,
        name: responsibilities.name,
        person: {
          id: people.id,
          name: people.name,
        },
      })
      .from(responsibilityProjects)
      .innerJoin(responsibilities, eq(responsibilityProjects.responsibilityId, responsibilities.id))
      .innerJoin(people, eq(responsibilities.personId, people.id))
      .where(eq(responsibilityProjects.projectId, id));

    return NextResponse.json({
      ...project,
      currentAssignments,
      pastAssignments,
      responsibilities: linkedResponsibilities,
    });
  } catch (error) {
    console.error("Error fetching project:", error);
    return NextResponse.json({ error: "Failed to fetch project" }, { status: 500 });
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { name, priority, deadline, deliverables, workload, notes, status } = body;

    const [updated] = await db
      .update(projects)
      .set({
        ...(name !== undefined && { name }),
        ...(priority !== undefined && { priority }),
        ...(deadline !== undefined && { deadline }),
        ...(deliverables !== undefined && { deliverables }),
        ...(workload !== undefined && { workload }),
        ...(notes !== undefined && { notes }),
        ...(status !== undefined && { status }),
        updatedAt: new Date(),
      })
      .where(eq(projects.id, id))
      .returning();

    if (!updated) {
      return NextResponse.json({ error: "Project not found" }, { status: 404 });
    }

    return NextResponse.json(updated);
  } catch (error) {
    console.error("Error updating project:", error);
    return NextResponse.json({ error: "Failed to update project" }, { status: 500 });
  }
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const [deleted] = await db
      .delete(projects)
      .where(eq(projects.id, id))
      .returning();

    if (!deleted) {
      return NextResponse.json({ error: "Project not found" }, { status: 404 });
    }

    return NextResponse.json({ message: "Project deleted" });
  } catch (error) {
    console.error("Error deleting project:", error);
    return NextResponse.json({ error: "Failed to delete project" }, { status: 500 });
  }
}
