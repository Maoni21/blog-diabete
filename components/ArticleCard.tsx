import Link from "next/link";
import { Clock, Calendar, ArrowRight, BookOpen } from "lucide-react";
import { Article } from "@/lib/articles";
import { formatDate } from "@/lib/utils";

const categoryColors: Record<string, string> = {
  actualites: "bg-blue-50 text-blue-700 border border-blue-100",
  nutrition: "bg-emerald-50 text-emerald-700 border border-emerald-100",
  "types-diabete": "bg-violet-50 text-violet-700 border border-violet-100",
  outils: "bg-amber-50 text-amber-700 border border-amber-100",
};

interface ArticleCardProps {
  article: Article;
  featured?: boolean;
}

export default function ArticleCard({ article, featured = false }: ArticleCardProps) {
  if (featured) {
    return (
      <Link href={`/actualites/${article.slug}`} className="group block">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-600 p-[1px] card-hover">
          <div className="bg-white rounded-3xl overflow-hidden">
            {/* Gradient banner */}
            <div className="h-48 bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 flex items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 opacity-10">
                <div className="absolute top-4 right-4 w-32 h-32 rounded-full bg-emerald-500" />
                <div className="absolute -bottom-8 -left-8 w-40 h-40 rounded-full bg-teal-500" />
              </div>
              <div className="relative text-center px-6">
                <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur rounded-full px-3 py-1.5 text-xs font-semibold text-emerald-700 mb-3">
                  <BookOpen className="w-3 h-3" />
                  Étude scientifique
                </div>
                <div className="text-5xl">🔬</div>
              </div>
            </div>

            <div className="p-6">
              <div className="flex items-center gap-3 mb-3">
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${categoryColors[article.category]}`}>
                  {article.categoryLabel}
                </span>
              </div>

              <h2 className="text-lg font-bold text-slate-800 leading-snug mb-3 group-hover:text-emerald-700 transition-colors line-clamp-3">
                {article.title}
              </h2>

              <p className="text-sm text-slate-500 leading-relaxed line-clamp-2 mb-5">
                {article.excerpt}
              </p>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4 text-xs text-slate-400">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {formatDate(article.date)}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {article.readingTime} min
                  </span>
                </div>
                <div className="flex items-center gap-1 text-emerald-600 text-sm font-semibold group-hover:gap-2 transition-all">
                  Lire <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link href={`/actualites/${article.slug}`} className="group block">
      <div className="bg-white rounded-2xl border border-slate-100 p-6 card-hover shadow-sm hover:border-emerald-100">
        {/* Category */}
        <div className="flex items-center justify-between mb-4">
          <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${categoryColors[article.category]}`}>
            {article.categoryLabel}
          </span>
          <span className="flex items-center gap-1 text-xs text-slate-400">
            <Clock className="w-3 h-3" />
            {article.readingTime} min
          </span>
        </div>

        {/* Title */}
        <h3 className="font-bold text-slate-800 leading-snug mb-3 group-hover:text-emerald-700 transition-colors line-clamp-3 text-[15px]">
          {article.title}
        </h3>

        {/* Excerpt */}
        <p className="text-sm text-slate-500 leading-relaxed line-clamp-2 mb-5">
          {article.excerpt}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {article.tags.slice(0, 3).map((tag) => (
            <span key={tag} className="text-xs px-2 py-0.5 bg-slate-50 text-slate-500 rounded-md border border-slate-100">
              #{tag}
            </span>
          ))}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-50">
          <div>
            <p className="text-xs font-semibold text-slate-700">{article.author}</p>
            <p className="text-xs text-slate-400">{formatDate(article.date)}</p>
          </div>
          <div className="flex items-center gap-1 text-emerald-600 text-sm font-semibold group-hover:gap-2 transition-all">
            Lire <ArrowRight className="w-4 h-4" />
          </div>
        </div>
      </div>
    </Link>
  );
}
