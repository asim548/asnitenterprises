import HeroSection from '../../components/HeroSection';
import { Handshake } from 'lucide-react';

export const metadata = {
  title: 'About Us | ASNIT Enterprises & Consultants',
  description: 'Learn about ASNIT Enterprises & Consultants — a multi-disciplinary engineering and consultancy firm headquartered in Multan, Pakistan.',
};

const coreValues = [
  {
    title: 'Engineering Excellence',
    description: 'We hold ourselves to the highest technical standards on every project, with precision, care, and professional pride.',
    icon: '⚡',
  },
  {
    title: 'Professional Integrity',
    description: 'We conduct all business with transparency, honesty, and ethical rigour — honoring our commitments without compromise.',
    icon: '🤝',
  },
  {
    title: 'Continuous Innovation',
    description: 'We invest in emerging technologies and evolving methodologies to deliver solutions fit for today and scalable for the future.',
    icon: '🔄',
  },
  {
    title: 'Client-Centric Delivery',
    description: 'Our clients\' objectives are our objectives. We structure teams and processes around achieving measurable outcomes.',
    icon: '🎯',
  },
  {
    title: 'Sustainability & Responsibility',
    description: 'We design infrastructure with a long-term perspective — minimizing environmental impact and optimizing lifecycle costs.',
    icon: '🌍',
  },
  {
    title: 'Safety Without Compromise',
    description: 'Health, safety, and environmental compliance are non-negotiable — embedded from planning through handover.',
    icon: '🛡️',
  },
];

const strengths = [
  {
    title: 'Multi-Disciplinary Engineering',
    description: 'Power engineering, electrical infrastructure, IT systems, smart grid technologies, and telecommunications — integrated single-source solutions.',
  },
  {
    title: 'End-to-End Project Delivery',
    description: 'From feasibility and design through procurement, construction, testing, commissioning, and O&M — eliminating coordination risk.',
  },
  {
    title: 'Digital & Smart Grid Expertise',
    description: 'Demonstrated proficiency in AMI, GIS, SCADA, TMS, and digital energy management platforms for utility transformation.',
  },
  {
    title: 'Rigorous Quality Management',
    description: 'Adherence to TQM principles and compliance with IEC, IEEE, and NEPRA standards on every engagement.',
  },
  {
    title: 'Strategic Technology Partnerships',
    description: 'Alliances with ORBIQE Technologies, IREC International, and PAK Engineering extend technical capacity for national programs.',
  },
  {
    title: 'Value Engineering & Cost Discipline',
    description: 'Rigorous value engineering and procurement discipline deliver optimized infrastructure within budget constraints.',
  },
  {
    title: 'Experienced Licensed Professionals',
    description: 'PEC-registered engineers and internationally trained specialists with deep experience across utility and industrial sectors.',
  },
  {
    title: 'Proven Public Sector Credibility',
    description: 'Successfully delivered assignments for DISCOs, government agencies, and national infrastructure programs.',
  },
];

const partnerships = [
  {
    name: 'ORBIQE Technologies Pvt. Limited',
    description: 'Digital solutions, automation, smart metering, and smart grid integration platforms.',
  },
  {
    name: 'IREC International',
    description: 'International engineering standards, renewable energy systems, and professional capacity development.',
  },
  {
    name: 'PAK Engineering',
    description: 'Civil and electromechanical construction, infrastructure delivery, and EPC support services.',
  },
];

export default function AboutPage() {
  return (
    <>
      <HeroSection
        title="About ASNIT"
        subtitle="Power Solution and Total Quality Management — Engineering Consultancy & EPC Contractor"
        compact
        backgroundImage="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&q=80"
      />

      <section className="py-16 lg:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-navy-700 mb-6">Company Overview</h2>
          <div className="space-y-4 text-gray-600 leading-relaxed">
            <p>
              ASNIT Enterprises &amp; Consultants is a professionally registered, multi-disciplinary engineering and consultancy firm headquartered in Multan, Pakistan. The company delivers integrated, end-to-end solutions across the power sector, electrical infrastructure, information technology, and telecommunications domains — serving government utilities, industrial corporations, public agencies, and private enterprises throughout Pakistan.
            </p>
            <p>
              Founded on a culture of technical excellence, innovation, and professional integrity, ASNIT has established a strong reputation as a reliable engineering partner for complex, large-scale national infrastructure programs. Our service portfolio spans the complete project lifecycle — from feasibility assessment and design engineering through procurement, construction, testing, commissioning, and long-term operations and maintenance support.
            </p>
            <p>
              ASNIT&apos;s team comprises Pakistan Engineering Council (PEC) registered engineers, certified project managers, domain specialists, and technical professionals with extensive sector-specific experience across power distribution utilities (DISCOs), grid infrastructure, smart grid and digital energy systems, industrial electrification, and enterprise IT solutions. All services are delivered in strict conformance with national regulatory requirements and applicable international engineering standards, including IEC, IEEE, and NEPRA technical codes.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white border-2 border-navy-700 rounded-lg p-8">
              <h3 className="text-xl font-bold text-navy-700 mb-4">Our Vision</h3>
              <p className="text-gray-600 leading-relaxed">
                To be the pre-eminent engineering and infrastructure consultancy in the region — recognized for innovation, technical excellence, and the consistent delivery of sustainable power, digital, and infrastructure solutions that advance national progress and raise the quality of life for the communities we serve.
              </p>
            </div>
            <div className="bg-white border-2 border-navy-700 rounded-lg p-8">
              <h3 className="text-xl font-bold text-navy-700 mb-4">Our Mission</h3>
              <p className="text-gray-600 leading-relaxed">
                To deliver world-class engineering, consultancy, and infrastructure solutions across the power, technology, and industrial sectors — through the disciplined application of advanced technical expertise, rigorous quality management, and a client-centric approach — creating lasting value for our stakeholders and contributing meaningfully to Pakistan&apos;s sustainable development.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-navy-700 text-center mb-12">Core Values</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {coreValues.map((value) => (
              <div key={value.title} className="bg-white border border-gray-100 rounded-lg p-6 shadow-sm">
                <span className="text-2xl mb-3 block">{value.icon}</span>
                <h3 className="text-lg font-semibold text-navy-700 mb-2">{value.title}</h3>
                <p className="text-sm text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-navy-700 text-center mb-4">Company Strengths</h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Differentiated value proposition built on deep sector expertise, integrated delivery capability, and proven technical proficiency.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {strengths.map((strength) => (
              <div key={strength.title} className="bg-white rounded-lg p-5 border border-gray-100 shadow-sm">
                <h3 className="text-sm font-semibold text-navy-700 mb-2">{strength.title}</h3>
                <p className="text-xs text-gray-600 leading-relaxed">{strength.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-navy-700 text-center mb-12">Strategic Partnerships</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {partnerships.map((partner) => (
              <div key={partner.name} className="text-center p-8 border border-gray-200 rounded-lg">
                <div className="w-14 h-14 rounded-full bg-navy-50 flex items-center justify-center mx-auto mb-4">
                  <Handshake className="w-7 h-7 text-gold-500" />
                </div>
                <h3 className="text-lg font-semibold text-navy-700 mb-2">{partner.name}</h3>
                <p className="text-sm text-gray-600">{partner.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
