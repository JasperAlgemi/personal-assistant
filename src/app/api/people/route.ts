import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { people, projectAssignments, projects, responsibilities } from "@/db/schema";
import { eq, and, isNull, sql } from "drizzle-orm";

export async function GET() {
  try {
    const assignmentStatsSq = db
      .select({
        personId: projectAssignments.personId,
        projectCount: sql<number>`count(*)`.as("project_count"),
        totalWorkload: sql<number>`coalesce(sum(${projects.workload}), 0)`.as("total_workload"),
      })
      .from(projectAssignments)
      .innerJoin(projects, eq(projectAssignments.projectId, projects.id))
      .where(isNull(projectAssignments.unassignedAt))
      .groupBy(projectAssignments.personId)
      .as("assignment_stats");

    const responsibilityCountSq = db
      .select({
        personId: responsibilities.personId,
        count: sql<number>`count(*)`.as("resp_count"),
        names: sql<string>`string_agg(${responsibilities.name}, ', ')`.as("resp_names"),
      })
      .from(responsibilities)
      .groupBy(responsibilities.personId)
      .as("responsibility_count");

    const result = await db
      .select({
        id: people.id,
        name: people.name,
        createdAt: people.createdAt,
        updatedAt: people.updatedAt,
        currentProjectCount: sql<number>`coalesce(${assignmentStatsSq.projectCount}, 0)`.mapWith(Number),
        totalWorkload: sql<number>`coalesce(${assignmentStatsSq.totalWorkload}, 0)`.mapWith(Number),
        responsibilityCount: sql<number>`coalesce(${responsibilityCountSq.count}, 0)`.mapWith(Number),
        responsibilityNames: sql<string | null>`${responsibilityCountSq.names}`,
      })
      .from(people)
      .leftJoin(assignmentStatsSq, eq(people.id, assignmentStatsSq.personId))
      .leftJoin(responsibilityCountSq, eq(people.id, responsibilityCountSq.personId))
      .orderBy(people.name);

    return NextResponse.json(result);
  } catch (error) {
    console.error("Error listing people:", error);
    return NextResponse.json({ error: "Failed to list people" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name } = body;

    if (!name) {
      return NextResponse.json({ error: "Name is required" }, { status: 400 });
    }

    const [person] = await db
      .insert(people)
      .values({
        name,
      })
      .returning();

    return NextResponse.json(person, { status: 201 });
  } catch (error) {
    console.error("Error creating person:", error);
    return NextResponse.json({ error: "Failed to create person" }, { status: 500 });
  }
}
