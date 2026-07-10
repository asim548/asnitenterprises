import HeroSection from '../../components/HeroSection';
import ProjectsGrid from '../../components/ProjectsGrid';

export const metadata = {
  title: 'Projects | ASNIT Enterprises & Consultants',
  description: 'Representative project portfolio across power utilities, smart grid, IT, renewable energy, and infrastructure sectors.',
};

export default function ProjectsPage() {
  return (
    <>
      <HeroSection
        title="Our Projects"
        subtitle="A consistent track record of delivering technically demanding assignments for power distribution utilities, government agencies, and industrial clients."
        compact
        backgroundImage="https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=1920&q=80"
      />

      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ProjectsGrid />
        </div>
      </section>
    </>
  );
}
