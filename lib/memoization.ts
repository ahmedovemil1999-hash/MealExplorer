import { cache } from "react";
import { Recipe } from "@/types/recipe";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "https://dummyjson.com";

export const getCachedRecipeById = cache(async (id: string): Promise<Recipe | null> => {
  const response = await fetch(`${API_URL}/recipes/${id}`, {
    next: { revalidate: 60 },
  });

  if (!response.ok) {
    return null;
  }

  return response.json() as Promise<Recipe>;
});