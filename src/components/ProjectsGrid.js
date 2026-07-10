'use client';

import { useState } from 'react';
import ProjectCard from './ProjectCard';
import { projects, filterCategories } from '../data/projects';

export default function ProjectsGrid() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filtered =
    activeFilter === 'All'
      ? projects
      : projects.filter((p) => p.filterCategory === activeFilter);

  return (
    <>
      <div className="flex flex-wrap justify-center gap-2 mb-12">
        {filterCategories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setActiveFilter(category)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              activeFilter === category
                ? 'bg-navy-700 text-white'
                : 'bg-white text-navy-700 border border-gray-200 hover:border-navy-300'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="text-center text-gray-500 py-12">No projects found in this category.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project) => (
            <ProjectCard key={project.id} {...project} />
          ))}
        </div>
      )}
    </>
  );
}
