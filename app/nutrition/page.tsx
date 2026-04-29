import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Leaf, Apple, Dumbbell, Moon } from "lucide-react";
import ArticleCard from "@/components/ArticleCard";
import { getArticlesByCategory } from "@/lib/articles";

export const metadata: Metadata = {
  title: "Nutrition & Mode de vie",
  description: "Alimentation, sport et mode de vie pour mieux vivre avec le diabète — basé sur les études scientifiques.",
};

const pillars = [
  {
    icon: Apple,
    title: "Alimentation",
    color: "from-emerald-500 to-green-600",
    tips: [
      "Privilégier les aliments à index glycémique bas (légumineuses, céréales complètes)",
      "Régime méditerranéen : réduction du risque DT2 de 30 % (PREDIMED)",
      "Limiter les aliments ultra-transformés (AUT) : +17 % de risque DT2/portion",
      "Fibres alimentaires : objectif 25-30 g/jour pour améliorer la glycémie",
      "Répartir les glucides sur 3 repas pour éviter les pics glycémiques",
    ],
  },
  {
    icon: Dumbbell,
    title: "Activité physique",
    color: "from-blue-500 to-indigo-600",
    tips: [
      "150 min/semaine d'exercice aérobie modéré à vigoureux (ADA 2024)",
      "HIIT : réduction HbA1c supérieure de 0,22 % vs exercice continu",
      "Musculation ≥ 2 fois/semaine pour améliorer la sensibilité à l'insuline",
      "Interrompre la sédentarité toutes les 30 min par 2-3 min de marche",
      "Yoga et tai-chi : bénéfices sur la glycémie et le stress démontrés",
    ],
  },
  {
    icon: Moon,
    title: "Sommeil & Stress",
    color: "from-violet-500 to-purple-600",
    tips: [
      "Manque de sommeil (< 6h) associé à +28 % de risque DT2 (méta-analyse, 2023)",
      "Objectif : 7-9h de sommeil par nuit, régularité des horaires",
      "Mindfulness et méditation : réduction HbA1c de 0,48 % en 3 mois",
      "Stress chronique → élévation du cortisol → résistance à l'insuline",
      "Thérapie cognitivo-comportementale (TCC) : bénéfices glycémiques prouvés",
    ],
  },
];

export default function NutritionPage() {
  const articles = getArticlesByCategory("nutrition");

  return (
    <div>
      {/* Header */}
      <section className="bg-gradient-to-br from-emerald-600 to-teal-700 py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center">
              <Leaf className="w-6 h-6 text-white" />
            </div>
            <span className="text-emerald-200 font-semibold text-sm uppercase tracking-widest">Section</span>
          </div>
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4">Nutrition & Mode de vie</h1>
          <p className="text-emerald-100 text-lg max-w-2xl leading-relaxed">
            Les preuves scientifiques sur l'alimentation, l'exercice physique et le bien-être pour mieux vivre avec le diabète ou le prévenir.
          </p>
        </div>
      </section>

      {/* 3 pillars */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <p className="text-emerald-600 font-semibold text-sm uppercase tracking-widest mb-2">Les 3 piliers</p>
          <h2 className="text-3xl font-bold text-slate-800">Mode de vie & diabète</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {pillars.map((p) => {
            const Icon = p.icon;
            return (
              <div key={p.title} className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 card-hover">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${p.color} flex items-center justify-center mb-6 shadow-lg`}>
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-5">{p.title}</h3>
                <ul className="space-y-3">
                  {p.tips.map((tip) => (
                    <li key={tip} className="flex items-start gap-2.5 text-sm text-slate-600 leading-relaxed">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-2 flex-shrink-0" />
                      {tip}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      {/* Index glycémique */}
      <section className="bg-white border-y border-slate-100 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-slate-800 mb-8 text-center">Index glycémique : guide pratique</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { range: "IG bas (< 55)", color: "bg-emerald-50 border-emerald-200", text: "text-emerald-800", label: "Privilégier", foods: ["Lentilles, pois chiches", "Avoine, orge", "Pomme, poire, cerises", "Pain au levain complet", "Patate douce cuite", "Yaourt nature"] },
              { range: "IG modéré (55-70)", color: "bg-amber-50 border-amber-200", text: "text-amber-800", label: "Consommer avec modération", foods: ["Riz basmati", "Pâtes al dente", "Jus d'orange sans sucre", "Banane mûre", "Pain complet", "Maïs doux"] },
              { range: "IG élevé (> 70)", color: "bg-red-50 border-red-200", text: "text-red-800", label: "Limiter", foods: ["Pain blanc, baguette", "Riz blanc cuit", "Pomme de terre vapeur", "Sodas et jus sucrés", "Céréales soufflées", "Gâteaux industriels"] },
            ].map((group) => (
              <div key={group.range} className={`rounded-2xl border p-6 ${group.color}`}>
                <p className={`font-bold text-sm mb-1 ${group.text}`}>{group.range}</p>
                <p className={`text-xs mb-4 ${group.text} opacity-70`}>{group.label}</p>
                <ul className="space-y-1.5">
                  {group.foods.map((f) => (
                    <li key={f} className={`text-sm ${group.text} flex items-center gap-2`}>
                      <span className="w-1 h-1 rounded-full bg-current opacity-40" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Articles */}
      {articles.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h2 className="text-2xl font-bold text-slate-800 mb-8">Articles sur la nutrition</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((a) => (
              <ArticleCard key={a.slug} article={a} />
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link href="/actualites" className="inline-flex items-center gap-2 text-emerald-600 font-semibold hover:gap-3 transition-all">
              Toutes les études <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      )}
    </div>
  );
}
