import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function ServiceCard({ slug, title, shortDesc, icon }) {
  return (
    <div className="bg-white border border-gray-100 border-l-4 border-l-gold-500 rounded-lg p-6 shadow-sm hover:shadow-lg hover:border-l-gold-400 hover:-translate-y-1 transition-all duration-300 group">
      <div className="w-12 h-12 rounded-full bg-gold-500/10 flex items-center justify-center text-2xl mb-4 group-hover:bg-gold-500/20 transition-colors">
        {icon}
      </div>
      <h3 className="text-lg font-semibold text-navy-700 mb-2">{title}</h3>
      <p className="text-sm text-gray-600 mb-4 line-clamp-2">{shortDesc}</p>
      <Link
        href={`/services/${slug}`}
        className="inline-flex items-center gap-1 text-sm font-medium text-gold-600 hover:text-gold-500 transition-colors"
      >
        Learn More
        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
      </Link>
    </div>
  );
}
