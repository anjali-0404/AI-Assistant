import { pgTable, text, serial, integer, jsonb, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
import { users } from "./models/auth";

export * from "./models/auth";

export const analyses = pgTable("analyses", {
  id: serial("id").primaryKey(),
  userId: text("user_id").references(() => users.id),
  originalText: text("original_text").notNull(),
  biasScore: integer("bias_score").notNull(),
  detectedBiases: jsonb("detected_biases").notNull(), // Array of { type, explanation, highlight, affectedGroup }
  rewrittenVersions: jsonb("rewritten_versions").notNull(), // { neutral, inclusive, professional }
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertAnalysisSchema = createInsertSchema(analyses).omit({
  id: true,
  createdAt: true,
});

export type Analysis = typeof analyses.$inferSelect;
export type InsertAnalysis = z.infer<typeof insertAnalysisSchema>;

// Types for JSON fields
export type DetectedBias = {
  type: string;
  explanation: string;
  affectedGroup?: string;
  highlight?: string; // The phrase in the text
};

export type Rewrites = {
  neutral: string;
  inclusive: string;
  professional: string;
};
