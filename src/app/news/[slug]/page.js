import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Calendar, User, ArrowRight } from 'lucide-react';
import { newsArticles, getArticleBySlug, formatDate } from '../../../data/news';

export async function generateStaticParams() {
  return newsArticles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }) {
  const article = getArticleBySlug(params.slug);
  if (!article) return { title: 'Article Not Found' };
  return {
    title: `${article.title} | ASNIT News`,
    description: article.excerpt,
  };
}

export default function NewsArticlePage({ params }) {
  const article = getArticleBySlug(params.slug);
  if (!article) notFound();

  const related = newsArticles
    .filter((a) => a.slug !== article.slug)
    .slice(0, 3);

  return (
    <>
      <section className="relative h-64 sm:h-80 lg:h-96">
        <Image
          src={article.image}
          alt={article.title}
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-navy-700/60" />
        <div className="absolute inset-0 flex items-end">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-10 w-full">
            <span className="inline-block text-xs font-semibold px-2.5 py-1 rounded-full bg-gold-500 text-navy-900 mb-3">
              {article.category}
            </span>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white">{article.title}</h1>
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <article className="lg:col-span-2">
              <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-8 pb-6 border-b border-gray-200">
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4" />
                  {formatDate(article.date)}
                </span>
                <span className="flex items-center gap-1.5">
                  <User className="w-4 h-4" />
                  {article.author}
                </span>
                <span className="px-2 py-0.5 bg-navy-50 text-navy-700 rounded text-xs font-medium">
                  {article.category}
                </span>
              </div>

              <div className="prose prose-gray max-w-none">
                {article.body.map((paragraph, index) => (
                  <p key={index} className="text-gray-600 leading-relaxed mb-4">
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="mt-12 bg-navy-50 rounded-lg p-8">
                <h3 className="text-lg font-semibold text-navy-700 mb-2">
                  Interested in learning more?
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  Contact our team to discuss how ASNIT can support your next infrastructure or digital transformation project.
                </p>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 bg-gold-500 hover:bg-gold-600 text-navy-900 font-semibold px-6 py-3 rounded transition-colors"
                >
                  Get In Touch <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </article>

            <aside>
              <div className="bg-white border border-gray-200 rounded-lg p-6 sticky top-24">
                <h3 className="text-lg font-semibold text-navy-700 mb-4">Related Articles</h3>
                <ul className="space-y-4">
                  {related.map((relatedArticle) => (
                    <li key={relatedArticle.slug}>
                      <Link
                        href={`/news/${relatedArticle.slug}`}
                        className="block group"
                      >
                        <p className="text-sm font-medium text-navy-700 group-hover:text-gold-600 transition-colors line-clamp-2">
                          {relatedArticle.title}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">{formatDate(relatedArticle.date)}</p>
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/news"
                  className="inline-flex items-center gap-1 text-sm font-medium text-gold-600 mt-6 hover:text-gold-500"
                >
                  All News <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
