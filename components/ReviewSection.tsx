"use client";

import React, { useEffect, useState } from "react";
import { RecipeReview } from "@/types/review";

interface ReviewSectionProps {
  recipeId: number;
}

export default function ReviewSection({ recipeId }: ReviewSectionProps) {
  const storageKey = `meal_explorer_reviews_${recipeId}`;

  const [reviews, setReviews] = useState<RecipeReview[]>([]);
  const [author, setAuthor] = useState("");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      const parsed: RecipeReview[] = raw ? JSON.parse(raw) : [];
      setReviews(parsed);
    } catch {
      setReviews([]);
    }
  }, [storageKey]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const trimmedAuthor = author.trim();
    const trimmedComment = comment.trim();

    if (!trimmedAuthor || !trimmedComment) {
      setError("Zəhmət olmasa adınızı və rəyinizi daxil edin.");
      return;
    }

    const newReview: RecipeReview = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      author: trimmedAuthor,
      rating,
      comment: trimmedComment,
      createdAt: new Date().toLocaleDateString("az-AZ"),
    };

    const updatedReviews = [newReview, ...reviews];
    setReviews(updatedReviews);

    try {
      localStorage.setItem(storageKey, JSON.stringify(updatedReviews));
    } catch {
      // localStorage yazma xətası olarsa UI-ni dayandırmırıq
    }

    setAuthor("");
    setRating(5);
    setComment("");
    setError("");
  };

  return (
    <section className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-xl font-bold text-slate-900">
        Rəylər ({reviews.length})
      </h2>

      <form onSubmit={handleSubmit} className="mt-4 space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">
              Adınız
            </label>
            <input
              type="text"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              placeholder="Məsələn: Emil"
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm text-slate-900 outline-none focus:border-orange-500"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">
              Qiymət (1–5)
            </label>
            <select
              value={rating}
              onChange={(e) => setRating(Number(e.target.value))}
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm text-slate-900 outline-none focus:border-orange-500"
            >
              <option value={5}>★★★★★ (5)</option>
              <option value={4}>★★★★☆ (4)</option>
              <option value={3}>★★★☆☆ (3)</option>
              <option value={2}>★★☆☆☆ (2)</option>
              <option value={1}>★☆☆☆☆ (1)</option>
            </select>
          </div>
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">
            Şərhiniz
          </label>
          <textarea
            rows={3}
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Resept haqqında fikirlərinizi yazın..."
            className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm text-slate-900 outline-none focus:border-orange-500"
          />
        </div>

        {error && <p className="text-sm font-medium text-rose-600">{error}</p>}

        <button
          type="submit"
          className="rounded-xl bg-orange-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-700"
        >
          Rəy əlavə et
        </button>
      </form>

      <div className="mt-8 space-y-4">
        {reviews.length === 0 ? (
          <p className="text-sm text-slate-500">
            Hələ rəy yazılmayıb. İlk rəyi sən yaz!
          </p>
        ) : (
          reviews.map((item) => (
            <div
              key={item.id}
              className="rounded-xl border border-slate-100 bg-slate-50 p-4"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold text-slate-900">
                  {item.author}
                </span>
                <span className="text-xs text-slate-500">{item.createdAt}</span>
              </div>
              <div className="mt-1 text-sm text-amber-600">
                {"★".repeat(item.rating)}
                {"☆".repeat(5 - item.rating)}
              </div>
              <p className="mt-2 text-sm text-slate-700">{item.comment}</p>
            </div>
          ))
        )}
      </div>
    </section>
  );
}