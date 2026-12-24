import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Github, ExternalLink, Layers, CheckCircle2, Cpu, Terminal } from 'lucide-react';
import SEOHead from '../components/common/SEOHead';
import Badge from '../components/common/Badge';
import { projectsData } from '../data/projectsData';
import { siteConfig } from '../config/siteConfig';

export default function ProjectDetailPage() {
  const { id } = useParams();
  const project = projectsData.find((p) => p.id === id);

  if (!project) {
    return (
      <>
        <SEOHead
          title="Project Not Found | DEV CYPHER"
          description="The requested project case study could not be located."
          path={`/projects/${id || ''}`}
        />
        <main className="pt-36 pb-24">
          <div className="max-w-2xl mx-auto px-4 text-center space-y-6">
            <Badge variant="cyan" size="sm">404 // CASE STUDY NOT FOUND</Badge>
            <h1 className="text-3xl sm:text-4xl font-display font-bold text-white">
              Project Not Found
            </h1>
            <p className="text-slate-400 text-sm">
              That project dossier does not exist or may have been renamed.
            </p>
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-teal-500 text-slate-950 font-bold text-sm"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to All Projects</span>
            </Link>
          </div>
        </main>
      </>
    );
  }

  const otherProjects = projectsData.filter((p) => p.id !== project.id).slice(0, 2);

  const projectJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareSourceCode',
    name: project.title,
    description: project.fullDescription,
    codeRepository: project.githubUrl || undefined,
    url: `${siteConfig.siteUrl}/projects/${project.id}`,
    programmingLanguage: project.technologies,
    author: {
      '@type': 'Person',
      name: siteConfig.ownerName,
      url: siteConfig.siteUrl
    }
  };

  return (
    <>
      <SEOHead
        title={`${project.title} — ${project.subtitle}`}
        description={project.shortDescription}
        path={`/projects/${project.id}`}
        ogType="article"
        jsonLd={projectJsonLd}
      />

      <main className="pt-32 pb-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Breadcrumb */}
          <div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 text-xs font-mono text-slate-400 hover:text-cyan-400 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Projects</span>
            </Link>
          </div>

          {/* Case Study Header Card */}
          <section className="rounded-2xl bg-[#0c1326] border border-[#162340] overflow-hidden shadow-[0_15px_40px_rgba(0,0,0,0.6)]">
            <div
              className={`h-1.5 w-full bg-gradient-to-r ${
                project.accentColor === 'teal'
                  ? 'from-teal-500 to-emerald-400'
                  : 'from-cyan-500 to-teal-400'
              }`}
            />

            <div className="p-8 sm:p-10 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 text-xs font-mono text-slate-400 uppercase tracking-wider">
                  <Layers className="w-4 h-4 text-cyan-400" />
                  <span>{project.category}</span>
                </div>
                <Badge variant={project.accentColor || 'cyan'} dot={true} size="sm">
                  {project.badge}
                </Badge>
              </div>

              <div>
                <h1 className="text-3xl sm:text-5xl font-display font-extrabold text-white mb-2">
                  {project.title}
                </h1>
                <p className="text-sm sm:text-base font-mono text-cyan-400">
                  {project.subtitle}
                </p>
              </div>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
                {project.fullDescription}
              </p>

              {/* Primary CTAs */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-teal-500 text-slate-950 font-bold text-sm hover:opacity-95 shadow-[0_0_20px_rgba(0,242,254,0.25)] transition-all"
                  >
                    <Github className="w-4 h-4" />
                    <span>Inspect Source on GitHub</span>
                  </a>
                )}

                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#080d1a] border border-cyan-500/40 text-cyan-300 hover:text-white hover:border-cyan-400 font-semibold text-sm transition-all"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Open Live Playground</span>
                  </a>
                )}
              </div>
            </div>
          </section>

          {/* Capabilities & Tech Stack Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <section className="lg:col-span-7 bg-[#0c1326] rounded-2xl border border-[#162340] p-8 space-y-5">
              <h2 className="text-xl font-display font-bold text-white flex items-center gap-2">
                <Terminal className="w-5 h-5 text-cyan-400" />
                <span>Key Engineering Capabilities</span>
              </h2>
              <ul className="space-y-3.5">
                {project.keyFeatures.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-3 p-3.5 rounded-xl bg-[#080d1a] border border-[#162340] text-sm text-slate-300"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="lg:col-span-5 bg-[#0c1326] rounded-2xl border border-[#162340] p-8 space-y-5">
              <h2 className="text-xl font-display font-bold text-white flex items-center gap-2">
                <Cpu className="w-5 h-5 text-teal-400" />
                <span>Technology Stack</span>
              </h2>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 rounded-lg bg-[#080d1a] border border-[#162340] text-xs font-mono text-cyan-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="pt-4 border-t border-[#162340] space-y-2 text-xs font-mono">
                <div className="flex justify-between">
                  <span className="text-slate-400">Repository Owner:</span>
                  <span className="text-slate-200">phantom-cypher</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Completion:</span>
                  <span className="text-emerald-400 font-semibold">{project.completionProgress}%</span>
                </div>
              </div>
            </section>
          </div>

          {/* More Case Studies */}
          <section className="pt-6 border-t border-[#162340] space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-display font-bold text-white">
                More Projects
              </h2>
              <Link
                to="/projects"
                className="text-xs font-mono text-cyan-400 hover:text-cyan-300 inline-flex items-center gap-1"
              >
                <span>All Projects</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {otherProjects.map((other) => (
                <Link
                  key={other.id}
                  to={`/projects/${other.id}`}
                  className="group p-6 rounded-xl bg-[#0c1326] border border-[#162340] hover:border-cyan-500/40 transition-all space-y-2"
                >
                  <span className="text-[11px] font-mono uppercase text-cyan-400 block">
                    {other.category}
                  </span>
                  <h3 className="text-lg font-display font-bold text-white group-hover:text-cyan-300 transition-colors flex items-center justify-between">
                    <span>{other.title}</span>
                    <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-cyan-400 group-hover:translate-x-1 transition-all" />
                  </h3>
                  <p className="text-xs text-slate-400 line-clamp-2">
                    {other.shortDescription}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
