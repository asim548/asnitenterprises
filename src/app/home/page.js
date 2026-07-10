import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Award, Shield, Wrench, MessageCircle } from 'lucide-react';
import HeroSection from '../../components/HeroSection';
import StatsBar from '../../components/StatsBar';
import ServiceCard from '../../components/ServiceCard';
import ProjectCard from '../../components/ProjectCard';
import { services, homepageServices } from '../../data/services';
import { projects } from '../../data/projects';

export const metadata = {
  title: 'Home | ASNIT Enterprises & Consultants',
  description:
    "ASNIT Enterprises & Consultants — Pakistan's trusted engineering and consultancy firm specializing in power distribution, smart grid, IT solutions, and renewable energy.",
};

const whyChoose = [
  {
    icon: Award,
    title: 'PEC Registered Engineers',
    description: 'Licensed professionals with deep sector-specific experience across power, IT, and infrastructure.',
  },
  {
    icon: Shield,
    title: 'IEC/IEEE/NEPRA Compliant',
    description: 'All services delivered in strict conformance with national regulatory and international engineering standards.',
  },
  {
    icon: Wrench,
    title: 'End-to-End Project Delivery',
    description: 'From feasibility through commissioning and O&M — single-source accountability for complex programs.',
  },
];

const clients = [
  'IESCO', 'LESCO', 'FESCO', 'MEPCO', 'GEPCO', 'PESCO', 'QESCO', 'HESCO',
  'NEPRA', 'WAPDA', 'ADB', 'World Bank', 'USAID',
];

const WHATSAPP_URL = 'https://wa.me/923430038428?text=Hello%20ASNIT%2C%20I%20would%20like%20to%20inquire%20about%20your%20services.';

export default function HomePage() {
  const featuredServices = homepageServices.map((slug) =>
    services.find((s) => s.slug === slug)
  );
  const featuredProjects = projects.slice(0, 3);

  return (
    <>
      <HeroSection
        title="Engineering Excellence. Reliable Delivery. Sustainable Solutions."
        subtitle="Pakistan's trusted partner for power infrastructure, smart grid solutions, and engineering consultancy."
        showCTA
      />

      <StatsBar />

      <section className="py-16 lg:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-navy-700 mb-3">What We Do</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Integrated engineering and technology solutions across Pakistan&apos;s power, IT, telecom, and renewable energy sectors.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredServices.map((service) => (
              <ServiceCard key={service.slug} {...service} />
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-navy-700 font-semibold hover:text-gold-600 transition-colors"
            >
              View All Services <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-navy-700 mb-3">Why Choose ASNIT</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {whyChoose.map((item) => (
              <div key={item.title} className="text-center p-6">
                <div className="w-16 h-16 rounded-full bg-navy-50 flex items-center justify-center mx-auto mb-4">
                  <item.icon className="w-8 h-8 text-gold-500" />
                </div>
                <h3 className="text-lg font-semibold text-navy-700 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-12 gap-4">
            <div>
              <h2 className="text-3xl font-bold text-navy-700 mb-2">Featured Projects</h2>
              <p className="text-gray-600">Representative assignments across Pakistan&apos;s power and infrastructure sectors.</p>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-gold-600 font-semibold hover:text-gold-500"
            >
              View All Projects <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.id} {...project} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-navy-700 text-center mb-10">Trusted By Leading Organizations</h2>
          <div className="flex flex-wrap justify-center gap-3">
            {clients.map((client) => (
              <span
                key={client}
                className="px-4 py-2 bg-navy-50 text-navy-700 text-sm font-semibold rounded border border-navy-100"
              >
                {client}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-navy-700 relative overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-50" />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
            <div className="w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden shrink-0 ring-4 ring-gold-500/40 shadow-2xl">
              <Image
                src="/images/team/nasir-ayaz-khan.png"
                alt="Engr. Nasir Ayaz Khan"
                width={160}
                height={160}
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="text-center md:text-left">
              <blockquote className="text-xl sm:text-2xl text-white font-light italic leading-relaxed mb-6">
                &ldquo;At ASNIT, our work is not simply about executing contracts — it is about building infrastructure that endures.&rdquo;
              </blockquote>
              <div>
                <p className="text-gold-400 font-semibold text-lg">Engr. Nasir Ayaz Khan</p>
                <p className="text-gray-400 text-sm">Chief Executive Officer, ASNIT Enterprises &amp; Consultants</p>
                <p className="text-gray-500 text-xs mt-1">Ex-Chief Executive Officer, MEPCO</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gold-500/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-navy-700 mb-4">
            Ready to start your next project?
          </h2>
          <p className="text-gray-600 mb-8">
            Contact our engineering team for consultancy, EPC delivery, or digital transformation support.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="bg-navy-700 hover:bg-navy-900 text-white font-semibold px-8 py-3.5 rounded transition-colors"
            >
              Contact Us
            </Link>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white font-semibold px-8 py-3.5 rounded transition-colors"
            >
              <MessageCircle className="w-5 h-5" />
              WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
