import { Metadata } from "next";
import ArticleCard from "@/components/ArticleCard";
import { getRecentArticles } from "@/lib/articles";
import { Microscope, Filter } from "lucide-react";

export const metadata: Metadata = {
  title: "Actualités & Études",
  description: "Les dernières études scientifiques sur le diabète décryptées par nos experts.",
};

export default function ActualitesPage() {
  const articles = getRecentArticles(10);

  return (
    <div>
      {/* Header */}
      <section className="bg-gradient-to-br from-blue-600 to-indigo-700 py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center">
              <Microscope className="w-6 h-6 text-white" />
            </div>
            <span className="text-blue-200 font-semibold text-sm uppercase tracking-widest">Section</span>
          </div>
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4">Actualités & Études</h1>
          <p className="text-blue-100 text-lg max-w-2xl leading-relaxed">
            Les dernières recherches cliniques et découvertes scientifiques sur le diabète,
            analysées et expliquées par notre équipe de professionnels de santé.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Filters bar */}
        <div className="flex items-center justify-between mb-10">
          <p className="text-slate-500 text-sm">
            <span className="font-semibold text-slate-800">{articles.length} articles</span> disponibles
          </p>
          <div className="flex items-center gap-2 text-sm text-slate-500 bg-white border border-slate-200 rounded-xl px-4 py-2">
            <Filter className="w-4 h-4" />
            Tous les sujets
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
      </section>
    </div>
  );
}
