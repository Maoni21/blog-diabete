import { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Baby, AlertCircle, Heart } from "lucide-react";

export const metadata: Metadata = {
  title: "Diabète gestationnel",
  description: "Comprendre le diabète gestationnel : diagnostic, risques, prise en charge et suivi post-partum.",
};

export default function GestionnelPage() {
  return (
    <div className="bg-[#f8fffe]">
      <section className="bg-gradient-to-br from-pink-500 to-rose-600 py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <Link href="/types-diabete" className="inline-flex items-center gap-2 text-pink-200 hover:text-white text-sm mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Types de diabète
          </Link>
          <div className="flex items-center gap-4 mb-6">
            <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center">
              <Baby className="w-7 h-7 text-white" />
            </div>
            <div>
              <p className="text-pink-200 text-sm font-semibold uppercase tracking-widest">3 à 8 % des grossesses</p>
              <h1 className="text-3xl lg:text-4xl font-bold text-white">Diabète gestationnel</h1>
            </div>
          </div>
          <p className="text-pink-100 text-lg max-w-2xl leading-relaxed">
            Hyperglycémie diagnostiquée pour la première fois pendant la grossesse, nécessitant une surveillance étroite pour la santé de la mère et de l'enfant.
          </p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8">
        <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
          <h2 className="text-xl font-bold text-slate-800 mb-5 flex items-center gap-2">
            <Baby className="w-5 h-5 text-pink-600" /> Comprendre le diabète gestationnel
          </h2>
          <div className="prose-article">
            <p>Pendant la grossesse, le placenta sécrète des hormones (HPL, progestérone, cortisol) qui induisent une résistance à l'insuline physiologique, permettant au fœtus de bénéficier d'un apport glucidique suffisant. Chez certaines femmes, le pancréas ne parvient pas à compenser cette résistance accrue, entraînant une hyperglycémie.</p>
            <h3>Dépistage (recommandations HAS 2024)</h3>
            <p>Le dépistage est recommandé entre <strong>24 et 28 semaines d'aménorrhée</strong> par une hyperglycémie provoquée par voie orale (HGPO) avec 75 g de glucose pour toutes les femmes enceintes. Le diagnostic est posé si :</p>
            <ul>
              <li>Glycémie à jeun ≥ 0,92 g/L</li>
              <li>Glycémie à 1h ≥ 1,80 g/L</li>
              <li>Glycémie à 2h ≥ 1,53 g/L</li>
            </ul>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
            <h2 className="text-lg font-bold text-slate-800 mb-5 flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-amber-500" /> Risques pour la mère
            </h2>
            <ul className="space-y-2.5 text-sm text-slate-600">
              {["Prééclampsie et hypertension gestationnelle", "Accouchement prématuré", "Césarienne (macrosomie fœtale)", "50 % de risque de diabète type 2 dans les 5-10 ans", "Récidive lors d'une grossesse ultérieure (50 %)"].map(s => (
                <li key={s} className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-pink-400 mt-2 flex-shrink-0" />
                  {s}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
            <h2 className="text-lg font-bold text-slate-800 mb-5 flex items-center gap-2">
              <Heart className="w-5 h-5 text-rose-500" /> Risques pour le bébé
            </h2>
            <ul className="space-y-2.5 text-sm text-slate-600">
              {["Macrosomie (poids de naissance élevé)", "Hypoglycémie néonatale à la naissance", "Détresse respiratoire", "Risque accru d'obésité dans l'enfance", "Prédisposition au diabète type 2 à l'âge adulte"].map(s => (
                <li key={s} className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-400 mt-2 flex-shrink-0" />
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
          <h2 className="text-xl font-bold text-slate-800 mb-5">Prise en charge & suivi</h2>
          <div className="prose-article">
            <h3>1re intention : hygiène de vie</h3>
            <p>Dans 70 à 80 % des cas, une alimentation adaptée (index glycémique bas, répartition des glucides en 3 repas + 2 collations) associée à une activité physique modérée (marche 30 min/jour) suffit à normaliser la glycémie.</p>
            <h3>Insulinothérapie si nécessaire</h3>
            <p>Si les objectifs glycémiques ne sont pas atteints après 1 à 2 semaines de mesures diététiques, une insulinothérapie est introduite. La metformine peut être utilisée en alternative dans certains cas, sous surveillance médicale stricte.</p>
            <h3>Objectifs glycémiques pendant la grossesse</h3>
            <ul>
              <li>Glycémie à jeun &lt; 0,95 g/L</li>
              <li>Glycémie postprandiale 1h &lt; 1,40 g/L</li>
              <li>Glycémie postprandiale 2h &lt; 1,20 g/L</li>
            </ul>
            <h3>Suivi post-partum indispensable</h3>
            <p>Une HGPO est recommandée 6 à 8 semaines après l'accouchement pour dépister un éventuel diabète persistant. Un suivi annuel de la glycémie à jeun est conseillé à vie compte tenu du risque de 50 % de développer un diabète de type 2.</p>
          </div>
        </div>

        <Link href="/types-diabete" className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl border border-slate-200 text-slate-600 font-semibold text-sm hover:bg-slate-50 transition-colors">
          <ArrowLeft className="w-4 h-4" /> Retour aux types de diabète
        </Link>
      </div>
    </div>
  );
}
