import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, ArrowRight, Terminal, Mail, Sparkles } from 'lucide-react';
import SEOHead from '../components/common/SEOHead';
import HeroSection from '../components/home/HeroSection';
import QuickAbout from '../components/home/QuickAbout';
import FeaturedProjects from '../components/home/FeaturedProjects';
import FeaturedSkills from '../components/home/FeaturedSkills';
import Badge from '../components/common/Badge';
import { blogArticles } from '../data/blogData';
import { siteConfig } from '../config/siteConfig';

export default function HomePage() {
  const recentArticles = blogArticles.slice(0, 3);

  // Home Page JSON-LD Structured Data
  const homeJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteConfig.siteUrl}/#website`,
        "url": `${siteConfig.siteUrl}/`,
        "name": siteConfig.brandName,
        "description": siteConfig.description,
        "publisher": {
          "@id": `${siteConfig.siteUrl}/#person`
        }
      },
      {
        "@type": "Person",
        "@id": `${siteConfig.siteUrl}/#person`,
        "name": siteConfig.ownerName,
        "alternateName": [siteConfig.brandName, "Bright Eshun"],
        "url": `${siteConfig.siteUrl}/`,
        "jobTitle": "ICT Student & Aspiring Software Developer",
        "alumniOf": {
          "@type": "CollegeOrUniversity",
          "name": siteConfig.education.institution,
          "address": {
            "@type": "PostalAddress",
            "addressLocality": "Cape Coast",
            "addressCountry": "Ghana"
          }
        },
        "knowsAbout": siteConfig.education.interests,
        "nationality": {
          "@type": "Country",
          "name": "Ghana"
        }
      }
    ]
  };

  return (
    <>
      <SEOHead
        title="DEV CYPHER | Bright Bentum Eshun - Exploring Technology. Building Digital Solutions."
        description="Official portfolio of Bright Bentum Eshun (DEV CYPHER). ICT student at University of Cape Coast, Ghana. Exploring Cybersecurity, AI, Web Development, and Digital Solutions."
        path="/"
        ogType="website"
        jsonLd={homeJsonLd}
      />

      <main>
        {/* 1. Hero Section */}
        <HeroSection />

        {/* 2. Quick About / Pillars Section */}
        <QuickAbout />

        {/* 3. Featured Projects Showcase */}
        <FeaturedProjects />

        {/* 4. Skills Snapshot */}
        <FeaturedSkills />

        {/* 5. Latest Insights / Blog Preview */}
        <section className="py-20 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Badge variant="cyan" size="sm">
                    DIGITAL JOURNAL
                  </Badge>
                  <span className="text-xs font-mono text-slate-400">Technical Articles</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-display font-bold text-white">
                  Latest <span className="text-gradient-cyan">Insights</span>
                </h2>
                <p className="text-slate-400 text-sm max-w-xl mt-2">
                  Articles on cybersecurity education, on-device AI, and modern web software development written from an ICT student perspective.
                </p>
              </div>

              <Link
                to="/blog"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0c1326] border border-[#162340] hover:border-cyan-400/50 text-cyan-400 hover:text-white text-sm font-mono transition-all duration-300"
              >
                <span>Read All Articles</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {recentArticles.map((article) => (
                <article
                  key={article.slug}
                  className="bg-[#0c1326] rounded-xl border border-[#162340] hover:border-cyan-500/40 p-6 flex flex-col justify-between transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,242,254,0.08)] group"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs font-mono text-slate-400 mb-4">
                      <span className="text-cyan-400">{article.category}</span>
                      <span>{article.readTime}</span>
                    </div>

                    <h3 className="text-lg font-display font-bold text-white group-hover:text-cyan-300 transition-colors mb-2 line-clamp-2">
                      <Link to={`/blog/${article.slug}`}>
                        {article.title}
                      </Link>
                    </h3>

                    <p className="text-sm text-slate-400 leading-relaxed line-clamp-3 mb-6">
                      {article.summary}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#162340] flex items-center justify-between">
                    <span className="text-xs font-mono text-slate-500">
                      {article.date}
                    </span>
                    <Link
                      to={`/blog/${article.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-mono text-cyan-400 group-hover:text-cyan-300 transition-colors"
                      aria-label={`Read article: ${article.title}`}
                    >
                      <span>Read</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Call to Action / Transparent Connection Banner */}
        <section className="py-20 bg-gradient-to-b from-[#080d1a] to-[#05070f] border-t border-[#162340] relative overflow-hidden">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <Badge variant="teal" dot={true} className="mb-4">
              OPEN FOR COLLABORATION
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-white mb-4">
              Interested in Learning, Building, or Exchanging Ideas?
            </h2>
            <p className="text-slate-300 text-base max-w-2xl mx-auto mb-8 leading-relaxed">
              Whether you are an educator, fellow ICT student, tech enthusiast, or software engineer, I am always keen to discuss open-source technology, cybersecurity principles, or educational AI tools.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/contact"
                className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-teal-500 text-slate-950 font-bold text-sm hover:opacity-95 shadow-[0_0_20px_rgba(0,242,254,0.3)] transition-all flex items-center gap-2"
              >
                <Mail className="w-4 h-4" />
                <span>Initialize Direct Contact</span>
              </Link>
              <Link
                to="/about"
                className="px-8 py-3.5 rounded-xl bg-[#0c1326] border border-[#162340] hover:border-cyan-400/50 text-slate-200 font-medium text-sm transition-all flex items-center gap-2"
              >
                <Terminal className="w-4 h-4 text-cyan-400" />
                <span>Learn More About Bright</span>
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
