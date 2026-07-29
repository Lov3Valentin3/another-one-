import {
  pgTable,
  serial,
  text,
  integer,
  boolean,
  timestamp,
  varchar,
  jsonb,
} from "drizzle-orm/pg-core";
export const parents = pgTable("parents", {
  id: serial("id").primaryKey(),
  email: varchar("email", { length: 255 }).notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  firstName: varchar("first_name", { length: 100 }).notNull(),
  lastName: varchar("last_name", { length: 100 }).notNull(),
  subscriptionPlan: varchar("subscription_plan", { length: 50 }).default("free"),
  responseMode: varchar("response_mode", { length: 20 }).default("ai"),
  conversationsPaused: boolean("conversations_paused").default(false),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});
export const children = pgTable("children", {
  id: serial("id").primaryKey(),
  parentId: integer("parent_id").references(() => parents.id).notNull(),
  firstName: varchar("first_name", { length: 100 }).notNull(),
  age: integer("age").notNull(),
  favoriteColor: varchar("favorite_color", { length: 50 }),
  favoriteActivity: varchar("favorite_activity", { length: 255 }),
  elfId: integer("elf_id").references(() => elves.id),
  birthday: varchar("birthday", { length: 10 }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
export const elves = pgTable("elves", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 100 }).notNull().unique(),
  gender: varchar("gender", { length: 10 }).notNull(),
  bio: text("bio").notNull(),
  personality: text("personality").notNull(),
  hobbies: text("hobbies").notNull(),
  favoriteJob: varchar("favorite_job", { length: 255 }).notNull(),
  favoriteTreats: varchar("favorite_treats", { length: 255 }).notNull(),
  funFacts: text("fun_facts").notNull(),
  avatarEmoji: varchar("avatar_emoji", { length: 10 }).notNull(),
  avatarBg: varchar("avatar_bg", { length: 7 }).notNull(),
});
export const letters = pgTable("letters", {
  id: serial("id").primaryKey(),
  childId: integer("child_id").references(() => children.id).notNull(),
  elfId: integer("elf_id").references(() => elves.id).notNull(),
  content: text("content").notNull(),
  fromType: varchar("from_type", { length: 10 }).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
export const videos = pgTable("videos", {
  id: serial("id").primaryKey(),
  childId: integer("child_id").references(() => children.id),
  elfId: integer("elf_id").references(() => elves.id).notNull(),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description").notNull(),
  thumbnailEmoji: varchar("thumbnail_emoji", { length: 10 }).notNull(),
  isPremium: boolean("is_premium").default(false),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
export const certificates = pgTable("certificates", {
  id: serial("id").primaryKey(),
  childId: integer("child_id").references(() => children.id).notNull(),
  type: varchar("type", { length: 100 }).notNull(),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description").notNull(),
  unlocked: boolean("unlocked").default(false),
  isPremium: boolean("is_premium").default(false),
  unlockedAt: timestamp("unlocked_at"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
export const achievements = pgTable("achievements", {
  id: serial("id").primaryKey(),
  childId: integer("child_id").references(() => children.id).notNull(),
  name: varchar("name", { length: 100 }).notNull(),
  description: text("description").notNull(),
  icon: varchar("icon", { length: 10 }).notNull(),
  unlockedAt: timestamp("unlocked_at").defaultNow().notNull(),
});
export const subscriptions = pgTable("subscriptions", {
  id: serial("id").primaryKey(),
  parentId: integer("parent_id").references(() => parents.id).notNull(),
  planType: varchar("plan_type", { length: 50 }).notNull(),
  status: varchar("status", { length: 20 }).default("active"),
  startedAt: timestamp("started_at").defaultNow().notNull(),
  expiresAt: timestamp("expires_at"),
});
export const notifications = pgTable("notifications", {
  id: serial("id").primaryKey(),
  parentId: integer("parent_id").references(() => parents.id).notNull(),
  type: varchar("type", { length: 50 }).notNull(),
  message: text("message").notNull(),
  isRead: boolean("is_read").default(false),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
export const parentNotifications = pgTable("parent_notifications", {
  id: serial("id").primaryKey(),
  parentId: integer("parent_id").references(() => parents.id).notNull(),
  childId: integer("child_id").references(() => children.id),
  type: varchar("type", { length: 50 }).notNull(),
  message: text("message").notNull(),
  isRead: boolean("is_read").default(false),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});