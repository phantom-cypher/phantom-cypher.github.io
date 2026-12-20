import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowLeft, Clock, Calendar, User, Share2, Tag, Shield, Terminal, ArrowRight } from 'lucide-react';
import SEOHead from '../components/common/SEOHead';
import Badge from '../components/common/Badge';
import { blogArticles } from '../data/blogData';
import { siteConfig } from '../config/siteConfig';

export default function BlogPostPage() {
  const { slug } = useParams();
  const article = blogArticles.find(a => a.slug === slug);

  if (!article) {
    return <Navigate to="/blog" replace />;
  }

  // Related articles (excluding current)
  const relatedArticles = blogArticles
    .filter(a => a.slug !== article.slug)
    .slice(0, 2);

  // BlogPosting JSON-LD Schema
  const blogPostingJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": article.title,
    "description": article.summary,
    "datePublished": article.isoDate,
    "dateModified": article.isoDate,
    "author": {
      "@type": "Person",
      "name": siteConfig.ownerName,
      "url": `${siteConfig.siteUrl}/about`
    },
    "publisher": {
      "@type": "Organization",
      "name": siteConfig.brandName,
      "logo": {
        "@type": "ImageObject",
        "url": `${siteConfig.siteUrl}/favicon.svg`
      }
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `${siteConfig.siteUrl}/blog/${article.slug}`
    }
  };

  // Helper to render formatted markdown-like content blocks
  const renderFormattedContent = (rawText) => {
    const lines = rawText.trim().split('\n');
    const elements = [];
    let inCodeBlock = false;
    let codeBuffer = [];
    let blockKey = 0;

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];

      if (line.startsWith('```') || line.startsWith('~~~')) {
        if (inCodeBlock) {
          // Close code block
          elements.push(
            <pre key={`code-${blockKey++}`} className="my-6 p-4 rounded-xl bg-[#080d1a] border border-[#162340] overflow-x-auto text-xs font-mono text-cyan-300">
              <code>{codeBuffer.join('\n')}</code>
            </pre>
          );
          codeBuffer = [];
          inCodeBlock = false;
        } else {
          inCodeBlock = true;
        }
        continue;
      }

      if (inCodeBlock) {
        codeBuffer.push(line);
        continue;
      }

      if (line.startsWith('### ')) {
        elements.push(
          <h3 key={`h3-${blockKey++}`} className="text-2xl font-display font-bold text-white mt-10 mb-4">
            {line.replace('### ', '')}
          </h3>
        );
      } else if (line.startsWith('## ')) {
        elements.push(
          <h2 key={`h2-${blockKey++}`} className="text-3xl font-display font-bold text-white mt-12 mb-5">
            {line.replace('## ', '')}
          </h2>
        );
      } else if (line.startsWith('> ')) {
        elements.push(
          <blockquote key={`quote-${blockKey++}`} className="my-6 p-4 rounded-r-xl border-l-4 border-cyan-400 bg-cyan-950/20 text-slate-200 italic font-mono text-sm">
            {line.replace('> ', '')}
          </blockquote>
        );
      } else if (line.startsWith('---')) {
        elements.push(
          <hr key={`hr-${blockKey++}`} className="my-8 border-[#162340]" />
        );
      } else if (line.startsWith('- ')) {
        elements.push(
          <li key={`li-${blockKey++}`} className="text-slate-300 ml-4 list-disc mb-2 text-sm leading-relaxed">
            {line.replace('- ', '')}
          </li>
        );
      } else if (/^\d+\.\s/.test(line)) {
        elements.push(
          <p key={`num-${blockKey++}`} className="text-slate-300 font-mono text-sm mb-2 leading-relaxed pl-2">
            {line}
          </p>
        );
      } else if (line.trim().length > 0) {
        elements.push(
          <p key={`p-${blockKey++}`} className="text-slate-300 leading-relaxed mb-4 text-base">
            {line}
          </p>
        );
      }
    }

    return elements;
  };

  return (
    <>
      <SEOHead
        title={`${article.title} | DEV CYPHER`}
        description={article.summary}
        path={`/blog/${article.slug}`}
        ogType="article"
        jsonLd={blogPostingJsonLd}
      />

      <main className="pt-32 pb-24">
        <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Back button */}
          <div className="mb-8">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-xs font-mono text-cyan-400 hover:text-cyan-300 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Articles</span>
            </Link>
          </div>

          {/* Article Header */}
          <header className="mb-12 border-b border-[#162340] pb-10">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <Badge variant="cyan" size="sm">
                {article.category}
              </Badge>
              <span className="text-xs font-mono text-slate-400 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-cyan-400" />
                {article.readTime}
              </span>
              <span className="text-xs font-mono text-slate-500">•</span>
              <span className="text-xs font-mono text-slate-400 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-slate-500" />
                {article.date}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-white leading-tight mb-4">
              {article.title}
            </h1>

            <p className="text-lg text-cyan-400/90 font-mono mb-8">
              {article.subtitle}
            </p>

            {/* Author Byline */}
            <div className="flex items-center justify-between gap-4 p-4 rounded-xl bg-[#0c1326] border border-[#162340]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-tr from-cyan-500/20 to-teal-500/20 border border-cyan-400/40 flex items-center justify-center text-cyan-300 font-bold font-mono text-sm">
                  BE
                </div>
                <div>
                  <span className="text-sm font-display font-semibold text-white block">
                    {article.author}
                  </span>
                  <span className="text-xs font-mono text-slate-400">
                    B.Ed ICT • University of Cape Coast, Ghana
                  </span>
                </div>
              </div>

              <div className="hidden sm:flex items-center gap-2 text-xs font-mono text-slate-400">
                <Shield className="w-3.5 h-3.5 text-emerald-400" />
                <span>Verified Peer Article</span>
              </div>
            </div>
          </header>

          {/* Article Body */}
          <div className="prose prose-invert max-w-none mb-16 text-slate-200">
            {renderFormattedContent(article.content)}
          </div>

          {/* Article Footer & Author Card */}
          <footer className="pt-10 border-t border-[#162340] mb-16">
            <div className="bg-[#0c1326] rounded-2xl border border-[#162340] p-8 flex flex-col sm:flex-row items-center gap-6">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500 to-teal-500 text-slate-950 font-display font-extrabold text-2xl flex items-center justify-center shrink-0">
                DC
              </div>
              <div className="space-y-2 text-center sm:text-left">
                <h3 className="text-lg font-display font-bold text-white">
                  Published under DEV CYPHER
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Authored by <strong>Bright Bentum Eshun</strong>. DEV CYPHER documents academic research, technology experimentation, and software design principles in Ghana and beyond.
                </p>
                <div className="pt-2">
                  <Link
                    to="/about"
                    className="inline-flex items-center gap-1.5 text-xs font-mono text-cyan-400 hover:text-cyan-300"
                  >
                    <span>Read Bright's full background</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </footer>

          {/* Related Articles */}
          {relatedArticles.length > 0 && (
            <section className="border-t border-[#162340] pt-12">
              <h3 className="text-xl font-display font-bold text-white mb-6">
                Recommended Explorations
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {relatedArticles.map(rel => (
                  <Link
                    key={rel.slug}
                    to={`/blog/${rel.slug}`}
                    className="bg-[#0c1326] p-6 rounded-xl border border-[#162340] hover:border-cyan-500/40 transition-all group flex flex-col justify-between"
                  >
                    <div>
                      <span className="text-[11px] font-mono text-cyan-400 uppercase tracking-wider block mb-2">
                        {rel.category}
                      </span>
                      <h4 className="text-base font-display font-bold text-white group-hover:text-cyan-300 transition-colors mb-2">
                        {rel.title}
                      </h4>
                      <p className="text-xs text-slate-400 line-clamp-2">
                        {rel.summary}
                      </p>
                    </div>
                    <div className="pt-4 mt-4 border-t border-[#162340] flex items-center justify-between text-xs font-mono text-slate-400">
                      <span>{rel.readTime}</span>
                      <span className="text-cyan-400 group-hover:translate-x-1 transition-transform flex items-center gap-1">
                        Read ›
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}

        </article>
      </main>
    </>
  );
}
