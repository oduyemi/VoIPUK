import {
  pgTable,
  timestamp,
  uuid,
  varchar,
} from "drizzle-orm/pg-core";


export const virtualNumberCartItems = pgTable("virtual_number_cart_items", {
  id: uuid("id").primaryKey().defaultRandom(),
  numberId: varchar("number_id", { length: 255 }).notNull(),
  ownerId: varchar("owner_id", { length: 255 }).notNull(),
  planId: varchar("plan_id", { length: 255 }).notNull(),
  numberType: varchar("number_type", { length: 255 }).notNull(),
  deviceType: varchar("device_type", { length: 255 }).notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});
