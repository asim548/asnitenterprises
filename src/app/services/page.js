import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import HeroSection from '../../components/HeroSection';
import { services, coreBusinessAreas, servicesPageSlugs } from '../../data/services';

export const metadata = {
  title: 'Our Services | ASNIT Enterprises & Consultants',
  description: 'Engineering consultancy, EPC delivery, smart grid solutions, IT, telecom, renewable energy, and O&M services across Pakistan.',
};

export default function ServicesPage() {
  const gridServices = servicesPageSlugs.map((slug) =>
    services.find((s) => s.slug === slug)
  );

  return (
    <>
      <HeroSection
        title="Our Services"
        subtitle="Integrated engineering, consultancy, and infrastructure solutions across Pakistan's power, technology, and industrial sectors."
        compact
        backgroundImage="https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=1920&q=80"
      />

      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-navy-700 text-center mb-12">Core Business Areas</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {coreBusinessAreas.map((area) => (
              <div
                key={area.title}
                className="bg-navy-700 text-white rounded-xl p-8 hover:bg-navy-900 transition-colors"
              >
                <span className="text-3xl mb-4 block">{area.icon}</span>
                <h3 className="text-xl font-semibold mb-3">{area.title}</h3>
                <p className="text-gray-300 text-sm leading-relaxed">{area.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-navy-700 text-center mb-4">Service Catalogue</h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Structured, quality-managed delivery frameworks ensuring consistent outcomes across all project types and scales.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {gridServices.map((service, index) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="bg-white rounded-lg p-6 border border-gray-100 shadow-sm hover:shadow-md hover:border-gold-500/40 transition-all group"
              >
                <span className="text-xs font-bold text-gold-500 mb-2 block">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="text-2xl mb-3 block">{service.icon}</span>
                <h3 className="text-base font-semibold text-navy-700 mb-2 group-hover:text-gold-600 transition-colors">
                  {service.title}
                </h3>
                <p className="text-xs text-gray-600 line-clamp-2 mb-3">{service.shortDesc}</p>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-gold-600">
                  View Details <ArrowRight className="w-3 h-3" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
