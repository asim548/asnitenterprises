import { sectorColorMap } from '@/data/projects';
import ProjectImage from './ProjectImage';

export default function ProjectCard({ title, sector, sectorColor, scope, client, image }) {
  const badgeClass = sectorColorMap[sectorColor] || 'bg-gray-100 text-gray-800';

  return (
    <article className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
      <div className="relative h-52 overflow-hidden bg-navy-50">
        <ProjectImage src={image} alt={title} />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-900/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>
      <div className="p-5">
        <span className={`inline-block text-xs font-semibold px-2.5 py-1 rounded-full mb-3 ${badgeClass}`}>
          {sector}
        </span>
        <h3 className="text-lg font-semibold text-navy-700 mb-2">{title}</h3>
        <p className="text-sm text-gray-600 mb-3 line-clamp-3">{scope}</p>
        <p className="text-xs text-gray-500">
          <span className="font-medium text-navy-700">Client:</span> {client}
        </p>
      </div>
    </article>
  );
}
