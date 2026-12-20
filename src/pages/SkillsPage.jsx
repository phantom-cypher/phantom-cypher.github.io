import React, { useState } from 'react';
import { CheckCircle2, RefreshCw, Sparkles, Filter, Shield, Terminal, Cpu } from 'lucide-react';
import SEOHead from '../components/common/SEOHead';
import Badge from '../components/common/Badge';
import { skillsData, categories } from '../data/skillsData';
import { siteConfig } from '../config/siteConfig';

export default function SkillsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filterList = (list) => {
    if (selectedCategory === "All") return list;
    return list.filter(item => item.category === selectedCategory);
  };

  const experiencedFiltered = filterList(skillsData.experienced);
  const learningFiltered = filterList(skillsData.learning);
  const beginnerFiltered = filterList(skillsData.beginner);

  const totalFilteredCount = experiencedFiltered.length + learningFiltered.length + beginnerFiltered.length;

  return (
    <>
      <SEOHead
        title="Technical Skills Matrix | DEV CYPHER - Bright Bentum Eshun"
        description="Comprehensive and honest categorization of technical skills for Bright Bentum Eshun (DEV CYPHER). Grouped into Experienced, Actively Learning, and Beginner tiers."
        path="/skills"
        ogType="website"
      />

      <main className="pt-32 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header */}
          <div className="max-w-3xl mb-12">
            <div className="flex items-center gap-2 mb-3">
              <Badge variant="cyan" size="sm">
                COMPETENCY MATRIX
              </Badge>
              <span className="text-xs font-mono text-slate-400">Strict Evidence-Based Categorization</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-display font-extrabold text-white mb-6">
              Skills & <span className="text-gradient-cyan">Technical Domains</span>
            </h1>
            <p className="text-lg text-slate-300 leading-relaxed">
              In software engineering and cybersecurity, credibility is rooted in honesty. Here is a transparent breakdown of my technical abilities, separated clearly into experienced tools, active learning curricula, and foundational exploration.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="mb-12 bg-[#0c1326] p-4 rounded-2xl border border-[#162340] flex flex-wrap items-center gap-2">
            <span className="text-xs font-mono text-slate-400 mr-2 flex items-center gap-1.5 pl-2">
              <Filter className="w-3.5 h-3.5 text-cyan-400" />
              <span>Filter by Domain:</span>
            </span>
            {categories.map((category) => (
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

          {totalFilteredCount === 0 && (
            <div className="text-center py-12 bg-[#0c1326] rounded-xl border border-[#162340] text-slate-400 font-mono text-sm">
              No skills found under domain "{selectedCategory}". Select "All" to view the complete matrix.
            </div>
          )}

          {/* Tier 1: Experienced / Familiar */}
          {experiencedFiltered.length > 0 && (
            <section className="mb-16">
              <div className="flex items-center justify-between border-b border-[#162340] pb-4 mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-emerald-950/40 border border-emerald-800/60 flex items-center justify-center text-emerald-400">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h2 className="text-xl font-display font-bold text-white flex items-center gap-2">
                      <span>Familiar & Practical Experience</span>
                      <Badge variant="emerald" size="sm">{experiencedFiltered.length}</Badge>
                    </h2>
                    <p className="text-xs text-slate-400">
                      Core technologies regularly used in coursework, personal projects, and daily workflows.
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {experiencedFiltered.map((skill) => (
                  <div
                    key={skill.name}
                    className="bg-[#0c1326] rounded-xl border border-[#162340] p-6 hover:border-emerald-500/40 transition-all flex flex-col justify-between group"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-[11px] font-mono text-cyan-400 uppercase tracking-wider">
                          {skill.category}
                        </span>
                        <Badge variant="emerald" size="sm">{skill.level}</Badge>
                      </div>
                      <h3 className="text-lg font-display font-bold text-white mb-2 group-hover:text-emerald-300 transition-colors">
                        {skill.name}
                      </h3>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        {skill.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Tier 2: Actively Learning */}
          {learningFiltered.length > 0 && (
            <section className="mb-16">
              <div className="flex items-center justify-between border-b border-[#162340] pb-4 mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-cyan-950/40 border border-cyan-800/60 flex items-center justify-center text-cyan-400">
                    <RefreshCw className="w-4 h-4 animate-spin-slow" />
                  </div>
                  <div>
                    <h2 className="text-xl font-display font-bold text-white flex items-center gap-2">
                      <span>Actively Learning & Developing</span>
                      <Badge variant="cyan" dot={true} size="sm">{learningFiltered.length}</Badge>
                    </h2>
                    <p className="text-xs text-slate-400">
                      Current deep-dive subjects, active project integrations, and university laboratory studies.
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {learningFiltered.map((skill) => (
                  <div
                    key={skill.name}
                    className="bg-[#0c1326] rounded-xl border border-[#162340] p-6 hover:border-cyan-500/50 hover:shadow-[0_0_20px_rgba(0,242,254,0.1)] transition-all flex flex-col justify-between group"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-[11px] font-mono text-cyan-400 uppercase tracking-wider">
                          {skill.category}
                        </span>
                        <Badge variant="cyan" dot={true} size="sm">{skill.level}</Badge>
                      </div>
                      <h3 className="text-lg font-display font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">
                        {skill.name}
                      </h3>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        {skill.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Tier 3: Beginner / Exploring */}
          {beginnerFiltered.length > 0 && (
            <section className="mb-16">
              <div className="flex items-center justify-between border-b border-[#162340] pb-4 mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-teal-950/40 border border-teal-800/60 flex items-center justify-center text-teal-400">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div>
                    <h2 className="text-xl font-display font-bold text-white flex items-center gap-2">
                      <span>Beginner / Conceptual Exploration</span>
                      <Badge variant="teal" size="sm">{beginnerFiltered.length}</Badge>
                    </h2>
                    <p className="text-xs text-slate-400">
                      Technologies and theoretical paradigms currently in foundational review.
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {beginnerFiltered.map((skill) => (
                  <div
                    key={skill.name}
                    className="bg-[#0c1326] rounded-xl border border-[#162340] p-6 hover:border-teal-500/40 transition-all flex flex-col justify-between group"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-[11px] font-mono text-teal-400 uppercase tracking-wider">
                          {skill.category}
                        </span>
                        <Badge variant="teal" size="sm">{skill.level}</Badge>
                      </div>
                      <h3 className="text-lg font-display font-bold text-white mb-2 group-hover:text-teal-300 transition-colors">
                        {skill.name}
                      </h3>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        {skill.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Integrity Guarantee Footer Banner */}
          <div className="bg-[#080d1a] border border-[#162340] rounded-xl p-6 text-center max-w-3xl mx-auto">
            <span className="text-xs font-mono text-cyan-400 font-semibold block uppercase tracking-wider mb-2">
              Commitment to Truth in Engineering
            </span>
            <p className="text-xs text-slate-400 leading-relaxed">
              Every tool and framework listed here reflects authentic exposure. When technologies transition from <em>Learning</em> to <em>Proficient</em>, updates are verified against tangible repository commits and demonstrable projects.
            </p>
          </div>

        </div>
      </main>
    </>
  );
}
