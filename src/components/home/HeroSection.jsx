import React from 'react';
import { Link } from 'react-router-dom';
import { Terminal, ArrowRight, ShieldCheck, Code2, Sparkles, FolderGit2, User, Mail } from 'lucide-react';
import Badge from '../common/Badge';
import { siteConfig } from '../../config/siteConfig';

export default function HeroSection() {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      {/* Background radial gradient glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[300px] h-[250px] bg-teal-500/10 rounded-full blur-[100px] pointer-events-none" />

      {/* Cyber Grid pattern */}
      <div className="absolute inset-0 bg-grid-pattern bg-[size:40px_40px] opacity-25 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Hero Text & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-left">
            
            {/* Top Brand Badges */}
            <div className="flex flex-wrap items-center gap-3">
              <Badge variant="cyan" dot={true}>
                DEV CYPHER // OFFICIAL IDENTITY
              </Badge>
              <span className="text-xs font-mono text-slate-400">
                Cape Coast, Ghana
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold tracking-tight text-white leading-[1.15]">
              Exploring Technology. <br />
              <span className="text-gradient-cyan">
                Building Digital Solutions.
              </span>
            </h1>

            {/* Professional Introduction */}
            <p className="text-lg sm:text-xl text-slate-300 leading-relaxed font-normal max-w-2xl">
              Hello, I am <strong className="text-white font-semibold">Bright Bentum Eshun</strong> — an ICT undergraduate at the <span className="text-cyan-300 font-medium">University of Cape Coast</span>, pursuing B.Ed ICT. I explore the intersections of cybersecurity, artificial intelligence, and modern web engineering to build impactful digital tools.
            </p>

            {/* Quick Micro Credentials / Status */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2 max-w-xl">
              <div className="bg-[#0c1326]/80 border border-[#162340] p-3 rounded-lg">
                <span className="text-[11px] font-mono uppercase text-slate-400 block">Focus Track</span>
                <span className="text-sm font-semibold text-slate-200">Cyber & AI</span>
              </div>
              <div className="bg-[#0c1326]/80 border border-[#162340] p-3 rounded-lg">
                <span className="text-[11px] font-mono uppercase text-slate-400 block">Institution</span>
                <span className="text-sm font-semibold text-slate-200">Univ. of Cape Coast</span>
              </div>
              <div className="col-span-2 sm:col-span-1 bg-[#0c1326]/80 border border-[#162340] p-3 rounded-lg">
                <span className="text-[11px] font-mono uppercase text-slate-400 block">Active Status</span>
                <span className="text-sm font-semibold text-cyan-400 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Building
                </span>
              </div>
            </div>

            {/* Primary Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <Link
                to="/projects"
                className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-teal-500 text-slate-950 font-bold text-sm hover:opacity-95 shadow-[0_0_20px_rgba(0,242,254,0.3)] hover:shadow-[0_0_30px_rgba(0,242,254,0.5)] transition-all duration-300 flex items-center gap-2 group"
              >
                <FolderGit2 className="w-4 h-4" />
                <span>Explore Projects</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>

              <Link
                to="/about"
                className="px-6 py-3.5 rounded-xl bg-[#0c1326] border border-[#162340] hover:border-cyan-400/50 text-slate-200 hover:text-white font-medium text-sm transition-all duration-300 flex items-center gap-2"
              >
                <User className="w-4 h-4 text-cyan-400" />
                <span>About Me</span>
              </Link>

              <Link
                to="/contact"
                className="px-6 py-3.5 rounded-xl bg-transparent border border-slate-700/60 hover:border-slate-500 text-slate-300 hover:text-white font-medium text-sm transition-all duration-300 flex items-center gap-2"
              >
                <Mail className="w-4 h-4 text-teal-400" />
                <span>Contact</span>
              </Link>
            </div>

          </div>

          {/* Right Column: Futuristic Terminal & System Telemetry Card */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md rounded-2xl bg-[#080d1a] border border-[#162340] shadow-[0_15px_40px_rgba(0,0,0,0.8)] overflow-hidden">
              
              {/* Terminal Window Header */}
              <div className="bg-[#05070f] px-4 py-3 border-b border-[#162340] flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                </div>
                <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
                  <Terminal className="w-3.5 h-3.5 text-cyan-400" />
                  <span>cypher@ucc-node:~$</span>
                </div>
                <div className="text-[10px] font-mono text-cyan-400/80">
                  v1.0.0
                </div>
              </div>

              {/* Terminal Interactive Body */}
              <div className="p-6 font-mono text-xs space-y-4 text-slate-300">
                <div>
                  <span className="text-cyan-400">bright@cypher:~$</span> <span className="text-slate-100">whoami --verbose</span>
                  <div className="mt-1 pl-2 border-l border-cyan-500/30 text-slate-400 space-y-1">
                    <p><span className="text-slate-200">Identity:</span> Bright Bentum Eshun (DEV CYPHER)</p>
                    <p><span className="text-slate-200">Role:</span> ICT Student & Aspiring Software Engineer</p>
                    <p><span className="text-slate-200">Institution:</span> University of Cape Coast, Ghana</p>
                    <p><span className="text-slate-200">Program:</span> B.Ed ICT (Undergraduate)</p>
                  </div>
                </div>

                <div>
                  <span className="text-cyan-400">bright@cypher:~$</span> <span className="text-slate-100">gh repo list phantom-cypher --limit 3</span>
                  <div className="mt-1 pl-2 border-l border-teal-500/30 text-slate-400 space-y-1">
                    <p className="text-cyan-300">› phantom-cypher/phantom [TypeScript VM &amp; Language]</p>
                    <p className="text-teal-300">› phantom-cypher/merryme [5-Lang Greeting Studio]</p>
                    <p className="text-slate-300">› phantom-cypher/PulseMeet [WebRTC + AES-256-GCM]</p>
                  </div>
                </div>

                <div>
                  <span className="text-cyan-400">bright@cypher:~$</span> <span className="text-slate-100">check-system-integrity</span>
                  <div className="mt-1 flex items-center justify-between bg-[#05070f] p-2.5 rounded border border-[#162340]">
                    <span className="text-slate-300">Security & SEO Audit:</span>
                    <span className="text-emerald-400 font-bold flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      100% VERIFIED
                    </span>
                  </div>
                </div>

                {/* Blinking prompt line */}
                <div className="pt-2 flex items-center gap-1.5 text-cyan-400">
                  <span>bright@cypher:~$</span>
                  <span className="w-2.5 h-4 bg-cyan-400 inline-block animate-pulse" />
                </div>
              </div>

              {/* Bottom telemetry footer */}
              <div className="px-6 py-3 bg-[#05070f] border-t border-[#162340] flex items-center justify-between text-[11px] font-mono text-slate-400">
                <span>Kernel: Linux 6.x</span>
                <span className="text-cyan-400">Status: Listening (Port 5173)</span>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
