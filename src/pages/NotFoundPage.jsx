import React from 'react';
import { Link } from 'react-router-dom';
import { Terminal, Home, ArrowLeft, ShieldAlert } from 'lucide-react';
import SEOHead from '../components/common/SEOHead';
import Badge from '../components/common/Badge';

export default function NotFoundPage() {
  return (
    <>
      <SEOHead
        title="404 - Telemetry Lost | DEV CYPHER"
        description="The requested cyber endpoint does not exist. Return to DEV CYPHER home."
        path="/404"
        ogType="website"
      />

      <main className="min-h-[80vh] flex items-center justify-center pt-28 pb-16 px-4">
        <div className="max-w-lg w-full text-center space-y-6 bg-[#0c1326] border border-[#162340] rounded-2xl p-8 sm:p-12 shadow-[0_15px_40px_rgba(0,0,0,0.8)] relative overflow-hidden">
          
          {/* Subtle Cyber Radar background circle */}
          <div className="w-40 h-40 rounded-full border border-cyan-500/20 mx-auto flex items-center justify-center animate-pulse">
            <div className="w-24 h-24 rounded-full border border-teal-500/30 flex items-center justify-center">
              <ShieldAlert className="w-12 h-12 text-cyan-400" />
            </div>
          </div>

          <div className="space-y-2">
            <Badge variant="cyan" size="sm">
              HTTP 404 // ROUTE_NOT_FOUND
            </Badge>
            <h1 className="text-4xl sm:text-5xl font-display font-extrabold text-white">
              Signal <span className="text-gradient-cyan">Lost</span>
            </h1>
            <p className="text-slate-400 text-sm leading-relaxed font-mono">
              The coordinate you requested could not be resolved in the DEV CYPHER network routing table.
            </p>
          </div>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              to="/"
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-teal-500 text-slate-950 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 hover:opacity-95 shadow-[0_0_20px_rgba(0,242,254,0.3)] transition-all"
            >
              <Home className="w-4 h-4" />
              <span>Return Home</span>
            </Link>

            <Link
              to="/projects"
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#080d1a] border border-[#162340] hover:border-cyan-400/50 text-slate-300 hover:text-white font-mono text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all"
            >
              <Terminal className="w-4 h-4 text-cyan-400" />
              <span>View Projects</span>
            </Link>
          </div>

        </div>
      </main>
    </>
  );
}
