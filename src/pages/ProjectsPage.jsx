import React, { useState } from 'react';
import { FolderGit2, Filter, Sparkles, Layers, Shield, Cpu, Code2 } from 'lucide-react';
import SEOHead from '../components/common/SEOHead';
import Badge from '../components/common/Badge';
import ProjectCard from '../components/common/ProjectCard';
import { projectsData, projectCategories } from '../data/projectsData';
import { siteConfig } from '../config/siteConfig';

export default function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProjects = selectedCategory === "All"
    ? projectsData
    : projectsData.filter(p => p.category === selectedCategory);

  return (
    <>
      <SEOHead
        title="Software Projects & Open Source | DEV CYPHER - Bright Bentum Eshun"
        description="Explore public GitHub projects by Bright Bentum Eshun (phantom-cypher / DEV CYPHER), including P.H.A.N.T.O.M., MERRYME, PulseMeet, StrideBoard, Kith Social, and Atelier Goods."
        path="/projects"
        ogType="website"
      />

      <main className="pt-32 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header */}
          <div className="max-w-3xl mb-12">
            <div className="flex items-center gap-2 mb-3">
              <Badge variant="cyan" dot={true} size="sm">
                PORTFOLIO & SPRINT REPOSITORIES
              </Badge>
              <span className="text-xs font-mono text-slate-400">Verifiable Development</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-display font-extrabold text-white mb-6">
              Projects & <span className="text-gradient-cyan">Engineering Labs</span>
            </h1>
            <p className="text-lg text-slate-300 leading-relaxed">
              Showcasing software projects built to solve practical challenges in educational technology, localized artificial intelligence, and cybersecurity. Projects in active development are distinguished transparently from upcoming conceptual sandboxes.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="mb-12 bg-[#0c1326] p-4 rounded-2xl border border-[#162340] flex flex-wrap items-center gap-2">
            <span className="text-xs font-mono text-slate-400 mr-2 flex items-center gap-1.5 pl-2">
              <Filter className="w-3.5 h-3.5 text-cyan-400" />
              <span>Filter Projects:</span>
            </span>
            {projectCategories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-mono font-medium transition-all ${
                  selectedCategory === category
                    ? 'bg-cyan-500 text-slate-950 font-bold shadow-[0_0_15px_rgba(0,242,254,0.3)]'
                    : 'bg-[#080d1a] border border-[#162340] text-slate-300 hover:text-white hover:border-slate-600'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>

          {/* Development Transparency Banner */}
          <div className="bg-[#080d1a] border border-[#162340] rounded-2xl p-8 max-w-4xl mx-auto">
            <div className="flex flex-col sm:flex-row items-center gap-6">
              <div className="w-14 h-14 rounded-2xl bg-[#0c1326] border border-cyan-500/30 flex items-center justify-center text-cyan-400 shrink-0 shadow-[0_0_20px_rgba(0,242,254,0.15)]">
                <FolderGit2 className="w-7 h-7" />
              </div>
              <div className="space-y-2 text-center sm:text-left">
                <h3 className="text-lg font-display font-bold text-white">
                  Public GitHub Repositories (phantom-cypher)
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  All featured projects—including <strong>P.H.A.N.T.O.M.</strong>, <strong>MERRYME</strong>, <strong>PulseMeet</strong>, and <strong>StrideBoard</strong>—are hosted publicly under{' '}
                  <a
                    href={siteConfig.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-cyan-400 hover:text-cyan-300 underline"
                  >
                    github.com/phantom-cypher
                  </a>{' '}
                  for code inspection, cloning, and collaboration.
                </p>
              </div>
            </div>
          </div>

        </div>
      </main>
    </>
  );
}
