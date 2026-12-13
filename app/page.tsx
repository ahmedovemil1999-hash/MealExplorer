import Link from "next/link";
import { getFeaturedRecipes } from "@/lib/recipes";
import RecipeCard from "@/components/RecipeCard";

export default async function HomePage() {
  const featuredRecipes = await getFeaturedRecipes(6);

  return (
    <div>
      <section className="rounded-3xl border border-orange-100 bg-gradient-to-br from-orange-50 via-white to-amber-50 p-8 shadow-sm sm:p-12">
        <span className="inline-block rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold text-orange-700">
          MealExplorer Kataloqu
        </span>

        <h1 className="mt-4 max-w-2xl text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
          Dadlı reseptləri kəşf et və asanlıqla hazırla
        </h1>

        <p className="mt-4 max-w-xl text-base text-slate-600">
          Müxtəlif mətbəxlərdən seçilmiş reseptlərə bax, axtarış et, sevimlilərini
          saxla və öz rəylərini paylaş.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Link
            href="/recipes"
            className="rounded-xl bg-orange-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-700"
          >
            Bütün reseptlərə bax
          </Link>

          <Link
            href="/favorites"
            className="rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            Sevimlilərim
          </Link>
        </div>
      </section>

      <section className="mt-12">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-slate-900">Seçilmiş reseptlər</h2>
          <Link
            href="/recipes"
            className="text-sm font-semibold text-orange-600 hover:underline"
          >
            Hamısını gör →
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredRecipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      </section>
    </div>
  );
}