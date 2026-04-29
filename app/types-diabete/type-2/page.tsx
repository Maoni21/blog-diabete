import { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, TrendingUp, ShieldCheck, Pill } from "lucide-react";

export const metadata: Metadata = {
  title: "Diabète de type 2",
  description: "Comprendre le diabète de type 2 : résistance à l'insuline, facteurs de risque, traitements et prévention.",
};

export default function Type2Page() {
  return (
    <div className="bg-[#f8fffe]">
      <section className="bg-gradient-to-br from-emerald-600 to-teal-700 py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <Link href="/types-diabete" className="inline-flex items-center gap-2 text-emerald-200 hover:text-white text-sm mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Types de diabète
          </Link>
          <div className="flex items-center gap-4 mb-6">
            <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center">
              <TrendingUp className="w-7 h-7 text-white" />
            </div>
            <div>
              <p className="text-emerald-200 text-sm font-semibold uppercase tracking-widest">85 à 90 % des diabètes</p>
              <h1 className="text-3xl lg:text-4xl font-bold text-white">Diabète de type 2</h1>
            </div>
          </div>
          <p className="text-emerald-100 text-lg max-w-2xl leading-relaxed">
            Forme la plus répandue du diabète, caractérisée par une résistance à l'insuline et une insuffisance progressive de sécrétion pancréatique.
          </p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8">
        <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
          <h2 className="text-xl font-bold text-slate-800 mb-5 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-emerald-600" /> Physiopathologie
          </h2>
          <div className="prose-article">
            <p>Le diabète de type 2 évolue en plusieurs phases. D'abord, les cellules musculaires, hépatiques et adipeuses deviennent résistantes à l'insuline — le pancréas compense en augmentant sa production. Puis, les cellules bêta s'épuisent progressivement et la sécrétion d'insuline diminue, entraînant une hyperglycémie chronique.</p>
            <h3>Les facteurs de risque modifiables</h3>
            <ul>
              <li>Surpoids et obésité (IMC &gt; 25 kg/m²)</li>
              <li>Sédentarité et manque d'activité physique</li>
              <li>Alimentation riche en sucres et aliments ultra-transformés</li>
              <li>Tabagisme actif</li>
              <li>Stress chronique et manque de sommeil</li>
            </ul>
            <h3>Les facteurs non modifiables</h3>
            <ul>
              <li>Âge supérieur à 45 ans</li>
              <li>Antécédents familiaux de diabète de type 2</li>
              <li>Origines ethniques (Asie du Sud, Afrique subsaharienne, Antilles)</li>
              <li>Diabète gestationnel antérieur</li>
            </ul>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
          <h2 className="text-xl font-bold text-slate-800 mb-5 flex items-center gap-2">
            <Pill className="w-5 h-5 text-blue-600" /> Stratégie thérapeutique 2024
          </h2>
          <div className="space-y-4">
            {[
              { step: "1re ligne", label: "Metformine + hygiène de vie", detail: "Réduction de 1 à 2 % de l'HbA1c, neutre sur le poids, faible coût" },
              { step: "2e ligne", label: "GLP-1 (sémaglutide, liraglutide) ou GIP/GLP-1 (tirzepatide)", detail: "Si HbA1c non contrôlée ou obésité associée — remboursé depuis 2024" },
              { step: "3e ligne", label: "SGLT-2 (dapagliflozine, empagliflozine)", detail: "Bénéfices cardiovasculaires et rénaux démontrés — recommandé si insuffisance cardiaque" },
              { step: "4e ligne", label: "Insulinothérapie", detail: "Indiquée si HbA1c &gt; 10 % ou insuffisance pancréatique avancée" },
            ].map((item) => (
              <div key={item.step} className="flex gap-4">
                <span className="flex-shrink-0 w-16 text-xs font-bold text-emerald-700 bg-emerald-50 rounded-lg flex items-center justify-center py-1 px-2 text-center">
                  {item.step}
                </span>
                <div>
                  <p className="font-semibold text-slate-800 text-sm">{item.label}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
          <h2 className="text-xl font-bold text-slate-800 mb-5 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-teal-600" /> Prévention : les preuves
          </h2>
          <div className="prose-article">
            <p>Le <strong>Programme de Prévention du Diabète (DPP)</strong>, étude randomisée de référence (NEJM, 2002), a démontré qu'une intervention intensive sur le mode de vie (perte de 5-7 % du poids + 150 min/semaine d'activité physique) réduisait l'incidence du diabète de <strong>58 %</strong> chez les personnes prédiabétiques, contre 31 % avec la metformine seule.</p>
            <p>Ces résultats ont été confirmés par de multiples études européennes et asiatiques, et constituent la base des programmes nationaux de prévention actuels (Programme STOP-DIABETE, HAS 2024).</p>
          </div>
        </div>

        <div className="flex gap-4 flex-wrap">
          <Link href="/types-diabete" className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl border border-slate-200 text-slate-600 font-semibold text-sm hover:bg-slate-50 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Retour
          </Link>
          <Link href="/nutrition" className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold text-sm hover:-translate-y-0.5 transition-all">
            Nutrition & Mode de vie →
          </Link>
        </div>
      </div>
    </div>
  );
}
