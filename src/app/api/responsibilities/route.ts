import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { responsibilities, responsibilityProjects, people, projects } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function GET() {
  try {
    const allResponsibilities = await db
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
      .orderBy(responsibilities.name);

    const result = await Promise.all(
      allResponsibilities.map(async (resp) => {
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

    return NextResponse.json(result);
  } catch (error) {
    console.error("Error listing responsibilities:", error);
    return NextResponse.json({ error: "Failed to list responsibilities" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, personId, projectIds } = body;

    if (!name) {
      return NextResponse.json({ error: "Name is required" }, { status: 400 });
    }
    if (!personId) {
      return NextResponse.json({ error: "personId is required" }, { status: 400 });
    }

    const [responsibility] = await db
      .insert(responsibilities)
      .values({ name, personId })
      .returning();

    if (projectIds && projectIds.length > 0) {
      await db.insert(responsibilityProjects).values(
        projectIds.map((projectId: string) => ({
          responsibilityId: responsibility.id,
          projectId,
        }))
      );
    }

    // Fetch the full responsibility with person and projects
    const person = await db
      .select({ id: people.id, name: people.name })
      .from(people)
      .where(eq(people.id, responsibility.personId))
      .then((rows) => rows[0]);

    const linkedProjects = await db
      .select({ id: projects.id, name: projects.name })
      .from(responsibilityProjects)
      .innerJoin(projects, eq(responsibilityProjects.projectId, projects.id))
      .where(eq(responsibilityProjects.responsibilityId, responsibility.id));

    return NextResponse.json(
      { ...responsibility, person, projects: linkedProjects },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error creating responsibility:", error);
    return NextResponse.json({ error: "Failed to create responsibility" }, { status: 500 });
  }
}
