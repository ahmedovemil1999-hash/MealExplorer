import React from "react";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-5 text-sm text-slate-600 sm:flex-row">
        <div>
          <span className="font-bold text-orange-600">MealExplorer</span> — Dünya
          mətbəxindən resept kataloqu
        </div>

        <p className="text-xs text-slate-400">
          © 2026 MealExplorer • Məlumatlar DummyJSON API vasitəsilə gətirilir
        </p>
      </div>
    </footer>
  );
}