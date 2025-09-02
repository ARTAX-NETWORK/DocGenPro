import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, integer, boolean, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  email: text("email").notNull().unique(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const projects = pgTable("projects", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  description: text("description"),
  userId: varchar("user_id").notNull(),
  status: text("status").notNull().default("draft"), // draft, published, archived
  type: text("type").notNull(), // particles, shader, animation, transition
  jsCode: text("js_code"),
  cssCode: text("css_code"),
  htmlCode: text("html_code"),
  metadata: jsonb("metadata").$type<{
    performance?: { fps: number; complexity: string; compatibility: string };
    params?: Record<string, { type: string; description: string }>;
    tags?: string[];
  }>(),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const documentation = pgTable("documentation", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  projectId: varchar("project_id").notNull(),
  title: text("title").notNull(),
  content: text("content").notNull(),
  format: text("format").notNull(), // pdf, html, markdown
  aiAnalysis: jsonb("ai_analysis").$type<{
    complexity: string;
    patterns: string[];
    optimization: string[];
    compatibility: string[];
  }>(),
  downloadCount: integer("download_count").default(0),
  createdAt: timestamp("created_at").defaultNow(),
});

export const analytics = pgTable("analytics", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  projectId: varchar("project_id"),
  event: text("event").notNull(), // view, download, edit, publish
  metadata: jsonb("metadata"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Insert schemas
export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
  email: true,
});

export const insertProjectSchema = createInsertSchema(projects).pick({
  name: true,
  description: true,
  type: true,
  jsCode: true,
  cssCode: true,
  htmlCode: true,
  metadata: true,
}).extend({
  name: z.string().min(1, "Le nom du projet est requis"),
  type: z.enum(["particles", "shader", "animation", "transition"]),
});

export const insertDocumentationSchema = createInsertSchema(documentation).pick({
  projectId: true,
  title: true,
  content: true,
  format: true,
  aiAnalysis: true,
});

// Types
export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export type InsertProject = z.infer<typeof insertProjectSchema>;
export type Project = typeof projects.$inferSelect;

export type InsertDocumentation = z.infer<typeof insertDocumentationSchema>;
export type Documentation = typeof documentation.$inferSelect;

export type Analytics = typeof analytics.$inferSelect;
