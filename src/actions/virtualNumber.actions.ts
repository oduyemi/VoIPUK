"use server";
import db from "@/services/db";
import { eq, and, desc } from "drizzle-orm";
import { getSingle } from "@/lib/utils";
import { virtualNumberCartItems } from "@/schemas/virtualNumberCart.schema";


interface VirtualNumberCartItem {
  numberId: string;
  ownerId: string;
  planId: string;
  numberType: string;
  deviceType: string;
}


export const addVirtualNumberToCart = async (
  item: VirtualNumberCartItem
) => {
  const { numberId, ownerId } = item;

  if (!numberId || !ownerId) {
    throw new Error("Both numberId and ownerId are required.");
  }

  const existingItem = await db
    .select()
    .from(virtualNumberCartItems)
    .where(
      and(
        eq(virtualNumberCartItems.numberId, numberId),
        eq(virtualNumberCartItems.ownerId, ownerId)
      )
    );

  if (existingItem.length > 0) {
    return existingItem[0]; // already exists
  }

  return await getSingle(
    db.insert(virtualNumberCartItems).values(item).returning()
  );
};


export const getVirtualNumberCartItems = async (userId: string) => {
  if (!userId) throw new Error("User ID is required");

  return await db
    .select()
    .from(virtualNumberCartItems)
    .where(eq(virtualNumberCartItems.ownerId, userId))
    .orderBy(desc(virtualNumberCartItems.createdAt));
};


export const removeVirtualNumberFromCart = async (cartItemId: string) => {
  if (!cartItemId) throw new Error("Cart item ID is required");

  return await db
    .delete(virtualNumberCartItems)
    .where(eq(virtualNumberCartItems.id, cartItemId));
};


export const clearVirtualNumberCart = async (userId: string) => {
  if (!userId) throw new Error("User ID is required");

  await db
    .delete(virtualNumberCartItems)
    .where(eq(virtualNumberCartItems.ownerId, userId));

  return {
    success: true,
    message: "Virtual number cart cleared",
  };
};
