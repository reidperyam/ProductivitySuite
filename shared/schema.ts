import { z } from "zod";

export const taskSchema = z.object({
  id: z.string(),
  text: z.string(),
  completed: z.boolean(),
  createdAt: z.date(),
  order: z.number(),
});

export const timerSettingsSchema = z.object({
  focusDuration: z.number().min(1).max(120),
  breakDuration: z.number().min(1).max(60),
  autoSwitchSessions: z.boolean(),
});

export const ambientSoundSchema = z.object({
  id: z.string(),
  name: z.string(),
  icon: z.string(),
  color: z.string(),
  active: z.boolean(),
});

export const userPreferencesSchema = z.object({
  theme: z.enum(['light', 'dark']),
  timerSettings: timerSettingsSchema,
  masterVolume: z.number().min(0).max(100),
  ambientSounds: z.array(ambientSoundSchema),
  notes: z.string(),
});

export type Task = z.infer<typeof taskSchema>;
export type TimerSettings = z.infer<typeof timerSettingsSchema>;
export type AmbientSound = z.infer<typeof ambientSoundSchema>;
export type UserPreferences = z.infer<typeof userPreferencesSchema>;

export const insertTaskSchema = taskSchema.omit({ id: true, createdAt: true, order: true });
export type InsertTask = z.infer<typeof insertTaskSchema>;
