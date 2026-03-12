import {
  pgTable,
  uuid,
  text,
  timestamp,
  integer,
  date,
  time,
} from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";

export const people = pgTable("people", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: text("name").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const peopleRelations = relations(people, ({ many }) => ({
  schedules: many(peopleSchedule),
  assignments: many(projectAssignments),
  responsibilities: many(responsibilities),
}));

export const peopleSchedule = pgTable("people_schedule", {
  id: uuid("id").defaultRandom().primaryKey(),
  personId: uuid("person_id")
    .notNull()
    .references(() => people.id, { onDelete: "cascade" }),
  dayOfWeek: integer("day_of_week").notNull(), // 0=Mon..4=Fri
  startTime: time("start_time").notNull(),
  endTime: time("end_time").notNull(),
});

export const peopleScheduleRelations = relations(peopleSchedule, ({ one }) => ({
  person: one(people, {
    fields: [peopleSchedule.personId],
    references: [people.id],
  }),
}));

export const projects = pgTable("projects", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: text("name").notNull(),
  priority: text("priority", {
    enum: ["low", "medium", "high", "critical"],
  })
    .default("medium")
    .notNull(),
  deadline: date("deadline"),
  deliverables: text("deliverables"),
  workload: integer("workload"),
  notes: text("notes"),
  status: text("status", {
    enum: ["active", "completed", "archived"],
  })
    .default("active")
    .notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const projectsRelations = relations(projects, ({ many }) => ({
  assignments: many(projectAssignments),
  responsibilityProjects: many(responsibilityProjects),
}));

export const projectAssignments = pgTable("project_assignments", {
  id: uuid("id").defaultRandom().primaryKey(),
  projectId: uuid("project_id")
    .notNull()
    .references(() => projects.id, { onDelete: "cascade" }),
  personId: uuid("person_id")
    .notNull()
    .references(() => people.id, { onDelete: "cascade" }),
  role: text("role"),
  assignedAt: timestamp("assigned_at").defaultNow().notNull(),
  unassignedAt: timestamp("unassigned_at"),
});

export const projectAssignmentsRelations = relations(
  projectAssignments,
  ({ one }) => ({
    project: one(projects, {
      fields: [projectAssignments.projectId],
      references: [projects.id],
    }),
    person: one(people, {
      fields: [projectAssignments.personId],
      references: [people.id],
    }),
  })
);

// Responsibility: belongs to exactly one person, linked to one or more projects
export const responsibilities = pgTable("responsibilities", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: text("name").notNull(),
  personId: uuid("person_id")
    .notNull()
    .references(() => people.id, { onDelete: "cascade" }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const responsibilitiesRelations = relations(
  responsibilities,
  ({ one, many }) => ({
    person: one(people, {
      fields: [responsibilities.personId],
      references: [people.id],
    }),
    responsibilityProjects: many(responsibilityProjects),
  })
);

export const responsibilityProjects = pgTable("responsibility_projects", {
  id: uuid("id").defaultRandom().primaryKey(),
  responsibilityId: uuid("responsibility_id")
    .notNull()
    .references(() => responsibilities.id, { onDelete: "cascade" }),
  projectId: uuid("project_id")
    .notNull()
    .references(() => projects.id, { onDelete: "cascade" }),
});

export const responsibilityProjectsRelations = relations(
  responsibilityProjects,
  ({ one }) => ({
    responsibility: one(responsibilities, {
      fields: [responsibilityProjects.responsibilityId],
      references: [responsibilities.id],
    }),
    project: one(projects, {
      fields: [responsibilityProjects.projectId],
      references: [projects.id],
    }),
  })
);
