import React from 'react';
import { Link } from 'react-router-dom';
import { Terminal, Shield, Cpu, Code2, Globe, Heart, ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#05070f] border-t border-[#162340] relative z-10 pt-16 pb-12">
      {/* Top subtle glow line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 max-w-4xl h-[1px] bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          
          {/* Brand & Identity Column */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-[#0c1326] border border-[#162340] flex items-center justify-center text-cyan-400">
                <Terminal className="w-5 h-5" />
              </div>
              <span className="font-display font-bold text-lg text-white">
                DEV <span className="text-gradient-cyan">CYPHER</span>
              </span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed">
              Personal portfolio and digital research repository of <span className="text-slate-200 font-medium">Bright Bentum Eshun</span>.
            </p>
            <p className="text-xs text-slate-500 font-mono">
              B.Ed ICT Undergraduate • University of Cape Coast, Ghana.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/30 border border-cyan-800/40 text-[11px] text-cyan-400 font-mono">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>Nodes Active • Cape Coast, GH</span>
            </div>
          </div>

          {/* Quick Navigation */}
          <div>
            <h3 className="text-xs font-mono uppercase tracking-widest text-slate-300 mb-4 font-semibold">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              {siteConfig.navLinks.map((link) => (
                <li key={link.path}>
                  <Link 
                    to={link.path}
                    className="text-slate-400 hover:text-cyan-400 transition-colors flex items-center gap-1 group"
                  >
                    <span className="text-cyan-500/50 group-hover:text-cyan-400 transition-colors">›</span>
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Core Focus Domains */}
          <div>
            <h3 className="text-xs font-mono uppercase tracking-widest text-slate-300 mb-4 font-semibold">
              Research Domains
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>Cybersecurity Defense</span>
              </li>
              <li className="flex items-center gap-2">
                <Cpu className="w-4 h-4 text-teal-400 shrink-0" />
                <span>Local AI & Prompting</span>
              </li>
              <li className="flex items-center gap-2">
                <Code2 className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>Modern Web Architecture</span>
              </li>
              <li className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-teal-400 shrink-0" />
                <span>ICT in Ghanaian Education</span>
              </li>
            </ul>
          </div>

          {/* Transparency & Integrity */}
          <div>
            <h3 className="text-xs font-mono uppercase tracking-widest text-slate-300 mb-4 font-semibold">
              Authenticity Note
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              DEV CYPHER documents an authentic undergraduate journey. All projects and skills reflect active learning and development without inflated credentials.
            </p>
            <div className="mt-4 pt-4 border-t border-[#162340]">
              <Link 
                to="/about"
                className="inline-flex items-center gap-1.5 text-xs text-cyan-400 hover:text-cyan-300 font-mono transition-colors"
              >
                <span>Read the verified bio</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-[#162340] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            © {currentYear} DEV CYPHER • Bright Bentum Eshun. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-xs font-mono">
            <span>React + Vite</span>
            <span>•</span>
            <span>Semantic SEO Validated</span>
            <span>•</span>
            <span className="text-slate-400">Ghana</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
