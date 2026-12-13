"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Recipe } from "@/types/recipe";
import { fetcher } from "@/lib/api/client-fetcher";
import RecipeCard from "@/components/RecipeCard";

const STORAGE_KEY = "meal_explorer_favorites";
const API_URL = process.env.NEXT_PUBLIC_API_URL || "https://dummyjson.com";

export default function FavoritesPage() {
  const [favoriteIds, setFavoriteIds] = useState<number[]>([]);
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const ids: number[] = raw ? JSON.parse(raw) : [];
      setFavoriteIds(ids);
    } catch {
      setFavoriteIds([]);
    }
  }, []);

  useEffect(() => {
    let active = true;

    async function loadFavorites() {
      if (favoriteIds.length === 0) {
        if (active) {
          setRecipes([]);
          setLoading(false);
        }
        return;
      }

      setLoading(true);
      setError("");

      try {
        const results = await Promise.all(
          favoriteIds.map((id) => fetcher<Recipe>(`${API_URL}/recipes/${id}`))
        );

        if (active) {
          setRecipes(results);
        }
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error ? err.message : "Sevimlilər yüklənmədi"
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadFavorites();

    return () => {
      active = false;
    };
  }, [favoriteIds]);

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
            Sevimli reseptlər
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Yadda saxladığın reseptlər burada görünür.
          </p>
        </div>

        <Link
          href="/recipes"
          className="rounded-xl bg-orange-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-700"
        >
          Reseptlərə qayıt
        </Link>
      </div>

      {loading ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <div
              key={index}
              className="h-72 animate-pulse rounded-2xl border border-slate-200 bg-white"
            />
          ))}
        </div>
      ) : error ? (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 p-6 text-center text-rose-700">
          {error}
        </div>
      ) : recipes.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
          <p className="text-base font-semibold text-slate-800">
            Hələ sevimli resept əlavə etməmisən
          </p>
          <p className="mt-1 text-sm text-slate-500">
            İstənilən reseptin içindəki sevimli düyməsini klikləyərək bura əlavə edə bilərsən.
          </p>
          <Link
            href="/recipes"
            className="mt-4 inline-block rounded-xl bg-orange-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-700"
          >
            Reseptləri kəşf et
          </Link>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {recipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      )}
    </div>
  );
}