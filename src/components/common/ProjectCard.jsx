import React from 'react';
import { Link } from 'react-router-dom';
import { Github, ExternalLink, Sparkles, Layers, ArrowRight } from 'lucide-react';
import Badge from './Badge';

export default function ProjectCard({ project, onSelect = null }) {
  const isUpcoming = project.isPlaceholder || project.statusType === 'upcoming';

  return (
    <article 
      className={`group relative rounded-xl bg-[#0c1326] border transition-all duration-300 flex flex-col justify-between overflow-hidden ${
        isUpcoming 
          ? 'border-[#162340]/80 opacity-90 hover:border-slate-600' 
          : 'border-[#162340] hover:border-cyan-500/50 hover:shadow-[0_0_25px_rgba(0,242,254,0.12)]'
      }`}
    >
      {/* Top subtle glow accent line */}
      <div 
        className={`h-1 w-full bg-gradient-to-r ${
          project.accentColor === 'teal' 
            ? 'from-teal-500 to-emerald-400' 
            : 'from-cyan-500 to-teal-400'
        } opacity-70 group-hover:opacity-100 transition-opacity`} 
      />

      <div className="p-6 flex-1 flex flex-col">
        {/* Header: Category & Status */}
        <div className="flex items-center justify-between gap-2 mb-4">
          <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5 text-cyan-400" />
            {project.category}
          </span>
          <Badge 
            variant={isUpcoming ? 'slate' : (project.accentColor || 'cyan')} 
            dot={!isUpcoming}
            size="sm"
          >
            {project.badge}
          </Badge>
        </div>

        {/* Title & Subtitle */}
        <h3 className="text-xl font-display font-bold text-white group-hover:text-cyan-300 transition-colors mb-1">
          <Link to={`/projects/${project.id}`} className="hover:underline underline-offset-4">
            {project.title}
          </Link>
        </h3>
        <p className="text-xs font-mono text-cyan-400/90 mb-3">
          {project.subtitle}
        </p>

        {/* Description */}
        <p className="text-sm text-slate-300 leading-relaxed mb-6 flex-1">
          {project.shortDescription}
        </p>

        {/* Development Progress Indicator */}
        {project.completionProgress && (
          <div className="mb-5 bg-[#080d1a] p-3 rounded-lg border border-[#162340]">
            <div className="flex items-center justify-between text-xs font-mono mb-1.5">
              <span className="text-slate-400">Milestone Progress</span>
              <span className="text-cyan-400 font-semibold">{project.completionProgress}%</span>
            </div>
            <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-cyan-400 to-teal-400 rounded-full transition-all duration-500"
                style={{ width: `${project.completionProgress}%` }}
              />
            </div>
          </div>
        )}

        {/* Key Highlight Features */}
        {project.keyFeatures && (
          <div className="mb-6 space-y-1.5">
            <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 block mb-1">
              Core Capabilities:
            </span>
            {project.keyFeatures.slice(0, 2).map((feat, idx) => (
              <div key={idx} className="flex items-start gap-2 text-xs text-slate-400">
                <span className="text-cyan-400 mt-0.5">›</span>
                <span className="line-clamp-1">{feat}</span>
              </div>
            ))}
          </div>
        )}

        {/* Tech Stack Badges */}
        <div className="flex flex-wrap gap-1.5 pt-4 border-t border-[#162340]">
          {project.technologies.map((tech) => (
            <span 
              key={tech}
              className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-[#080d1a] border border-[#162340] text-slate-300"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Card Footer: Action Links */}
      <div className="px-6 py-4 bg-[#080d1a]/80 border-t border-[#162340] flex items-center justify-between gap-3 flex-wrap">
        <div className="flex items-center gap-4">
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-300 hover:text-cyan-400 transition-colors"
              title="Inspect project repository"
            >
              <Github className="w-4 h-4" />
              <span>GitHub</span>
            </a>
          ) : (
            <span className="text-xs font-mono text-slate-500 italic">
              Repo staging soon
            </span>
          )}

          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-mono text-cyan-400 hover:text-cyan-300 transition-colors"
              title="Open live deployment"
            >
              <span>Live</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
        </div>

        <Link
          to={`/projects/${project.id}`}
          className="inline-flex items-center gap-1 text-xs font-mono text-teal-400 hover:text-cyan-300 transition-colors group/link"
        >
          <span>Case Study</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover/link:translate-x-0.5 transition-transform" />
        </Link>
      </div>
    </article>
  );
}
