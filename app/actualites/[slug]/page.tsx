import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Clock, Calendar, User, BookOpen, ExternalLink } from "lucide-react";
import { getArticleBySlug, articles } from "@/lib/articles";
import { formatDate } from "@/lib/utils";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return { title: "Article introuvable" };
  return {
    title: article.title,
    description: article.excerpt,
  };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  // Parse simple markdown-like content into HTML sections
  const renderContent = (content: string) => {
    const lines = content.trim().split("\n");
    const elements: React.ReactNode[] = [];
    let key = 0;
    let listItems: string[] = [];

    const flushList = () => {
      if (listItems.length > 0) {
        elements.push(
          <ul key={key++}>
            {listItems.map((li, i) => (
              <li key={i}>{li}</li>
            ))}
          </ul>
        );
        listItems = [];
      }
    };

    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed) {
        flushList();
        continue;
      }
      if (trimmed.startsWith("## ")) {
        flushList();
        elements.push(<h2 key={key++}>{trimmed.slice(3)}</h2>);
      } else if (trimmed.startsWith("### ")) {
        flushList();
        elements.push(<h3 key={key++}>{trimmed.slice(4)}</h3>);
      } else if (trimmed.startsWith("> ")) {
        flushList();
        elements.push(<blockquote key={key++}>{trimmed.slice(2)}</blockquote>);
      } else if (trimmed.startsWith("- ")) {
        listItems.push(trimmed.slice(2));
      } else if (trimmed.startsWith("**") && trimmed.endsWith("**")) {
        flushList();
        elements.push(<p key={key++}><strong>{trimmed.slice(2, -2)}</strong></p>);
      } else {
        flushList();
        // Handle inline bold **text**
        const parts = trimmed.split(/\*\*(.*?)\*\*/g);
        elements.push(
          <p key={key++}>
            {parts.map((part, i) =>
              i % 2 === 1 ? <strong key={i}>{part}</strong> : part
            )}
          </p>
        );
      }
    }
    flushList();
    return elements;
  };

  const categoryColors: Record<string, string> = {
    actualites: "bg-blue-50 text-blue-700 border-blue-100",
    nutrition: "bg-emerald-50 text-emerald-700 border-emerald-100",
    "types-diabete": "bg-violet-50 text-violet-700 border-violet-100",
    outils: "bg-amber-50 text-amber-700 border-amber-100",
  };

  return (
    <div className="bg-[#f8fffe]">
      {/* Back + category bar */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-6">
        <Link
          href="/actualites"
          className="inline-flex items-center gap-2 text-slate-500 hover:text-emerald-700 text-sm font-medium transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4" /> Retour aux articles
        </Link>

        <div className="flex flex-wrap items-center gap-3 mb-6">
          <span className={`text-xs font-semibold px-3 py-1.5 rounded-full border ${categoryColors[article.category]}`}>
            {article.categoryLabel}
          </span>
          {article.tags.map((tag) => (
            <span key={tag} className="text-xs px-2.5 py-1 rounded-full bg-slate-100 text-slate-500">
              #{tag}
            </span>
          ))}
        </div>
      </div>

      {/* Article header */}
      <header className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">
        <h1 className="text-3xl lg:text-4xl font-bold text-slate-800 leading-tight mb-6">
          {article.title}
        </h1>

        <p className="text-lg text-slate-500 leading-relaxed mb-8">{article.excerpt}</p>

        {/* Meta */}
        <div className="flex flex-wrap items-center gap-6 text-sm text-slate-500 pb-8 border-b border-slate-200">
          <span className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center">
              <User className="w-4 h-4 text-white" />
            </div>
            <span>
              <strong className="text-slate-700">{article.author}</strong>
              <br />
              <span className="text-xs">{article.authorRole}</span>
            </span>
          </span>
          <span className="flex items-center gap-1.5">
            <Calendar className="w-4 h-4" />
            {formatDate(article.date)}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="w-4 h-4" />
            {article.readingTime} min de lecture
          </span>
          <span className="flex items-center gap-1.5">
            <BookOpen className="w-4 h-4" />
            {article.references.length} références scientifiques
          </span>
        </div>
      </header>

      {/* Main content */}
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">
        <div className="bg-white rounded-3xl p-8 lg:p-12 shadow-sm border border-slate-100">
          <div className="prose-article">
            {renderContent(article.content)}
          </div>
        </div>

        {/* References */}
        <div className="mt-8 bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
          <h2 className="text-lg font-bold text-slate-800 mb-5 flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-emerald-600" />
            Références scientifiques
          </h2>
          <ol className="space-y-3">
            {article.references.map((ref, i) => (
              <li key={i} className="flex gap-3 text-sm text-slate-500 leading-relaxed">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold flex items-center justify-center">
                  {i + 1}
                </span>
                <span>{ref}</span>
              </li>
            ))}
          </ol>
        </div>

        {/* Disclaimer */}
        <div className="mt-6 rounded-2xl bg-amber-50 border border-amber-100 p-6 text-sm text-amber-800">
          <strong>⚕️ Avertissement médical :</strong> Cet article est à visée informative et éducative. Il ne constitue pas un avis médical et ne remplace pas une consultation avec un professionnel de santé qualifié. Consultez votre médecin ou diabétologue pour tout traitement ou décision médicale.
        </div>

        {/* Back link */}
        <div className="mt-8 flex justify-center">
          <Link
            href="/actualites"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold hover:-translate-y-0.5 shadow-lg hover:shadow-emerald-200 transition-all duration-200"
          >
            <ArrowLeft className="w-5 h-5" />
            Voir tous les articles
          </Link>
        </div>
      </article>
    </div>
  );
}
