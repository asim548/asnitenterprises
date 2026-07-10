import HeroSection from '../../components/HeroSection';
import TeamCard, { TechTeamCard } from '../../components/TeamCard';
import { team, techTeam } from '../../data/team';

export const metadata = {
  title: 'Leadership Team | ASNIT Enterprises & Consultants',
  description: 'Meet the experienced leadership team at ASNIT — licensed engineers and seasoned professionals driving engineering excellence across Pakistan.',
};

export default function TeamPage() {
  const ceo = team.find((member) => member.isCEO);
  const leadership = team.filter((member) => !member.isCEO);

  return (
    <>
      <HeroSection
        title="Our Leadership Team"
        subtitle="Licensed engineers and seasoned business professionals ensuring senior leadership engagement across all strategic accounts and major project programs."
        compact
        backgroundImage="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&q=80"
      />

      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 mb-16">
            <TeamCard {...ceo} />
          </div>

          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold text-navy-700 mb-2">Senior Leadership</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Experienced engineers and program managers delivering complex infrastructure programs.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {leadership.map((member) => (
              <TeamCard key={member.name} {...member} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="inline-block text-xs font-semibold uppercase tracking-wider text-gold-600 bg-gold-500/10 px-4 py-1.5 rounded-full mb-4">
              Digital Presence
            </span>
            <h2 className="text-2xl lg:text-3xl font-bold text-navy-700 mb-2">Website Powered By</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              A modern, secure platform built to reflect ASNIT&apos;s engineering excellence and professional standards.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            {techTeam.map((member) => (
              <TechTeamCard key={member.name} {...member} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
