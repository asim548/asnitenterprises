import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CheckCircle, ArrowRight } from 'lucide-react';
import { services, getServiceBySlug } from '../../../data/services';

export async function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }) {
  const service = getServiceBySlug(params.slug);
  if (!service) return { title: 'Service Not Found' };
  return {
    title: `${service.title} | ASNIT Enterprises & Consultants`,
    description: service.shortDesc,
  };
}

export default function ServiceDetailPage({ params }) {
  const service = getServiceBySlug(params.slug);
  if (!service) notFound();

  const relatedServices = services
    .filter((s) => s.slug !== service.slug)
    .slice(0, 4);

  return (
    <>
      <section className="bg-navy-700 py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-4">
            <span className="text-4xl">{service.icon}</span>
            <div>
              <p className="text-gold-400 text-sm font-medium mb-1">Our Services</p>
              <h1 className="text-3xl lg:text-4xl font-bold text-white">{service.title}</h1>
            </div>
          </div>
          <p className="text-gray-300 max-w-3xl text-lg">{service.shortDesc}</p>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-bold text-navy-700 mb-6">Capabilities</h2>
              <ul className="space-y-3">
                {service.capabilities.map((capability) => (
                  <li key={capability} className="flex gap-3 text-gray-600">
                    <CheckCircle className="w-5 h-5 text-gold-500 shrink-0 mt-0.5" />
                    <span>{capability}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-12 bg-navy-50 rounded-lg p-8">
                <h3 className="text-lg font-semibold text-navy-700 mb-2">
                  Ready to discuss your requirements?
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  Our engineering team is available for project consultation, feasibility studies, and technical advisory services.
                </p>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 bg-gold-500 hover:bg-gold-600 text-navy-900 font-semibold px-6 py-3 rounded transition-colors"
                >
                  Contact Us <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <aside>
              <div className="bg-white border border-gray-200 rounded-lg p-6 sticky top-24">
                <h3 className="text-lg font-semibold text-navy-700 mb-4">Related Services</h3>
                <ul className="space-y-3">
                  {relatedServices.map((related) => (
                    <li key={related.slug}>
                      <Link
                        href={`/services/${related.slug}`}
                        className="flex items-center gap-2 text-sm text-gray-600 hover:text-gold-600 transition-colors"
                      >
                        <span>{related.icon}</span>
                        {related.title}
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-1 text-sm font-medium text-gold-600 mt-6 hover:text-gold-500"
                >
                  All Services <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
