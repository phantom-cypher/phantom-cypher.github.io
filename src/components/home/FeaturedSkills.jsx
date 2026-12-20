import React from 'react';
import { Link } from 'react-router-dom';
import { Cpu, ArrowRight, CheckCircle2, RefreshCw, Sparkles } from 'lucide-react';
import Badge from '../common/Badge';
import { skillsData } from '../../data/skillsData';

export default function FeaturedSkills() {
  const experiencedSample = skillsData.experienced.filter(s => s.highlight).slice(0, 4);
  const learningSample = skillsData.learning.filter(s => s.highlight).slice(0, 4);
  const beginnerSample = skillsData.beginner.filter(s => s.highlight).slice(0, 2);

  return (
    <section className="py-20 bg-[#080d1a]/50 border-t border-[#162340]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Badge variant="teal" size="sm">
                TRANSPARENT CAPABILITIES
              </Badge>
              <span className="text-xs font-mono text-slate-400">Continuous Growth</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-white">
              Skills & <span className="text-gradient-cyan">Technical Interests</span>
            </h2>
            <p className="text-slate-400 text-sm max-w-xl mt-2">
              Organized strictly by real capability tiers. No exaggerated proficiency claims—just genuine skills built through undergraduate coursework and hands-on coding.
            </p>
          </div>

          <Link
            to="/skills"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0c1326] border border-[#162340] hover:border-cyan-400/50 text-cyan-400 hover:text-white text-sm font-mono transition-all duration-300"
          >
            <span>Explore Complete Matrix</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* 3 Tier Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* 1. Experienced / Familiar */}
          <div className="bg-[#0c1326] rounded-xl border border-[#162340] p-6 hover:border-emerald-500/40 transition-all flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-mono uppercase tracking-wider text-emerald-400 font-semibold flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" />
                  Familiar / Hands-On
                </span>
                <Badge variant="emerald" size="sm">Tier 1</Badge>
              </div>
              <p className="text-xs text-slate-400 mb-6">
                Technologies with established practical familiarity and consistent usage.
              </p>
              <div className="space-y-3">
                {experiencedSample.map(skill => (
                  <div key={skill.name} className="bg-[#080d1a] p-3 rounded-lg border border-[#162340]">
                    <span className="text-sm font-semibold text-slate-200 block">{skill.name}</span>
                    <span className="text-xs text-slate-400 line-clamp-1">{skill.description}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 2. Actively Learning */}
          <div className="bg-[#0c1326] rounded-xl border border-[#162340] p-6 hover:border-cyan-500/40 transition-all shadow-[0_0_20px_rgba(0,242,254,0.06)] flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-mono uppercase tracking-wider text-cyan-400 font-semibold flex items-center gap-1.5">
                  <RefreshCw className="w-4 h-4 animate-spin-slow" />
                  Actively Learning
                </span>
                <Badge variant="cyan" dot={true} size="sm">Tier 2</Badge>
              </div>
              <p className="text-xs text-slate-400 mb-6">
                Current engineering focus areas, university lab coursework, and project research.
              </p>
              <div className="space-y-3">
                {learningSample.map(skill => (
                  <div key={skill.name} className="bg-[#080d1a] p-3 rounded-lg border border-[#162340]">
                    <span className="text-sm font-semibold text-cyan-300 block">{skill.name}</span>
                    <span className="text-xs text-slate-400 line-clamp-1">{skill.description}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 3. Beginner / Exploring */}
          <div className="bg-[#0c1326] rounded-xl border border-[#162340] p-6 hover:border-teal-500/40 transition-all flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-mono uppercase tracking-wider text-teal-400 font-semibold flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4" />
                  Beginner / Exploring
                </span>
                <Badge variant="teal" size="sm">Tier 3</Badge>
              </div>
              <p className="text-xs text-slate-400 mb-6">
                Foundational topics and conceptual architectures currently being explored.
              </p>
              <div className="space-y-3">
                {beginnerSample.map(skill => (
                  <div key={skill.name} className="bg-[#080d1a] p-3 rounded-lg border border-[#162340]">
                    <span className="text-sm font-semibold text-slate-200 block">{skill.name}</span>
                    <span className="text-xs text-slate-400 line-clamp-1">{skill.description}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
