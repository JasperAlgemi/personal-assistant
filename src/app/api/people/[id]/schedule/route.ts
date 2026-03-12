import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { peopleSchedule, people } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: personId } = await params;

    // Verify person exists
    const person = await db.query.people.findFirst({
      where: eq(people.id, personId),
    });

    if (!person) {
      return NextResponse.json({ error: "Person not found" }, { status: 404 });
    }

    const body = await request.json();

    if (!Array.isArray(body)) {
      return NextResponse.json(
        { error: "Body must be an array of schedule entries" },
        { status: 400 }
      );
    }

    // Validate entries
    for (const entry of body) {
      if (entry.dayOfWeek === undefined || !entry.startTime || !entry.endTime) {
        return NextResponse.json(
          { error: "Each entry must have dayOfWeek, startTime, and endTime" },
          { status: 400 }
        );
      }
    }

    // Replace entire schedule in a transaction
    const newSchedules = await db.transaction(async (tx) => {
      // Delete all existing schedule entries
      await tx
        .delete(peopleSchedule)
        .where(eq(peopleSchedule.personId, personId));

      if (body.length === 0) {
        return [];
      }

      // Insert new entries
      const inserted = await tx
        .insert(peopleSchedule)
        .values(
          body.map((entry: { dayOfWeek: number; startTime: string; endTime: string }) => ({
            personId,
            dayOfWeek: entry.dayOfWeek,
            startTime: entry.startTime,
            endTime: entry.endTime,
          }))
        )
        .returning();

      return inserted;
    });

    // Update person's updatedAt
    await db
      .update(people)
      .set({ updatedAt: new Date() })
      .where(eq(people.id, personId));

    return NextResponse.json(newSchedules);
  } catch (error) {
    console.error("Error updating schedule:", error);
    return NextResponse.json({ error: "Failed to update schedule" }, { status: 500 });
  }
}
