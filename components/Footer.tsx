import Link from "next/link";
import { Activity, Heart, ExternalLink } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400 mt-24">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center">
                <Activity className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-xl text-white">
                Diabète<span className="text-emerald-400">+</span>Info
              </span>
            </Link>
            <p className="text-sm leading-relaxed mb-6">
              Informations médicales fiables sur le diabète, basées sur des études scientifiques
              publiées dans des revues à comité de lecture.
            </p>
            <div className="flex items-center gap-2 text-xs bg-slate-800 rounded-xl px-4 py-3">
              <Heart className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
              <span>Contenu rédigé par des professionnels de santé</span>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-semibold text-white mb-5 text-sm uppercase tracking-widest">Navigation</h3>
            <ul className="space-y-3 text-sm">
              {[
                { label: "Accueil", href: "/" },
                { label: "Actualités & Études", href: "/actualites" },
                { label: "Types de diabète", href: "/types-diabete" },
                { label: "Nutrition & Mode de vie", href: "/nutrition" },
                { label: "Outils & Ressources", href: "/outils" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:text-emerald-400 transition-colors duration-150"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Types */}
          <div>
            <h3 className="font-semibold text-white mb-5 text-sm uppercase tracking-widest">Types de diabète</h3>
            <ul className="space-y-3 text-sm">
              {[
                { label: "Diabète de type 1", href: "/types-diabete/type-1" },
                { label: "Diabète de type 2", href: "/types-diabete/type-2" },
                { label: "Diabète gestationnel", href: "/types-diabete/gestationnel" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-emerald-400 transition-colors duration-150">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-semibold text-white mb-5 text-sm uppercase tracking-widest">Ressources officielles</h3>
            <ul className="space-y-3 text-sm">
              {[
                { label: "Fédération Française des Diabétiques", href: "https://www.federationdesdiabetiques.org" },
                { label: "Société Francophone du Diabète", href: "https://www.sfdiabete.org" },
                { label: "American Diabetes Association", href: "https://diabetes.org" },
                { label: "IDF – International Diabetes Federation", href: "https://idf.org" },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-emerald-400 transition-colors duration-150 flex items-center gap-1.5"
                  >
                    {link.label}
                    <ExternalLink className="w-3 h-3 opacity-50" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Disclaimer + bottom bar */}
      <div className="border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
            <p className="text-slate-500 text-center md:text-left">
              ⚕️ Ce site est à visée informative uniquement. Consultez toujours un professionnel de santé pour votre traitement.
            </p>
            <p className="text-slate-600 whitespace-nowrap">
              © {new Date().getFullYear()} Diabète+Info — Tous droits réservés
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
