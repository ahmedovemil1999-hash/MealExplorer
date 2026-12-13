import { Recipe, RecipesResponse } from "@/types/recipe";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "https://dummyjson.com";

export async function getFeaturedRecipes(limit = 6): Promise<Recipe[]> {
  const response = await fetch(`${API_URL}/recipes?limit=${limit}&skip=0`, {
    next: { revalidate: 60 },
  });

  if (!response.ok) {
    throw new Error("Seçilmiş reseptlər yüklənmədi");
  }

  const data = (await response.json()) as RecipesResponse;
  return data.recipes;
}