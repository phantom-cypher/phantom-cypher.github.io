import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, ArrowRight, Filter, Calendar, Clock, User } from 'lucide-react';
import SEOHead from '../components/common/SEOHead';
import Badge from '../components/common/Badge';
import { blogArticles, blogCategories } from '../data/blogData';
import { siteConfig } from '../config/siteConfig';

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredArticles = selectedCategory === "All"
    ? blogArticles
    : blogArticles.filter(a => a.category === selectedCategory);

  return (
    <>
      <SEOHead
        title="Technology & Engineering Blog | DEV CYPHER - Bright Bentum Eshun"
        description="Technical articles and explorations on Cybersecurity education, Local AI, ICT in Ghana, and modern Web Development by Bright Bentum Eshun (DEV CYPHER)."
        path="/blog"
        ogType="website"
      />

      <main className="pt-32 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header */}
          <div className="max-w-3xl mb-12">
            <div className="flex items-center gap-2 mb-3">
              <Badge variant="cyan" size="sm">
                TECH JOURNAL & ESSAYS
              </Badge>
              <span className="text-xs font-mono text-slate-400">Written by Bright Bentum Eshun</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-display font-extrabold text-white mb-6">
              Engineering <span className="text-gradient-cyan">Insights</span>
            </h1>
            <p className="text-lg text-slate-300 leading-relaxed">
              Perspectives, research notes, and tutorials covering defensive cybersecurity fundamentals, on-device artificial intelligence, Ghanaian educational technology, and scalable frontend architecture.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="mb-12 bg-[#0c1326] p-4 rounded-2xl border border-[#162340] flex flex-wrap items-center gap-2">
            <span className="text-xs font-mono text-slate-400 mr-2 flex items-center gap-1.5 pl-2">
              <Filter className="w-3.5 h-3.5 text-cyan-400" />
              <span>Category Filter:</span>
            </span>
            {blogCategories.map((category) => (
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

          {/* Articles Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {filteredArticles.map((article) => (
              <article
                key={article.slug}
                className="bg-[#0c1326] rounded-2xl border border-[#162340] hover:border-cyan-500/40 p-8 flex flex-col justify-between transition-all duration-300 hover:shadow-[0_0_25px_rgba(0,242,254,0.1)] group"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-4">
                    <Badge variant="cyan" size="sm">
                      {article.category}
                    </Badge>
                    <div className="flex items-center gap-3 text-xs font-mono text-slate-400">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-cyan-400" />
                        {article.readTime}
                      </span>
                    </div>
                  </div>

                  <h2 className="text-2xl font-display font-bold text-white group-hover:text-cyan-300 transition-colors mb-3 leading-snug">
                    <Link to={`/blog/${article.slug}`}>
                      {article.title}
                    </Link>
                  </h2>

                  <p className="text-sm font-mono text-cyan-400/90 mb-4 line-clamp-1">
                    {article.subtitle}
                  </p>

                  <p className="text-sm text-slate-300 leading-relaxed mb-6">
                    {article.summary}
                  </p>
                </div>

                <div className="pt-6 border-t border-[#162340] flex items-center justify-between text-xs font-mono">
                  <div className="flex items-center gap-2 text-slate-400">
                    <Calendar className="w-3.5 h-3.5 text-slate-500" />
                    <span>{article.date}</span>
                  </div>

                  <Link
                    to={`/blog/${article.slug}`}
                    className="inline-flex items-center gap-1.5 text-cyan-400 group-hover:text-cyan-300 font-semibold transition-colors"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

        </div>
      </main>
    </>
  );
}
