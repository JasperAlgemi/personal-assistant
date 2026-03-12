import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { projectAssignments } from "@/db/schema";
import { eq, and, isNull } from "drizzle-orm";

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: projectId } = await params;
    const body = await request.json();
    const { personId, role } = body;

    if (!personId) {
      return NextResponse.json({ error: "personId is required" }, { status: 400 });
    }

    // Check if already actively assigned
    const existing = await db.query.projectAssignments.findFirst({
      where: and(
        eq(projectAssignments.projectId, projectId),
        eq(projectAssignments.personId, personId),
        isNull(projectAssignments.unassignedAt)
      ),
    });

    if (existing) {
      return NextResponse.json(
        { error: "Person is already assigned to this project" },
        { status: 409 }
      );
    }

    const [assignment] = await db
      .insert(projectAssignments)
      .values({
        projectId,
        personId,
        role,
      })
      .returning();

    return NextResponse.json(assignment, { status: 201 });
  } catch (error) {
    console.error("Error assigning person:", error);
    return NextResponse.json({ error: "Failed to assign person" }, { status: 500 });
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: projectId } = await params;
    const body = await request.json();
    const { personId } = body;

    if (!personId) {
      return NextResponse.json({ error: "personId is required" }, { status: 400 });
    }

    const [updated] = await db
      .update(projectAssignments)
      .set({ unassignedAt: new Date() })
      .where(
        and(
          eq(projectAssignments.projectId, projectId),
          eq(projectAssignments.personId, personId),
          isNull(projectAssignments.unassignedAt)
        )
      )
      .returning();

    if (!updated) {
      return NextResponse.json(
        { error: "Active assignment not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ message: "Person unassigned", assignment: updated });
  } catch (error) {
    console.error("Error unassigning person:", error);
    return NextResponse.json({ error: "Failed to unassign person" }, { status: 500 });
  }
}
