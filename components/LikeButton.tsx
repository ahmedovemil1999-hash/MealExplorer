"use client";

import React, { useEffect, useState } from "react";

interface LikeButtonProps {
  recipeId: number;
}

const STORAGE_KEY = "meal_explorer_favorites";

export default function LikeButton({ recipeId }: LikeButtonProps) {
  const [liked, setLiked] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const ids: number[] = raw ? JSON.parse(raw) : [];
      setLiked(ids.includes(recipeId));
    } catch {
      setLiked(false);
    }
  }, [recipeId]);

  const toggleLike = () => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const ids: number[] = raw ? JSON.parse(raw) : [];
      const nextIds = ids.includes(recipeId)
        ? ids.filter((id) => id !== recipeId)
        : [...ids, recipeId];

      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextIds));
      setLiked(nextIds.includes(recipeId));
    } catch {
      setLiked((prev) => !prev);
    }
  };

  return (
    <button
      type="button"
      onClick={toggleLike}
      className={
        liked
          ? "inline-flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2 text-sm font-semibold text-rose-600 transition hover:bg-rose-100"
          : "inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
      }
    >
      <span>{liked ? "♥" : "♡"}</span>
      <span>{liked ? "Sevimlilərdədir" : "Sevimlilərə əlavə et"}</span>
    </button>
  );
}