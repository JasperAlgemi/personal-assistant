import { Pool } from "pg";
import { drizzle } from "drizzle-orm/node-postgres";
import * as schema from "./schema";

async function seed() {
  const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
  });
  const db = drizzle(pool, { schema });

  console.log("Seeding database...");

  // Create people
  const [alice] = await db
    .insert(schema.people)
    .values({ name: "Alice Chen" })
    .returning();

  const [bob] = await db
    .insert(schema.people)
    .values({ name: "Bob Martinez" })
    .returning();

  const [carol] = await db
    .insert(schema.people)
    .values({ name: "Carol Williams" })
    .returning();

  // Create schedules (Mon-Fri 9-17 for Alice and Bob)
  for (const person of [alice, bob]) {
    for (let day = 0; day < 5; day++) {
      await db.insert(schema.peopleSchedule).values({
        personId: person.id,
        dayOfWeek: day,
        startTime: "09:00",
        endTime: "17:00",
      });
    }
  }

  // Carol: Mon-Thu 9-17, Fri 9-13
  for (let day = 0; day < 4; day++) {
    await db.insert(schema.peopleSchedule).values({
      personId: carol.id,
      dayOfWeek: day,
      startTime: "09:00",
      endTime: "17:00",
    });
  }
  await db.insert(schema.peopleSchedule).values({
    personId: carol.id,
    dayOfWeek: 4,
    startTime: "09:00",
    endTime: "13:00",
  });

  // Create projects
  const [dashboard] = await db
    .insert(schema.projects)
    .values({
      name: "Dashboard Redesign",
      priority: "high",
      deadline: "2026-04-15",
      deliverables: "New dashboard layout, updated charts, mobile responsive design",
      workload: 40,
      notes: "Client requested modern look with dark mode support",
      status: "active",
    })
    .returning();

  const [api] = await db
    .insert(schema.projects)
    .values({
      name: "API v2 Migration",
      priority: "critical",
      deadline: "2026-03-31",
      deliverables: "RESTful API v2, migration guide, deprecation plan for v1",
      workload: 60,
      notes: "Breaking changes need careful communication to partners",
      status: "active",
    })
    .returning();

  const [docs] = await db
    .insert(schema.projects)
    .values({
      name: "Documentation Update",
      priority: "low",
      deadline: null,
      deliverables: "Updated API docs, developer guides, onboarding materials",
      workload: 15,
      status: "active",
    })
    .returning();

  const [legacy] = await db
    .insert(schema.projects)
    .values({
      name: "Legacy System Decommission",
      priority: "medium",
      deliverables: "Data migration, system shutdown plan",
      workload: 25,
      status: "completed",
    })
    .returning();

  // Create assignments
  await db.insert(schema.projectAssignments).values([
    { projectId: dashboard.id, personId: alice.id, role: "Lead Developer" },
    { projectId: dashboard.id, personId: carol.id, role: "Project Manager" },
    { projectId: api.id, personId: bob.id, role: "Lead Developer" },
    { projectId: api.id, personId: carol.id, role: "Project Manager" },
    { projectId: docs.id, personId: alice.id, role: "Contributor" },
  ]);

  // Add a historical assignment
  await db.insert(schema.projectAssignments).values({
    projectId: legacy.id,
    personId: bob.id,
    role: "Developer",
    assignedAt: new Date("2025-06-01"),
    unassignedAt: new Date("2026-01-15"),
  });

  // Create responsibilities
  const [secResp] = await db
    .insert(schema.responsibilities)
    .values({ name: "Security", personId: bob.id })
    .returning();

  const [deployResp] = await db
    .insert(schema.responsibilities)
    .values({ name: "Deployment", personId: alice.id })
    .returning();

  const [stakeholderResp] = await db
    .insert(schema.responsibilities)
    .values({ name: "Stakeholder Communication", personId: carol.id })
    .returning();

  const [uiResp] = await db
    .insert(schema.responsibilities)
    .values({ name: "UI/UX Reviews", personId: alice.id })
    .returning();

  // Link responsibilities to projects
  await db.insert(schema.responsibilityProjects).values([
    { responsibilityId: secResp.id, projectId: api.id },
    { responsibilityId: secResp.id, projectId: dashboard.id },
    { responsibilityId: deployResp.id, projectId: dashboard.id },
    { responsibilityId: deployResp.id, projectId: api.id },
    { responsibilityId: stakeholderResp.id, projectId: dashboard.id },
    { responsibilityId: stakeholderResp.id, projectId: api.id },
    { responsibilityId: stakeholderResp.id, projectId: docs.id },
    { responsibilityId: uiResp.id, projectId: dashboard.id },
  ]);

  console.log("Seed complete!");
  await pool.end();
}

seed().catch(console.error);
