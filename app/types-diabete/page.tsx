import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, TrendingUp, Zap, Baby, HelpCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Types de diabète",
  description: "Tout comprendre sur le diabète de type 1, type 2 et gestationnel.",
};

const types = [
  {
    icon: Zap,
    title: "Diabète de type 1",
    href: "/types-diabete/type-1",
    prevalence: "5 à 10 %",
    description:
      "Maladie auto-immune dans laquelle le système immunitaire détruit les cellules bêta du pancréas, entraînant une absence totale de production d'insuline. Nécessite une insulinothérapie à vie.",
    symptoms: ["Soif intense", "Urines fréquentes", "Fatigue", "Perte de poids rapide"],
    color: "from-violet-500 to-purple-600",
    bg: "bg-violet-50",
    border: "border-violet-100",
    text: "text-violet-700",
    pill: "bg-violet-100 text-violet-700",
  },
  {
    icon: TrendingUp,
    title: "Diabète de type 2",
    href: "/types-diabete/type-2",
    prevalence: "85 à 90 %",
    description:
      "Forme la plus répandue, liée à une résistance à l'insuline et une diminution progressive de sa sécrétion. Fortement associée au mode de vie sédentaire et à l'alimentation déséquilibrée.",
    symptoms: ["Fatigue chronique", "Vision trouble", "Cicatrisation lente", "Infections fréquentes"],
    color: "from-emerald-500 to-teal-600",
    bg: "bg-emerald-50",
    border: "border-emerald-100",
    text: "text-emerald-700",
    pill: "bg-emerald-100 text-emerald-700",
  },
  {
    icon: Baby,
    title: "Diabète gestationnel",
    href: "/types-diabete/gestationnel",
    prevalence: "3 à 8 %",
    description:
      "Hyperglycémie diagnostiquée pour la première fois pendant la grossesse, généralement au 2e ou 3e trimestre. Disparaît souvent après l'accouchement mais augmente le risque de type 2 ultérieur.",
    symptoms: ["Souvent asymptomatique", "Fatigue", "Glycosurie", "Prise de poids excessive"],
    color: "from-pink-500 to-rose-600",
    bg: "bg-pink-50",
    border: "border-pink-100",
    text: "text-pink-700",
    pill: "bg-pink-100 text-pink-700",
  },
];

export default function TypesDiabetePage() {
  return (
    <div>
      {/* Header */}
      <section className="bg-gradient-to-br from-violet-600 to-purple-700 py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center">
              <HelpCircle className="w-6 h-6 text-white" />
            </div>
            <span className="text-violet-200 font-semibold text-sm uppercase tracking-widest">Section</span>
          </div>
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4">Types de diabète</h1>
          <p className="text-violet-100 text-lg max-w-2xl leading-relaxed">
            Il existe plusieurs formes de diabète, chacune avec ses mécanismes, sa prise en charge et ses particularités.
            Découvrez les différences fondamentales.
          </p>
        </div>
      </section>

      {/* Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {types.map((type) => {
            const Icon = type.icon;
            return (
              <div key={type.href} className={`rounded-3xl border ${type.border} bg-white overflow-hidden card-hover shadow-sm`}>
                {/* Top gradient */}
                <div className={`h-3 bg-gradient-to-r ${type.color}`} />
                <div className="p-8">
                  <div className="flex items-start justify-between mb-6">
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${type.color} flex items-center justify-center shadow-lg`}>
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <span className={`text-xs font-bold px-3 py-1.5 rounded-full ${type.pill}`}>
                      {type.prevalence} des cas
                    </span>
                  </div>

                  <h2 className="text-xl font-bold text-slate-800 mb-3">{type.title}</h2>
                  <p className="text-sm text-slate-500 leading-relaxed mb-6">{type.description}</p>

                  <div className="mb-6">
                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-3">Symptômes fréquents</p>
                    <div className="flex flex-wrap gap-2">
                      {type.symptoms.map((s) => (
                        <span key={s} className={`text-xs px-2.5 py-1 rounded-full ${type.bg} ${type.text} border ${type.border}`}>
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>

                  <Link
                    href={type.href}
                    className={`flex items-center justify-between w-full px-5 py-3.5 rounded-2xl bg-gradient-to-r ${type.color} text-white font-semibold text-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200`}
                  >
                    En savoir plus
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Info box */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="rounded-3xl bg-gradient-to-br from-slate-800 to-slate-900 p-10 text-white text-center">
          <p className="text-3xl font-bold mb-3">537 millions</p>
          <p className="text-slate-300 text-lg mb-2">de personnes vivent avec le diabète dans le monde</p>
          <p className="text-slate-500 text-sm">Source : IDF Diabetes Atlas, 10e édition, 2021</p>
        </div>
      </section>
    </div>
  );
}
