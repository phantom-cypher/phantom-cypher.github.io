import React from 'react';
import { Link } from 'react-router-dom';
import { FolderGit2, ArrowRight } from 'lucide-react';
import ProjectCard from '../common/ProjectCard';
import Badge from '../common/Badge';
import { projectsData } from '../../data/projectsData';

export default function FeaturedProjects() {
  const featured = projectsData.filter((p) => p.featured);

  return (
    <section className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Badge variant="cyan" dot={true}>
                GITHUB PORTFOLIO
              </Badge>
              <span className="text-xs font-mono text-slate-400">Open-Source Releases</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-white">
              Featured <span className="text-gradient-cyan">Projects</span>
            </h2>
            <p className="text-slate-400 text-sm max-w-xl mt-2">
              Public software repositories engineered by Bright Bentum Eshun on GitHub—spanning TypeScript compilers, multilingual EdTech, encrypted WebRTC, and full-stack web apps.
            </p>
          </div>

          <Link
            to="/projects"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0c1326] border border-[#162340] hover:border-cyan-400/50 text-cyan-400 hover:text-white text-sm font-mono transition-all duration-300"
          >
            <span>View All Projects</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          {featured.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

      </div>
    </section>
  );
}
