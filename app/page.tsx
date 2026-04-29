import Link from "next/link";
import { ArrowRight, TrendingUp, Users, BookOpen, Microscope, Leaf, Wrench } from "lucide-react";
import ArticleCard from "@/components/ArticleCard";
import { getFeaturedArticles, getRecentArticles } from "@/lib/articles";

const stats = [
  { value: "537M", label: "personnes diabétiques dans le monde", icon: Users },
  { value: "90%", label: "des cas sont du diabète de type 2", icon: TrendingUp },
  { value: "+6M", label: "nouveaux cas diagnostiqués/an en Europe", icon: Microscope },
  { value: "12%", label: "du budget mondial de santé consacré au diabète", icon: BookOpen },
];

const sections = [
  {
    icon: Microscope,
    title: "Actualités & Études",
    description: "Les dernières recherches et essais cliniques sur le diabète, décryptés par nos experts.",
    href: "/actualites",
    color: "from-blue-500 to-indigo-500",
    bg: "bg-blue-50",
    text: "text-blue-700",
  },
  {
    icon: TrendingUp,
    title: "Types de diabète",
    description: "Tout comprendre sur le type 1, le type 2, le diabète gestationnel et les formes rares.",
    href: "/types-diabete",
    color: "from-violet-500 to-purple-500",
    bg: "bg-violet-50",
    text: "text-violet-700",
  },
  {
    icon: Leaf,
    title: "Nutrition & Mode de vie",
    description: "Alimentation, sport, gestion du stress : les preuves scientifiques pour vivre mieux.",
    href: "/nutrition",
    color: "from-emerald-500 to-teal-500",
    bg: "bg-emerald-50",
    text: "text-emerald-700",
  },
  {
    icon: Wrench,
    title: "Outils & Ressources",
    description: "Calculateurs glycémiques, glossaire médical et liens vers les associations de référence.",
    href: "/outils",
    color: "from-amber-500 to-orange-500",
    bg: "bg-amber-50",
    text: "text-amber-700",
  },
];

export default function HomePage() {
  const featured = getFeaturedArticles();
  const recent = getRecentArticles(6);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-emerald-950 to-teal-900 py-24 lg:py-36">
        {/* Background decorations */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-emerald-500/10 blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-teal-500/10 blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-emerald-900/20 blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-emerald-500/20 border border-emerald-500/30 rounded-full px-4 py-2 text-emerald-300 text-sm font-medium mb-8">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Basé sur des études scientifiques publiées
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              Comprendre le diabète,{" "}
              <span className="gradient-text">grâce à la science</span>
            </h1>

            <p className="text-lg sm:text-xl text-slate-300 leading-relaxed mb-10 max-w-2xl">
              Articles médicaux rigoureux, études cliniques décryptées et conseils pratiques —
              tout ce que vous devez savoir sur le diabète, rédigé par des spécialistes.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/actualites"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold text-base shadow-lg shadow-emerald-900/50 hover:shadow-emerald-700/50 hover:-translate-y-0.5 transition-all duration-200"
              >
                Voir les dernières études
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="/types-diabete"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-white/10 border border-white/20 text-white font-semibold text-base hover:bg-white/20 transition-all duration-200"
              >
                Types de diabète
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="relative -mt-10 z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <div key={i} className="glass rounded-2xl p-6 shadow-xl">
                <Icon className="w-6 h-6 text-emerald-600 mb-3" />
                <div className="text-3xl font-bold text-slate-800 mb-1">{stat.value}</div>
                <div className="text-xs text-slate-500 leading-snug">{stat.label}</div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Featured articles */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-emerald-600 font-semibold text-sm uppercase tracking-widest mb-2">À la une</p>
            <h2 className="text-3xl font-bold text-slate-800">Études à ne pas manquer</h2>
          </div>
          <Link
            href="/actualites"
            className="hidden sm:flex items-center gap-2 text-emerald-600 font-semibold text-sm hover:gap-3 transition-all"
          >
            Toutes les études <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((article) => (
            <ArticleCard key={article.slug} article={article} featured />
          ))}
        </div>
      </section>

      {/* Sections */}
      <section className="bg-white border-y border-slate-100 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-emerald-600 font-semibold text-sm uppercase tracking-widest mb-2">Explorer</p>
            <h2 className="text-3xl font-bold text-slate-800">Toutes nos rubriques</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {sections.map((s) => {
              const Icon = s.icon;
              return (
                <Link key={s.href} href={s.href} className="group">
                  <div className="rounded-2xl p-6 border border-slate-100 bg-white hover:border-emerald-100 card-hover h-full">
                    <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${s.color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-200`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="font-bold text-slate-800 mb-2 group-hover:text-emerald-700 transition-colors">
                      {s.title}
                    </h3>
                    <p className="text-sm text-slate-500 leading-relaxed mb-4">{s.description}</p>
                    <div className="flex items-center gap-1 text-emerald-600 text-sm font-semibold group-hover:gap-2 transition-all">
                      Explorer <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Recent articles */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-emerald-600 font-semibold text-sm uppercase tracking-widest mb-2">Récents</p>
            <h2 className="text-3xl font-bold text-slate-800">Derniers articles</h2>
          </div>
          <Link
            href="/actualites"
            className="hidden sm:flex items-center gap-2 text-emerald-600 font-semibold text-sm hover:gap-3 transition-all"
          >
            Voir tout <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recent.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
      </section>

      {/* CTA banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="rounded-3xl bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-600 p-12 text-center text-white relative overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute -top-10 -right-10 w-64 h-64 rounded-full bg-white/10" />
            <div className="absolute -bottom-10 -left-10 w-64 h-64 rounded-full bg-white/10" />
          </div>
          <div className="relative">
            <h2 className="text-3xl font-bold mb-4">Restez informé des avancées médicales</h2>
            <p className="text-emerald-100 max-w-xl mx-auto mb-8">
              Notre équipe de professionnels de santé analyse pour vous les études les plus récentes sur le diabète.
            </p>
            <Link
              href="/actualites"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-white text-emerald-700 font-bold hover:-translate-y-0.5 shadow-lg hover:shadow-xl transition-all duration-200"
            >
              Lire les dernières études <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
