import { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Zap, AlertCircle, CheckCircle2, FlaskConical } from "lucide-react";

export const metadata: Metadata = {
  title: "Diabète de type 1",
  description: "Comprendre le diabète de type 1 : mécanismes auto-immuns, diagnostic, insulinothérapie et nouvelles thérapies.",
};

export default function Type1Page() {
  return (
    <div className="bg-[#f8fffe]">
      <section className="bg-gradient-to-br from-violet-600 to-purple-700 py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <Link href="/types-diabete" className="inline-flex items-center gap-2 text-violet-200 hover:text-white text-sm mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Types de diabète
          </Link>
          <div className="flex items-center gap-4 mb-6">
            <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center">
              <Zap className="w-7 h-7 text-white" />
            </div>
            <div>
              <p className="text-violet-200 text-sm font-semibold uppercase tracking-widest">5 à 10 % des diabètes</p>
              <h1 className="text-3xl lg:text-4xl font-bold text-white">Diabète de type 1</h1>
            </div>
          </div>
          <p className="text-violet-100 text-lg max-w-2xl leading-relaxed">
            Maladie auto-immune chronique caractérisée par la destruction des cellules bêta du pancréas, entraînant une carence absolue en insuline.
          </p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8">
        {/* Mécanisme */}
        <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
          <h2 className="text-xl font-bold text-slate-800 mb-5 flex items-center gap-2">
            <FlaskConical className="w-5 h-5 text-violet-600" /> Mécanisme auto-immun
          </h2>
          <div className="prose-article">
            <p>Dans le diabète de type 1, le système immunitaire produit des <strong>anticorps anti-îlots de Langerhans</strong> (anti-GAD, anti-IA2, anti-insuline) qui détruisent progressivement les cellules bêta productrices d'insuline. Cette destruction est irréversible et conduit à une <strong>carence absolue en insuline</strong>.</p>
            <p>La maladie résulte d'une combinaison de prédispositions génétiques (gènes HLA de classe II : DR3-DQ2 et DR4-DQ8) et de facteurs environnementaux déclenchants (infections virales, microbiote intestinal, vitamine D).</p>
            <p>Le diagnostic est confirmé par la détection d'auto-anticorps dans le sang, présents dans plus de 90 % des cas au moment du diagnostic.</p>
          </div>
        </div>

        {/* Symptômes & Diagnostic */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
            <h2 className="text-lg font-bold text-slate-800 mb-5 flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-amber-500" /> Symptômes classiques
            </h2>
            <ul className="space-y-3">
              {["Polyurie (urines abondantes et fréquentes)", "Polydipsie (soif intense)", "Perte de poids rapide inexpliquée", "Fatigue et faiblesse musculaire", "Vision trouble", "Acidocétose diabétique (urgence)"].map((s) => (
                <li key={s} className="flex items-start gap-2 text-sm text-slate-600">
                  <span className="w-1.5 h-1.5 rounded-full bg-violet-400 mt-2 flex-shrink-0" />
                  {s}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
            <h2 className="text-lg font-bold text-slate-800 mb-5 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-500" /> Critères de diagnostic
            </h2>
            <ul className="space-y-3">
              {["Glycémie à jeun ≥ 1,26 g/L (7 mmol/L) à deux reprises", "Glycémie ≥ 2,0 g/L 2h après HGPO", "HbA1c ≥ 6,5 % (48 mmol/mol)", "Présence d'auto-anticorps (GAD, IA2, ZnT8)", "Peptide C bas ou indosable"].map((s) => (
                <li key={s} className="flex items-start gap-2 text-sm text-slate-600">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Traitement */}
        <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
          <h2 className="text-xl font-bold text-slate-800 mb-5">Traitement & innovations 2024</h2>
          <div className="prose-article">
            <h3>Insulinothérapie basale-bolus</h3>
            <p>Le traitement repose sur l'administration d'insuline : une insuline lente (glargine, dégludec) en une injection quotidienne, et des insulines rapides (lispro, asparte, glulisine) avant chaque repas, adaptées à la glycémie et à la quantité de glucides ingérée.</p>
            <h3>Systèmes en boucle fermée (pancréas artificiel)</h3>
            <p>Les systèmes AID (Automated Insulin Delivery) combinant capteur CGM, pompe à insuline et algorithme d'IA sont désormais disponibles en France et remboursés depuis 2024 pour les enfants et femmes enceintes. Ces dispositifs permettent un temps dans la cible glycémique supérieur à 75 %.</p>
            <h3>Teplizumab : retarder l'apparition du diabète</h3>
            <p>Le teplizumab (Tzield®), approuvé par la FDA en 2022, est le premier médicament capable de retarder l'apparition du diabète de type 1 chez les personnes à risque élevé (auto-anticorps positifs + prédiabète) de 2 à 3 ans en moyenne.</p>
          </div>
        </div>

        <div className="rounded-2xl bg-violet-50 border border-violet-100 p-6 text-sm text-violet-800">
          <strong>⚕️ Information importante :</strong> Le diabète de type 1 nécessite une prise en charge spécialisée par un diabétologue. Consultez votre médecin pour tout symptôme ou question sur votre traitement.
        </div>

        <div className="flex gap-4">
          <Link href="/types-diabete" className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl border border-slate-200 text-slate-600 font-semibold text-sm hover:bg-slate-50 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Retour
          </Link>
          <Link href="/actualites" className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-violet-500 to-purple-500 text-white font-semibold text-sm hover:-translate-y-0.5 transition-all">
            Lire les dernières études
          </Link>
        </div>
      </div>
    </div>
  );
}
