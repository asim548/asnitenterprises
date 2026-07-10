import Image from 'next/image';
import Link from 'next/link';

export default function HeroSection({
  title,
  subtitle,
  showCTA = false,
  compact = false,
  backgroundImage = 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=1920&q=80',
}) {
  return (
    <section className={`relative flex items-center justify-center overflow-hidden ${compact ? 'min-h-[40vh]' : 'min-h-[90vh]'}`}>
      <Image
        src={backgroundImage}
        alt="Engineering and power infrastructure"
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-navy-700/80 grid-pattern" />
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-20">
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6 animate-fade-in-up text-balance">
          {title}
        </h1>
        {subtitle && (
          <p className="text-lg sm:text-xl text-gray-200 mb-8 max-w-2xl mx-auto animate-fade-in-up text-balance" style={{ animationDelay: '0.15s' }}>
            {subtitle}
          </p>
        )}
        {showCTA && (
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            <Link
              href="/services"
              className="bg-gold-500 hover:bg-gold-600 text-navy-900 font-semibold px-8 py-3.5 rounded transition-colors"
            >
              View Our Services
            </Link>
            <Link
              href="/contact"
              className="border-2 border-white text-white hover:bg-white hover:text-navy-700 font-semibold px-8 py-3.5 rounded transition-colors"
            >
              Contact Us
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
