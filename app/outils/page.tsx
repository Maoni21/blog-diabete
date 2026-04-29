"use client";

import { useState } from "react";
import Link from "next/link";
import { Wrench, Calculator, BookOpen, ExternalLink, Info } from "lucide-react";

const glossaire = [
  { terme: "HbA1c", definition: "Hémoglobine glyquée : reflet de la glycémie moyenne sur 2-3 mois. Objectif < 7 % (53 mmol/mol) pour la plupart des diabétiques." },
  { terme: "Glycémie à jeun", definition: "Taux de glucose sanguin mesuré après 8h de jeûne. Normale < 1,0 g/L. Diabète si ≥ 1,26 g/L à deux reprises." },
  { terme: "Index glycémique (IG)", definition: "Mesure de la rapidité avec laquelle un aliment élève la glycémie. Bas (< 55), modéré (55-70), élevé (> 70)." },
  { terme: "Insulinorésistance", definition: "Diminution de la réponse des cellules à l'insuline, forçant le pancréas à en produire davantage. Précède souvent le DT2." },
  { terme: "CGM", definition: "Continuous Glucose Monitoring : surveillance glycémique en continu par capteur sous-cutané (ex : FreeStyle Libre, Dexcom)." },
  { terme: "Peptide C", definition: "Marqueur de la sécrétion résiduelle d'insuline par le pancréas. Bas ou indosable dans le DT1, normal ou élevé dans le DT2." },
  { terme: "Hypoglycémie", definition: "Glycémie < 0,70 g/L (3,9 mmol/L). Sévère si < 0,54 g/L ou nécessite l'aide d'un tiers. Urgence médicale." },
  { terme: "GLP-1", definition: "Glucagon-Like Peptide-1 : hormone incrétine qui stimule l'insuline et réduit le glucagon. Mimée par les analogues (sémaglutide, tirzepatide)." },
  { terme: "Microalbuminurie", definition: "Présence de petites quantités d'albumine dans les urines (30-300 mg/g créatinine). Signe précoce d'atteinte rénale diabétique." },
  { terme: "Neuropathie", definition: "Complication du diabète touchant les nerfs. Peut être périphérique (pieds) ou autonome (cœur, intestins)." },
];

const ressources = [
  { nom: "Fédération Française des Diabétiques", url: "https://www.federationdesdiabetiques.org", desc: "Association de référence pour les patients diabétiques en France" },
  { nom: "Société Francophone du Diabète (SFD)", url: "https://www.sfdiabete.org", desc: "Société savante regroupant professionnels de santé et chercheurs" },
  { nom: "American Diabetes Association", url: "https://diabetes.org", desc: "Standards of Care annuels et recommandations mondiales" },
  { nom: "IDF Diabetes Atlas", url: "https://diabetesatlas.org", desc: "Données épidémiologiques mondiales sur le diabète" },
  { nom: "PubMed / MEDLINE", url: "https://pubmed.ncbi.nlm.nih.gov", desc: "Base de données des publications médicales scientifiques" },
  { nom: "HAS – Recommandations diabète", url: "https://www.has-sante.fr", desc: "Haute Autorité de Santé : guidelines françaises officielles" },
];

function GlycemieCalculator() {
  const [hba1c, setHba1c] = useState("");
  const result = hba1c ? ((parseFloat(hba1c) * 28.7) - 46.7).toFixed(0) : null;

  return (
    <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
      <h3 className="font-bold text-slate-800 mb-2 flex items-center gap-2">
        <Calculator className="w-5 h-5 text-emerald-600" />
        Convertisseur HbA1c → Glycémie moyenne
      </h3>
      <p className="text-sm text-slate-500 mb-6">Estimez votre glycémie moyenne sur 3 mois à partir de votre HbA1c (formule IFCC/ADA).</p>
      <div className="flex gap-4 items-end">
        <div className="flex-1">
          <label className="block text-sm font-semibold text-slate-700 mb-2">HbA1c (%)</label>
          <input
            type="number"
            step="0.1"
            min="4"
            max="15"
            value={hba1c}
            onChange={(e) => setHba1c(e.target.value)}
            placeholder="ex : 7.5"
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 outline-none text-slate-800 transition-all"
          />
        </div>
        {result && (
          <div className="flex-1 bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-4 border border-emerald-100">
            <p className="text-xs text-emerald-600 font-semibold mb-1">Glycémie moyenne estimée</p>
            <p className="text-2xl font-bold text-emerald-700">{result} mg/dL</p>
            <p className="text-xs text-slate-400 mt-1">{(parseInt(result) / 18).toFixed(1)} mmol/L</p>
          </div>
        )}
      </div>
      {result && (
        <div className="mt-4 p-3 rounded-xl bg-slate-50 text-xs text-slate-500">
          <strong>Interprétation :</strong> {parseInt(result) < 126 ? "🟢 Objectif atteint pour la plupart des patients (< 126 mg/dL = HbA1c < 7 %)" : parseInt(result) < 154 ? "🟡 Contrôle acceptable (HbA1c 7-8 %)" : "🔴 Contrôle insuffisant — consultez votre diabétologue"}
        </div>
      )}
    </div>
  );
}

function IMCCalculator() {
  const [poids, setPoids] = useState("");
  const [taille, setTaille] = useState("");
  const imc = poids && taille ? (parseFloat(poids) / Math.pow(parseFloat(taille) / 100, 2)).toFixed(1) : null;
  const getIMCInfo = (val: number) => {
    if (val < 18.5) return { label: "Insuffisance pondérale", color: "text-blue-600", risk: "Risque faible DT2" };
    if (val < 25) return { label: "Poids normal", color: "text-emerald-600", risk: "Risque faible DT2" };
    if (val < 30) return { label: "Surpoids", color: "text-amber-600", risk: "Risque modéré DT2 (+2x)" };
    return { label: "Obésité", color: "text-red-600", risk: "Risque élevé DT2 (+7x)" };
  };

  return (
    <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
      <h3 className="font-bold text-slate-800 mb-2 flex items-center gap-2">
        <Calculator className="w-5 h-5 text-teal-600" />
        Calculateur IMC & risque diabète
      </h3>
      <p className="text-sm text-slate-500 mb-6">L'IMC est un facteur de risque majeur du diabète de type 2. Estimez votre risque.</p>
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">Poids (kg)</label>
          <input type="number" value={poids} onChange={(e) => setPoids(e.target.value)} placeholder="ex : 80" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-teal-400 focus:ring-2 focus:ring-teal-100 outline-none text-slate-800 transition-all" />
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">Taille (cm)</label>
          <input type="number" value={taille} onChange={(e) => setTaille(e.target.value)} placeholder="ex : 175" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-teal-400 focus:ring-2 focus:ring-teal-100 outline-none text-slate-800 transition-all" />
        </div>
      </div>
      {imc && (() => {
        const info = getIMCInfo(parseFloat(imc));
        return (
          <div className="bg-gradient-to-br from-teal-50 to-emerald-50 rounded-xl p-4 border border-teal-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-teal-600 font-semibold mb-1">Votre IMC</p>
                <p className={`text-3xl font-bold ${info.color}`}>{imc}</p>
                <p className={`text-sm font-semibold mt-1 ${info.color}`}>{info.label}</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-slate-400 mb-1">Risque diabète type 2</p>
                <p className={`text-sm font-bold ${info.color}`}>{info.risk}</p>
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
}

export default function OutilsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const filtered = glossaire.filter(
    (g) =>
      g.terme.toLowerCase().includes(searchTerm.toLowerCase()) ||
      g.definition.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      {/* Header */}
      <section className="bg-gradient-to-br from-amber-500 to-orange-600 py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center">
              <Wrench className="w-6 h-6 text-white" />
            </div>
            <span className="text-amber-200 font-semibold text-sm uppercase tracking-widest">Section</span>
          </div>
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4">Outils & Ressources</h1>
          <p className="text-amber-100 text-lg max-w-2xl leading-relaxed">
            Calculateurs médicaux, glossaire des termes diabétologiques et liens vers les organisations de référence.
          </p>
        </div>
      </section>

      {/* Calculators */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-10">
          <p className="text-amber-600 font-semibold text-sm uppercase tracking-widest mb-2">Calculateurs</p>
          <h2 className="text-2xl font-bold text-slate-800">Outils interactifs</h2>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <GlycemieCalculator />
          <IMCCalculator />
        </div>
        <div className="mt-4 flex items-start gap-2 text-xs text-slate-400 bg-slate-50 rounded-xl p-4">
          <Info className="w-4 h-4 flex-shrink-0 mt-0.5" />
          Ces calculateurs sont fournis à titre indicatif uniquement. Ils ne remplacent pas un bilan médical réalisé par un professionnel de santé.
        </div>
      </section>

      {/* Glossaire */}
      <section className="bg-white border-y border-slate-100 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <p className="text-amber-600 font-semibold text-sm uppercase tracking-widest mb-1">Lexique médical</p>
              <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
                <BookOpen className="w-6 h-6 text-amber-500" /> Glossaire du diabète
              </h2>
            </div>
            <input
              type="text"
              placeholder="Rechercher un terme..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:border-amber-400 focus:ring-2 focus:ring-amber-100 outline-none w-full sm:w-64 transition-all"
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filtered.map((g) => (
              <div key={g.terme} className="rounded-2xl border border-slate-100 bg-slate-50 p-5">
                <p className="font-bold text-slate-800 text-sm mb-1.5">{g.terme}</p>
                <p className="text-sm text-slate-500 leading-relaxed">{g.definition}</p>
              </div>
            ))}
            {filtered.length === 0 && (
              <div className="col-span-2 text-center py-8 text-slate-400 text-sm">
                Aucun terme trouvé pour &quot;{searchTerm}&quot;
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Ressources */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-8">
          <p className="text-amber-600 font-semibold text-sm uppercase tracking-widest mb-2">Liens utiles</p>
          <h2 className="text-2xl font-bold text-slate-800">Ressources officielles</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {ressources.map((r) => (
            <a
              key={r.nom}
              href={r.url}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white rounded-2xl border border-slate-100 p-6 card-hover shadow-sm group"
            >
              <div className="flex items-start justify-between mb-3">
                <p className="font-bold text-slate-800 text-sm group-hover:text-emerald-700 transition-colors leading-snug">{r.nom}</p>
                <ExternalLink className="w-4 h-4 text-slate-300 group-hover:text-emerald-500 flex-shrink-0 ml-2 transition-colors" />
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">{r.desc}</p>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
