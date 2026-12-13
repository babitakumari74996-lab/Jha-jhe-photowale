import { pgTable, uuid, varchar, text, timestamp, jsonb } from "drizzle-orm/pg-core";

export const enquiries = pgTable("enquiries", {
  id: uuid("id").defaultRandom().primaryKey(),
  reference: varchar("reference", { length: 32 }).notNull().unique(),
  submissionKey: varchar("submission_key", { length: 64 }).notNull().unique(),
  fullName: varchar("full_name", { length: 120 }).notNull(),
  phone: varchar("phone", { length: 24 }).notNull(),
  email: varchar("email", { length: 254 }),
  eventType: varchar("event_type", { length: 80 }).notNull(),
  eventDate: varchar("event_date", { length: 10 }),
  eventLocation: varchar("event_location", { length: 300 }).notNull(),
  selectedServices: jsonb("selected_services").$type<string[]>().notNull().default([]),
  selectedPackages: jsonb("selected_packages").$type<string[]>().notNull().default([]),
  customization: jsonb("customization").$type<Record<string, string[]>>().notNull().default({}),
  preferredPackage: varchar("preferred_package", { length: 160 }),
  requirements: text("requirements"),
  status: varchar("status", { length: 30 }).notNull().default("new"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});
