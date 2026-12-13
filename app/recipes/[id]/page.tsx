import React from "react";
import { notFound } from "next/navigation";
import { getCachedRecipeById } from "@/lib/memoization";
import BackButton from "@/components/BackButton";
import LikeButton from "@/components/LikeButton";
import ReviewSection from "@/components/ReviewSection";

interface RecipeDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function RecipeDetailPage({
  params,
}: RecipeDetailPageProps) {
  const { id } = await params;
  const recipe = await getCachedRecipeById(id);

  if (!recipe) {
    notFound();
  }

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <BackButton />
        <LikeButton recipeId={recipe.id} />
      </div>

      <article className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <div className="aspect-[16/9] max-h-[420px] w-full overflow-hidden bg-slate-100">
          <img
            src={recipe.image}
            alt={recipe.name}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
            <span className="rounded-full bg-orange-50 px-3 py-1 text-orange-700">
              {recipe.cuisine}
            </span>
            <span className="rounded-full bg-slate-100 px-3 py-1 text-slate-700">
              {recipe.difficulty}
            </span>
            <span className="rounded-full bg-amber-50 px-3 py-1 text-amber-700">
              ★ {recipe.rating} ({recipe.reviewCount} rəy)
            </span>
          </div>

          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            {recipe.name}
          </h1>

          <div className="mt-6 grid grid-cols-2 gap-4 rounded-2xl border border-slate-100 bg-slate-50 p-4 text-sm sm:grid-cols-4">
            <div>
              <span className="block text-xs text-slate-500">Hazırlıq vaxtı</span>
              <strong className="text-slate-900">{recipe.prepTimeMinutes} dəq</strong>
            </div>
            <div>
              <span className="block text-xs text-slate-500">Bişmə vaxtı</span>
              <strong className="text-slate-900">{recipe.cookTimeMinutes} dəq</strong>
            </div>
            <div>
              <span className="block text-xs text-slate-500">Porsiya</span>
              <strong className="text-slate-900">{recipe.servings} nəfərlik</strong>
            </div>
            <div>
              <span className="block text-xs text-slate-500">Kalori</span>
              <strong className="text-slate-900">
                {recipe.caloriesPerServing} kkal
              </strong>
            </div>
          </div>

          <div className="mt-8 grid gap-8 md:grid-cols-2">
            <div>
              <h2 className="text-xl font-bold text-slate-900">İnqrediyentlər</h2>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-slate-700">
                {recipe.ingredients.map((ingredient, index) => (
                  <li key={index}>{ingredient}</li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900">Hazırlanma qaydası</h2>
              <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-relaxed text-slate-700">
                {recipe.instructions.map((step, index) => (
                  <li key={index}>{step}</li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </article>

      <ReviewSection recipeId={recipe.id} />
    </div>
  );
}