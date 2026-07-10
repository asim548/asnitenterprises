import HeroSection from '../../components/HeroSection';
import NewsCard from '../../components/NewsCard';
import { newsArticles } from '../../data/news';

export const metadata = {
  title: 'News & Updates | ASNIT Enterprises & Consultants',
  description: 'Latest news, project updates, and industry insights from ASNIT Enterprises & Consultants.',
};

export default function NewsPage() {
  const featured = newsArticles.find((a) => a.featured);
  const rest = newsArticles.filter((a) => !a.featured);

  return (
    <>
      <HeroSection
        title="News & Updates"
        subtitle="Project milestones, industry insights, and company announcements from ASNIT."
        compact
        backgroundImage="https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1920&q=80"
      />

      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {featured && (
            <div className="mb-12">
              <NewsCard {...featured} featured />
            </div>
          )}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {rest.map((article) => (
              <NewsCard key={article.slug} {...article} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
