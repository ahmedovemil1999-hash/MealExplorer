"use client";

import useSWR from "swr";
import { fetcher } from "@/lib/api/client-fetcher";
import { RecipesResponse } from "@/types/recipe";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "https://dummyjson.com";

export default function useRecipes(search: string, page: number, limit = 9) {
  const skip = (page - 1) * limit;

  const params = new URLSearchParams({
    limit: String(limit),
    skip: String(skip),
  });

  const endpoint = search.trim() ? "/recipes/search" : "/recipes";

  if (search.trim()) {
    params.set("q", search.trim());
  }

  const key = `${API_URL}${endpoint}?${params.toString()}`;

  return useSWR<RecipesResponse, Error>(key, fetcher<RecipesResponse>, {
    keepPreviousData: true,
    revalidateOnFocus: true,
    revalidateOnReconnect: true,
    dedupingInterval: 2000,
    errorRetryCount: 2,
  });
}