"use client";

import React, { useEffect, useState } from "react";
import useDebounce from "@/hooks/useDebounce";
import useRecipes from "@/hooks/useRecipes";
import RecipeCard from "@/components/RecipeCard";

const PAGE_SIZE = 9;

export default function RecipesPage() {
  const [searchInput, setSearchInput] = useState("");
  const [page, setPage] = useState(1);

  const debouncedSearch = useDebounce(searchInput, 400);

  useEffect(() => {
    setPage(1);
  }, [debouncedSearch]);

  const { data, error, isLoading, isValidating } = useRecipes(
    debouncedSearch,
    page,
    PAGE_SIZE
  );

  const recipes = data?.recipes ?? [];
  const total = data?.total ?? 0;
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  return (
    <div>
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
            Reseptlər
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            {total > 0 ? `${total} resept tapıldı` : "Resept kataloqu"}
          </p>
        </div>

        <div className="w-full sm:w-80">
          <input
            type="text"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="Resept və ya inqrediyent axtar..."
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 shadow-sm outline-none transition focus:border-orange-500"
          />
        </div>
      </div>

      {isLoading && recipes.length === 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: PAGE_SIZE }).map((_, index) => (
            <div
              key={index}
              className="h-72 animate-pulse rounded-2xl border border-slate-200 bg-white"
            />
          ))}
        </div>
      ) : error ? (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 p-6 text-center text-rose-700">
          Reseptlər yüklənərkən xəta baş verdi: {error.message}
        </div>
      ) : recipes.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
          <p className="text-base font-semibold text-slate-800">
            Axtarışa uyğun resept tapılmadı
          </p>
          <p className="mt-1 text-sm text-slate-500">
            Fərqli açar söz sına və ya axtarışı təmizlə.
          </p>
        </div>
      ) : (
        <>
          {isValidating && (
            <p className="mb-3 text-xs font-medium text-orange-600">
              Yenilənir...
            </p>
          )}

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {recipes.map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>

          <div className="mt-10 flex items-center justify-between border-t border-slate-200 pt-6">
            <button
              type="button"
              disabled={page <= 1}
              onClick={() => setPage((prev) => Math.max(1, prev - 1))}
              className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              ← Əvvəlki
            </button>

            <span className="text-sm font-medium text-slate-600">
              Səhifə <strong className="text-slate-900">{page}</strong> /{" "}
              {totalPages}
            </span>

            <button
              type="button"
              disabled={page >= totalPages}
              onClick={() => setPage((prev) => Math.min(totalPages, prev + 1))}
              className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Növbəti →
            </button>
          </div>
        </>
      )}
    </div>
  );
}