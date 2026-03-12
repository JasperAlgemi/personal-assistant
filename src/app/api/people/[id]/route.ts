import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { people, peopleSchedule, projectAssignments, projects, responsibilities, responsibilityProjects } from "@/db/schema";
import { eq, and, isNull, isNotNull } from "drizzle-orm";


export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const person = await db.query.people.findFirst({
      where: eq(people.id, id),
    });

    if (!person) {
      return NextResponse.json({ error: "Person not found" }, { status: 404 });
    }

    const schedules = await db
      .select()
      .from(peopleSchedule)
      .where(eq(peopleSchedule.personId, id))
      .orderBy(peopleSchedule.dayOfWeek, peopleSchedule.startTime);

    const currentAssignments = await db
      .select({
        id: projectAssignments.id,
        role: projectAssignments.role,
        assignedAt: projectAssignments.assignedAt,
        project: {
          id: projects.id,
          name: projects.name,
          priority: projects.priority,
          status: projects.status,
          workload: projects.workload,
        },
      })
      .from(projectAssignments)
      .innerJoin(projects, eq(projectAssignments.projectId, projects.id))
      .where(
        and(
          eq(projectAssignments.personId, id),
          isNull(projectAssignments.unassignedAt)
        )
      );

    const pastAssignments = await db
      .select({
        id: projectAssignments.id,
        role: projectAssignments.role,
        assignedAt: projectAssignments.assignedAt,
        unassignedAt: projectAssignments.unassignedAt,
        project: {
          id: projects.id,
          name: projects.name,
          priority: projects.priority,
          status: projects.status,
          workload: projects.workload,
        },
      })
      .from(projectAssignments)
      .innerJoin(projects, eq(projectAssignments.projectId, projects.id))
      .where(
        and(
          eq(projectAssignments.personId, id),
          isNotNull(projectAssignments.unassignedAt)
        )
      );

    // Fetch responsibilities with linked projects
    const personResponsibilities = await db
      .select({
        id: responsibilities.id,
        name: responsibilities.name,
      })
      .from(responsibilities)
      .where(eq(responsibilities.personId, id));

    const responsibilitiesWithProjects = await Promise.all(
      personResponsibilities.map(async (resp) => {
        const linkedProjects = await db
          .select({
            id: projects.id,
            name: projects.name,
          })
          .from(responsibilityProjects)
          .innerJoin(projects, eq(responsibilityProjects.projectId, projects.id))
          .where(eq(responsibilityProjects.responsibilityId, resp.id));
        return { ...resp, projects: linkedProjects };
      })
    );

    return NextResponse.json({
      ...person,
      schedules,
      currentAssignments,
      pastAssignments,
      responsibilities: responsibilitiesWithProjects,
    });
  } catch (error) {
    console.error("Error fetching person:", error);
    return NextResponse.json({ error: "Failed to fetch person" }, { status: 500 });
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { name } = body;

    const [updated] = await db
      .update(people)
      .set({
        ...(name !== undefined && { name }),
        updatedAt: new Date(),
      })
      .where(eq(people.id, id))
      .returning();

    if (!updated) {
      return NextResponse.json({ error: "Person not found" }, { status: 404 });
    }

    return NextResponse.json(updated);
  } catch (error) {
    console.error("Error updating person:", error);
    return NextResponse.json({ error: "Failed to update person" }, { status: 500 });
  }
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const [deleted] = await db
      .delete(people)
      .where(eq(people.id, id))
      .returning();

    if (!deleted) {
      return NextResponse.json({ error: "Person not found" }, { status: 404 });
    }

    return NextResponse.json({ message: "Person deleted" });
  } catch (error) {
    console.error("Error deleting person:", error);
    return NextResponse.json({ error: "Failed to delete person" }, { status: 500 });
  }
}
