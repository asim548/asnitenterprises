import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Calendar } from 'lucide-react';
import { formatDate } from '@/data/news';

export default function NewsCard({ slug, title, date, category, excerpt, image, featured = false }) {
  if (featured) {
    return (
      <article className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 lg:flex group">
        <div className="relative lg:w-1/2 h-64 lg:h-auto min-h-[280px]">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 1024px) 100vw, 50vw"
            priority
          />
        </div>
        <div className="lg:w-1/2 p-8 flex flex-col justify-center">
          <span className="inline-block w-fit text-xs font-semibold px-2.5 py-1 rounded-full bg-gold-500/10 text-gold-600 mb-3">
            {category}
          </span>
          <h2 className="text-2xl font-bold text-navy-700 mb-3 group-hover:text-navy-500 transition-colors">
            {title}
          </h2>
          <div className="flex items-center gap-2 text-xs text-gray-500 mb-4">
            <Calendar className="w-3.5 h-3.5" />
            {formatDate(date)}
          </div>
          <p className="text-gray-600 mb-6 line-clamp-3">{excerpt}</p>
          <Link
            href={`/news/${slug}`}
            className="inline-flex items-center gap-1 text-sm font-semibold text-gold-600 hover:text-gold-500"
          >
            Read More <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </article>
    );
  }

  return (
    <article className="bg-white rounded-lg overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition-shadow group">
      <div className="relative h-44">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>
      <div className="p-5">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-navy-50 text-navy-700">
            {category}
          </span>
          <span className="text-xs text-gray-500">{formatDate(date)}</span>
        </div>
        <h3 className="text-base font-semibold text-navy-700 mb-2 line-clamp-2 group-hover:text-navy-500 transition-colors">
          {title}
        </h3>
        <p className="text-sm text-gray-600 mb-4 line-clamp-2">{excerpt}</p>
        <Link
          href={`/news/${slug}`}
          className="inline-flex items-center gap-1 text-sm font-medium text-gold-600 hover:text-gold-500"
        >
          Read More <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </article>
  );
}
