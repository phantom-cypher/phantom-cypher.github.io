import React from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, Shield, Cpu, Code2, Compass, CheckCircle2, Terminal, ArrowRight, BookOpen, MapPin } from 'lucide-react';
import SEOHead from '../components/common/SEOHead';
import Badge from '../components/common/Badge';
import { siteConfig } from '../config/siteConfig';

export default function AboutPage() {
  // ProfilePage JSON-LD Schema
  const aboutJsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "mainEntity": {
      "@type": "Person",
      "@id": `${siteConfig.siteUrl}/#person`,
      "name": siteConfig.ownerName,
      "alternateName": siteConfig.brandName,
      "description": "Ghana-based ICT student at the University of Cape Coast studying B.Ed ICT, with research interests in cybersecurity, local artificial intelligence, and software engineering.",
      "url": `${siteConfig.siteUrl}/about`,
      "nationality": {
        "@type": "Country",
        "name": "Ghana"
      },
      "alumniOf": {
        "@type": "CollegeOrUniversity",
        "name": "University of Cape Coast",
        "sameAs": "https://ucc.edu.gh",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Cape Coast",
          "addressCountry": "Ghana"
        }
      },
      "knowsAbout": [
        "Cybersecurity",
        "Artificial Intelligence",
        "Web Development",
        "Information Communication Technology in Education",
        "Linux System Administration"
      ]
    }
  };

  const milestones = [
    {
      year: "Foundational Phase",
      title: "Discovering Systems & Computing",
      desc: "Began by dissecting operating systems, hardware mechanics, and troubleshooting desktop configurations. Gained deep curiosity for command-line environments and Unix/Linux foundations."
    },
    {
      year: "Academic Enrollment",
      title: "B.Ed ICT at University of Cape Coast",
      desc: "Enrolled in the Bachelor of Education in Information Communication Technology program at UCC. Combining computer science fundamentals with pedagogy and educational technology principles."
    },
    {
      year: "Hands-on Development",
      title: "Web Engineering & Cybersecurity Labs",
      desc: "Built proficiency in modern frontend frameworks (React, JavaScript ES6+, Tailwind CSS) while simultaneously establishing isolated virtualized security sandboxes (Kali Linux, Wireshark, network telemetry)."
    },
    {
      year: "Current Focus (DEV CYPHER)",
      title: "Applied AI & Platform Engineering",
      desc: "Actively developing LearnMateAI (educational platform for Ghanaian SHS students) and BrightAI (privacy-first local AI assistant experiment)."
    }
  ];

  return (
    <>
      <SEOHead
        title="About Bright Bentum Eshun | DEV CYPHER - Biography & Academic Journey"
        description="Learn about Bright Bentum Eshun (DEV CYPHER), a Ghana-based ICT student at the University of Cape Coast pursuing B.Ed ICT. Exploring Cybersecurity, AI, and Web Development."
        path="/about"
        ogType="profile"
        jsonLd={aboutJsonLd}
      />

      <main className="pt-32 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header Breadcrumb & Tag */}
          <div className="max-w-3xl mb-12">
            <div className="flex items-center gap-2 mb-3">
              <Badge variant="cyan" size="sm">
                BIOGRAPHY & PROFILE
              </Badge>
              <span className="text-xs font-mono text-slate-400">Verifiable Academic Identity</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-display font-extrabold text-white mb-6">
              About <span className="text-gradient-cyan">Bright Bentum Eshun</span>
            </h1>
            <p className="text-lg text-slate-300 leading-relaxed">
              An authentic narrative of an undergraduate ICT student at the University of Cape Coast, exploring cybersecurity, artificial intelligence, and purposeful software engineering.
            </p>
          </div>

          {/* Main Grid: Narrative + Identity Summary */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20 items-start">
            
            {/* Left 8 Cols: Story */}
            <div className="lg:col-span-8 space-y-8 text-slate-300 leading-relaxed text-base">
              
              <section className="bg-[#0c1326] rounded-2xl border border-[#162340] p-8 space-y-5">
                <h2 className="text-2xl font-display font-bold text-white flex items-center gap-2.5">
                  <GraduationCap className="w-6 h-6 text-cyan-400" />
                  <span>The Academic Journey</span>
                </h2>
                <p>
                  I am a Ghanaian technology student based in Cape Coast, currently pursuing a <strong>Bachelor of Education in Information Communication Technology (B.Ed ICT)</strong> at the <strong>University of Cape Coast (UCC)</strong>. My academic coursework integrates foundational computing—including data structures, computer networking, instructional systems design, and database principles—with modern educational pedagogy.
                </p>
                <p>
                  Being grounded in education has shaped how I perceive technology: software is most impactful when it bridges information divides, empowers learners, and demystifies complex knowledge.
                </p>
              </section>

              <section className="bg-[#0c1326] rounded-2xl border border-[#162340] p-8 space-y-5">
                <h2 className="text-2xl font-display font-bold text-white flex items-center gap-2.5">
                  <Terminal className="w-6 h-6 text-teal-400" />
                  <span>Why "DEV CYPHER"?</span>
                </h2>
                <p>
                  In cryptography and computing culture, a <em>cipher</em> is an algorithm for performing encryption or decryption—transforming raw noise into protected signals, or conversely decoding obfuscated information into meaningful truth.
                </p>
                <p>
                  I established <strong>DEV CYPHER</strong> as my professional umbrella identity to reflect that exact mindset:
                </p>
                <ul className="space-y-3 font-mono text-sm text-slate-300 pt-1">
                  <li className="flex items-start gap-3">
                    <span className="text-cyan-400 font-bold">›</span>
                    <span><strong>Deconstructing Systems:</strong> Understanding how operating systems, protocols, and neural models execute beneath the surface.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-teal-400 font-bold">›</span>
                    <span><strong>Rigorous Security:</strong> Approaching software not just as code that runs, but as architecture that must resist vulnerability.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-cyan-400 font-bold">›</span>
                    <span><strong>Building Real Solutions:</strong> Moving beyond theory to build tangible, functional tools that solve everyday problems.</span>
                  </li>
                </ul>
              </section>

              <section className="bg-[#0c1326] rounded-2xl border border-[#162340] p-8 space-y-5">
                <h2 className="text-2xl font-display font-bold text-white flex items-center gap-2.5">
                  <Shield className="w-6 h-6 text-cyan-400" />
                  <span>Research & Technical Interests</span>
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                  <div className="bg-[#080d1a] p-4 rounded-xl border border-[#162340]">
                    <h3 className="text-white font-semibold mb-1 flex items-center gap-2">
                      <Shield className="w-4 h-4 text-cyan-400" />
                      Cybersecurity
                    </h3>
                    <p className="text-xs text-slate-400">
                      Network packet analysis with Wireshark, Kali Linux laboratory setups, understanding OWASP vulnerabilities, and practicing ethical defense.
                    </p>
                  </div>
                  <div className="bg-[#080d1a] p-4 rounded-xl border border-[#162340]">
                    <h3 className="text-white font-semibold mb-1 flex items-center gap-2">
                      <Cpu className="w-4 h-4 text-teal-400" />
                      Artificial Intelligence
                    </h3>
                    <p className="text-xs text-slate-400">
                      Investigating offline local models (quantized GGUF architectures), prompt engineering for educational syllabi, and building LearnMateAI.
                    </p>
                  </div>
                  <div className="bg-[#080d1a] p-4 rounded-xl border border-[#162340]">
                    <h3 className="text-white font-semibold mb-1 flex items-center gap-2">
                      <Code2 className="w-4 h-4 text-cyan-400" />
                      Web Engineering
                    </h3>
                    <p className="text-xs text-slate-400">
                      Single-Page Applications with React and Vite, component atomicity, responsive styling with Tailwind CSS, and search engine optimization.
                    </p>
                  </div>
                  <div className="bg-[#080d1a] p-4 rounded-xl border border-[#162340]">
                    <h3 className="text-white font-semibold mb-1 flex items-center gap-2">
                      <BookOpen className="w-4 h-4 text-teal-400" />
                      ICT in Ghana Education
                    </h3>
                    <p className="text-xs text-slate-400">
                      Addressing constraints such as bandwidth limitations and curriculum alignment for Ghanaian secondary and tertiary students.
                    </p>
                  </div>
                </div>
              </section>

            </div>

            {/* Right 4 Cols: Agent Dossier Card */}
            <div className="lg:col-span-4 space-y-6">
              
              <div className="bg-[#0c1326] rounded-2xl border border-[#162340] overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
                {/* Dossier Header Strip */}
                <div className="bg-[#05070f] px-5 py-3 border-b border-[#162340] flex items-center justify-between text-[11px] font-mono">
                  <span className="text-cyan-400 font-semibold tracking-wider">AGENT // DOSSIER</span>
                  <span className="text-emerald-400 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    ACTIVE
                  </span>
                </div>

                <div className="p-6 space-y-6">
                  <div className="text-center pb-6 border-b border-[#162340]">
                    {siteConfig.profileImage ? (
                      <img
                        src={siteConfig.profileImage}
                        alt={siteConfig.ownerName}
                        className="w-24 h-24 rounded-2xl object-cover border-2 border-cyan-400/50 mx-auto shadow-[0_0_20px_rgba(0,242,254,0.2)] mb-4"
                      />
                    ) : (
                      <div className="w-24 h-24 rounded-2xl bg-gradient-to-tr from-cyan-500/20 to-teal-500/20 border-2 border-cyan-400/40 mx-auto flex items-center justify-center text-cyan-300 font-display font-extrabold text-3xl shadow-[0_0_20px_rgba(0,242,254,0.2)] mb-4">
                        BE
                      </div>
                    )}
                    <h3 className="text-xl font-display font-bold text-white">
                      Bright Bentum Eshun
                    </h3>
                    <p className="text-xs font-mono text-cyan-400">
                      DEV CYPHER • @phantom-cypher
                    </p>
                    <p className="text-xs text-slate-400 flex items-center justify-center gap-1.5 mt-2">
                      <MapPin className="w-3.5 h-3.5 text-teal-400" />
                      <span>Cape Coast, Central Region, Ghana</span>
                    </p>
                  </div>

                  <div className="space-y-3 font-mono text-xs">
                    <div className="flex justify-between pb-2 border-b border-[#162340]">
                      <span className="text-slate-400">Clearance / Role:</span>
                      <span className="text-slate-200 font-semibold">Undergraduate</span>
                    </div>
                    <div className="flex justify-between pb-2 border-b border-[#162340]">
                      <span className="text-slate-400">Degree Track:</span>
                      <span className="text-slate-200">B.Ed ICT</span>
                    </div>
                    <div className="flex justify-between pb-2 border-b border-[#162340]">
                      <span className="text-slate-400">Base Node:</span>
                      <span className="text-slate-200">Univ. of Cape Coast</span>
                    </div>
                    <div className="flex justify-between pb-2 border-b border-[#162340]">
                      <span className="text-slate-400">Primary Stack:</span>
                      <span className="text-slate-200">TS, JS, Python</span>
                    </div>
                    <div className="flex justify-between pb-2 border-b border-[#162340]">
                      <span className="text-slate-400">Public Repos:</span>
                      <span className="text-cyan-300 font-semibold">6 Open Source</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Integrity:</span>
                      <span className="text-emerald-400 font-bold">100% Genuine</span>
                    </div>
                  </div>

                  <div className="space-y-2.5 pt-2">
                    <Link
                      to="/contact"
                      className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-teal-500 text-slate-950 font-bold text-xs uppercase tracking-wider hover:opacity-90 transition-opacity"
                    >
                      <span>Connect with Bright</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <Link
                      to="/projects"
                      className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#080d1a] border border-[#162340] hover:border-cyan-400/40 text-slate-300 hover:text-cyan-300 font-mono text-xs transition-colors"
                    >
                      <span>Inspect Case Studies</span>
                    </Link>
                  </div>
                </div>
              </div>

              {/* Authentic Policy Note */}
              <div className="bg-[#080d1a] rounded-xl border border-[#162340] p-5 text-xs text-slate-400 space-y-2">
                <span className="text-cyan-400 font-mono font-semibold block uppercase tracking-wider text-[11px]">
                  Transparency Statement
                </span>
                <p>
                  This portfolio does not claim professional senior titles, fictional corporate employment, or fabricated certificates. All work presented reflects genuine undergraduate learning, research prototypes, and active software building.
                </p>
              </div>

            </div>

          </div>

          {/* Chronological Roadmap / Milestones */}
          <section className="border-t border-[#162340] pt-16">
            <div className="mb-12">
              <Badge variant="teal" size="sm" className="mb-2">
                CHRONOLOGY
              </Badge>
              <h2 className="text-3xl font-display font-bold text-white">
                Evolution & Learning Milestones
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {milestones.map((item, index) => (
                <div 
                  key={index} 
                  className="bg-[#0c1326] rounded-xl border border-[#162340] p-6 relative group hover:border-cyan-500/40 transition-all flex flex-col justify-between"
                >
                  <div>
                    <span className="text-xs font-mono text-cyan-400 block mb-2 font-semibold">
                      {item.year}
                    </span>
                    <h3 className="text-base font-display font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

        </div>
      </main>
    </>
  );
}
