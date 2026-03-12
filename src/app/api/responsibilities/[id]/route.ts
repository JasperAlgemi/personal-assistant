import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { responsibilities, responsibilityProjects, people, projects } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const resp = await db
      .select({
        id: responsibilities.id,
        name: responsibilities.name,
        createdAt: responsibilities.createdAt,
        person: {
          id: people.id,
          name: people.name,
        },
      })
      .from(responsibilities)
      .innerJoin(people, eq(responsibilities.personId, people.id))
      .where(eq(responsibilities.id, id))
      .then((rows) => rows[0]);

    if (!resp) {
      return NextResponse.json({ error: "Responsibility not found" }, { status: 404 });
    }

    const linkedProjects = await db
      .select({
        id: projects.id,
        name: projects.name,
      })
      .from(responsibilityProjects)
      .innerJoin(projects, eq(responsibilityProjects.projectId, projects.id))
      .where(eq(responsibilityProjects.responsibilityId, id));

    return NextResponse.json({ ...resp, projects: linkedProjects });
  } catch (error) {
    console.error("Error fetching responsibility:", error);
    return NextResponse.json({ error: "Failed to fetch responsibility" }, { status: 500 });
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { name, projectIds } = body;

    // Update the responsibility name if provided
    const [updated] = await db
      .update(responsibilities)
      .set({
        ...(name !== undefined && { name }),
      })
      .where(eq(responsibilities.id, id))
      .returning();

    if (!updated) {
      return NextResponse.json({ error: "Responsibility not found" }, { status: 404 });
    }

    // Replace project links if projectIds is provided
    if (projectIds !== undefined) {
      await db
        .delete(responsibilityProjects)
        .where(eq(responsibilityProjects.responsibilityId, id));

      if (projectIds.length > 0) {
        await db.insert(responsibilityProjects).values(
          projectIds.map((projectId: string) => ({
            responsibilityId: id,
            projectId,
          }))
        );
      }
    }

    // Fetch full response with person and projects
    const person = await db
      .select({ id: people.id, name: people.name })
      .from(people)
      .where(eq(people.id, updated.personId))
      .then((rows) => rows[0]);

    const linkedProjects = await db
      .select({ id: projects.id, name: projects.name })
      .from(responsibilityProjects)
      .innerJoin(projects, eq(responsibilityProjects.projectId, projects.id))
      .where(eq(responsibilityProjects.responsibilityId, id));

    return NextResponse.json({ ...updated, person, projects: linkedProjects });
  } catch (error) {
    console.error("Error updating responsibility:", error);
    return NextResponse.json({ error: "Failed to update responsibility" }, { status: 500 });
  }
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const [deleted] = await db
      .delete(responsibilities)
      .where(eq(responsibilities.id, id))
      .returning();

    if (!deleted) {
      return NextResponse.json({ error: "Responsibility not found" }, { status: 404 });
    }

    return NextResponse.json({ message: "Responsibility deleted" });
  } catch (error) {
    console.error("Error deleting responsibility:", error);
    return NextResponse.json({ error: "Failed to delete responsibility" }, { status: 500 });
  }
}
