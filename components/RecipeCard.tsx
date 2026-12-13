import React from "react";
import Link from "next/link";
import { Recipe } from "@/types/recipe";

interface RecipeCardProps {
  recipe: Recipe;
}

export default function RecipeCard({ recipe }: RecipeCardProps) {
  return (
    <Link
      href={`/recipes/${recipe.id}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:border-orange-300 hover:shadow-md"
    >
      <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100">
        <img
          src={recipe.image}
          alt={recipe.name}
          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
        />
      </div>

      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          <div className="mb-2 flex items-center justify-between gap-2 text-xs font-medium">
            <span className="rounded-full bg-orange-50 px-2.5 py-1 text-orange-700">
              {recipe.cuisine}
            </span>
            <span className="text-amber-600">★ {recipe.rating}</span>
          </div>

          <h3 className="line-clamp-1 text-base font-bold text-slate-900 group-hover:text-orange-600">
            {recipe.name}
          </h3>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-slate-500">
          <span>{recipe.prepTimeMinutes + recipe.cookTimeMinutes} dəq</span>
          <span>{recipe.difficulty}</span>
          <span>{recipe.caloriesPerServing} kkal</span>
        </div>
      </div>
    </Link>
  );
}