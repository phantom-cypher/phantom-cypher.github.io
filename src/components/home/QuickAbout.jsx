import React from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, Shield, Cpu, Code2, ArrowRight, Compass } from 'lucide-react';
import Badge from '../common/Badge';

export default function QuickAbout() {
  const pillars = [
    {
      icon: Shield,
      title: "Cybersecurity Defense",
      desc: "Studying network architectures, threat analysis, secure code practices, and ethical defense principles in isolated lab sandboxes.",
      color: "cyan"
    },
    {
      icon: Cpu,
      title: "Artificial Intelligence",
      desc: "Exploring localized machine learning models, prompt engineering, and building accessible educational tools like LearnMateAI.",
      color: "teal"
    },
    {
      icon: Code2,
      title: "Full-Stack Web Dev",
      desc: "Creating responsive, accessible web applications with React, modern CSS, and component-driven architecture.",
      color: "cyan"
    },
    {
      icon: GraduationCap,
      title: "ICT in Education",
      desc: "Investigating how educational technology can democratize learning resources for high schools and universities across Ghana.",
      color: "teal"
    }
  ];

  return (
    <section className="py-20 bg-[#080d1a]/50 border-y border-[#162340] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Badge variant="teal" size="sm">
                AUTHENTIC FOUNDATION
              </Badge>
              <span className="text-xs font-mono text-slate-400">Undergraduate Mission</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-white">
              Behind the DEV <span className="text-gradient-cyan">CYPHER</span> Brand
            </h2>
          </div>
          <Link
            to="/about"
            className="inline-flex items-center gap-2 text-sm font-mono text-cyan-400 hover:text-cyan-300 transition-colors"
          >
            <span>Read complete biography</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Story Intro */}
        <div className="bg-[#0c1326] rounded-2xl border border-[#162340] p-8 md:p-10 mb-12 shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4 text-slate-300 leading-relaxed">
              <h3 className="text-xl font-display font-semibold text-white">
                An Honest Journey in Technology & Education
              </h3>
              <p>
                Based in Cape Coast, Ghana, I am currently pursuing a <strong>Bachelor of Education in ICT (B.Ed ICT)</strong> at the prestigious <strong>University of Cape Coast</strong>. My journey is not defined by inflated corporate titles or artificial accolades, but by persistent curiosity, hands-on experimentation, and an unwavering commitment to learning.
              </p>
              <p>
                Under the brand name <strong>DEV CYPHER</strong>, I document real experiments, active projects in development, and educational articles. Whether it is troubleshooting Linux environments, configuring local AI models, or building full-stack web applications, I believe in building solid foundations from the ground up.
              </p>
            </div>
            
            <div className="lg:col-span-4 bg-[#080d1a] border border-[#162340] p-6 rounded-xl space-y-3 font-mono text-xs">
              <div className="text-cyan-400 font-semibold uppercase tracking-wider text-[11px] mb-2 flex items-center gap-2">
                <Compass className="w-4 h-4" />
                <span>Academic Coordinates</span>
              </div>
              <div className="flex justify-between border-b border-[#162340] pb-2">
                <span className="text-slate-400">Institution:</span>
                <span className="text-slate-200">Univ. of Cape Coast</span>
              </div>
              <div className="flex justify-between border-b border-[#162340] pb-2">
                <span className="text-slate-400">Degree:</span>
                <span className="text-slate-200">B.Ed ICT</span>
              </div>
              <div className="flex justify-between border-b border-[#162340] pb-2">
                <span className="text-slate-400">Region:</span>
                <span className="text-slate-200">Central Region, Ghana</span>
              </div>
              <div className="flex justify-between pt-1">
                <span className="text-slate-400">Ethos:</span>
                <span className="text-cyan-300">Truth & Craftsmanship</span>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div 
                key={idx}
                className="bg-[#0c1326] rounded-xl border border-[#162340] p-6 hover:border-cyan-500/40 transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,242,254,0.1)] group flex flex-col justify-between"
              >
                <div>
                  <div className={`w-12 h-12 rounded-lg bg-[#080d1a] border border-[#162340] flex items-center justify-center mb-5 group-hover:scale-110 transition-transform ${
                    pillar.color === 'teal' ? 'text-teal-400' : 'text-cyan-400'
                  }`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-display font-bold text-white mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
