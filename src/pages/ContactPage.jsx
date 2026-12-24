import React, { useState } from 'react';
import { Mail, MapPin, Send, Github, Linkedin, AlertCircle, CheckCircle2, ShieldCheck, Terminal, Copy, Check } from 'lucide-react';
import SEOHead from '../components/common/SEOHead';
import Badge from '../components/common/Badge';
import { siteConfig } from '../config/siteConfig';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submittedStatus, setSubmittedStatus] = useState(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    const email = siteConfig.socials.email;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(email);
      } else {
        const helper = document.createElement('textarea');
        helper.value = email;
        helper.setAttribute('readonly', '');
        helper.style.position = 'absolute';
        helper.style.left = '-9999px';
        document.body.appendChild(helper);
        helper.select();
        document.execCommand('copy');
        document.body.removeChild(helper);
      }
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Transparently open the user's default email client with pre-filled content
    const recipient = siteConfig.socials.email;
    const emailSubject = encodeURIComponent(formData.subject || `Inquiry from ${formData.name} via DEV CYPHER`);
    const emailBody = encodeURIComponent(
      `Sender Name: ${formData.name}\nSender Email: ${formData.email}\n\nMessage:\n${formData.message}`
    );

    window.location.href = `mailto:${recipient}?subject=${emailSubject}&body=${emailBody}`;

    setSubmittedStatus('initiated');
  };

  return (
    <>
      <SEOHead
        title="Contact Bright Bentum Eshun | DEV CYPHER - Initialize Communication"
        description="Get in touch with Bright Bentum Eshun (DEV CYPHER). Connect for academic discussions, open-source collaboration, and technology inquiries in Cape Coast, Ghana."
        path="/contact"
        ogType="website"
      />

      <main className="pt-32 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header */}
          <div className="max-w-3xl mb-12">
            <div className="flex items-center gap-2 mb-3">
              <Badge variant="cyan" dot={true} size="sm">
                INITIALIZE CONTACT
              </Badge>
              <span className="text-xs font-mono text-slate-400">Communication Terminal</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-display font-extrabold text-white mb-6">
              Connect with <span className="text-gradient-cyan">DEV CYPHER</span>
            </h1>
            <p className="text-lg text-slate-300 leading-relaxed">
              Open for professional inquiries, technology discussions, academic exchange with University of Cape Coast peers, and open-source collaboration.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Left 5 Cols: Contact Details & Integrity Card */}
            <div className="lg:col-span-5 space-y-6">
              
              <div className="bg-[#0c1326] rounded-2xl border border-[#162340] p-8 space-y-6 shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
                <h2 className="text-xl font-display font-bold text-white flex items-center gap-2">
                  <Terminal className="w-5 h-5 text-cyan-400" />
                  <span>Communication Endpoints</span>
                </h2>

                <div className="space-y-4 font-mono text-xs">
                  <div className="flex items-start gap-3 p-3 rounded-xl bg-[#080d1a] border border-[#162340]">
                    <MapPin className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-slate-400 block text-[11px] uppercase">Base Coordinates:</span>
                      <span className="text-slate-200">Cape Coast, Central Region, Ghana</span>
                    </div>
                  </div>

                  <div className="flex items-start justify-between gap-3 p-3 rounded-xl bg-[#080d1a] border border-[#162340]">
                    <div className="flex items-start gap-3 min-w-0">
                      <Mail className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                      <div className="min-w-0">
                        <span className="text-slate-400 block text-[11px] uppercase">Direct Email Endpoint:</span>
                        <span className="text-cyan-300 break-all">{siteConfig.socials.email}</span>
                        <span className="text-[10px] text-slate-500 block mt-0.5">Primary contact inbox</span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#0c1326] border border-[#162340] hover:border-cyan-400/50 text-slate-300 hover:text-cyan-300 text-[11px] font-mono transition-all"
                      title="Copy email address to clipboard"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          <span className="text-emerald-400">Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5 text-cyan-400" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#162340]">
                  <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3 font-semibold">
                    Public Social & Developer Profiles
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href={siteConfig.socials.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[#080d1a] border border-[#162340] text-slate-300 hover:text-cyan-400 hover:border-cyan-500/40 text-xs font-mono transition-all"
                    >
                      <Github className="w-4 h-4" />
                      <span>GitHub</span>
                    </a>

                    <a
                      href={siteConfig.socials.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[#080d1a] border border-[#162340] text-slate-300 hover:text-cyan-400 hover:border-cyan-500/40 text-xs font-mono transition-all"
                    >
                      <Linkedin className="w-4 h-4" />
                      <span>LinkedIn</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Data Privacy & Transparent Notice */}
              <div className="bg-[#080d1a] rounded-xl border border-[#162340] p-6 space-y-3">
                <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs font-semibold">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>Privacy & Zero-Tracking Guarantee</span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Personal and private information is protected. We do not harvest, store, or sell email communications. Inquiries submitted via this portal trigger direct email dispatch to Bright's inbox.
                </p>
              </div>

            </div>

            {/* Right 7 Cols: Transparent Functional Contact Form */}
            <div className="lg:col-span-7">
              <div className="bg-[#0c1326] rounded-2xl border border-[#162340] p-8 shadow-[0_10px_30px_rgba(0,0,0,0.5)] relative">
                
                {/* Form Header */}
                <div className="mb-6">
                  <h2 className="text-2xl font-display font-bold text-white mb-2">
                    Send a Direct Transmission
                  </h2>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-amber-950/30 border border-amber-800/40 text-amber-400 text-xs font-mono">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>Client-side dispatch: Automatically opens in your email client</span>
                  </div>
                </div>

                {submittedStatus === 'initiated' && (
                  <div className="mb-6 p-4 rounded-xl bg-emerald-950/30 border border-emerald-800/60 text-emerald-300 text-xs font-mono flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400 mt-0.5" />
                    <div>
                      <p className="font-bold">Email Transmission Initiated!</p>
                      <p className="text-slate-300 mt-0.5">
                        Your default mail client has been opened with your message. If it didn't trigger, you can directly email <strong className="text-cyan-300">{siteConfig.socials.email}</strong>.
                      </p>
                    </div>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="name" className="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-2 font-medium">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="e.g. Samuel Mensah"
                        className="w-full px-4 py-3 rounded-xl bg-[#080d1a] border border-[#162340] focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 text-slate-100 placeholder-slate-600 text-sm outline-none transition-all"
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-2 font-medium">
                        Your Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="samuel@example.com"
                        className="w-full px-4 py-3 rounded-xl bg-[#080d1a] border border-[#162340] focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 text-slate-100 placeholder-slate-600 text-sm outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-2 font-medium">
                      Subject / Topic *
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      required
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="e.g. Feedback on P.H.A.N.T.O.M. / Tech Collaboration"
                      className="w-full px-4 py-3 rounded-xl bg-[#080d1a] border border-[#162340] focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 text-slate-100 placeholder-slate-600 text-sm outline-none transition-all"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-2 font-medium">
                      Message Content *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Write your inquiry, project proposal, or greeting..."
                      className="w-full px-4 py-3 rounded-xl bg-[#080d1a] border border-[#162340] focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 text-slate-100 placeholder-slate-600 text-sm outline-none transition-all resize-y"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-teal-500 text-slate-950 font-bold text-sm tracking-wider uppercase hover:opacity-95 shadow-[0_0_20px_rgba(0,242,254,0.3)] transition-all flex items-center justify-center gap-2"
                    >
                      <Send className="w-4 h-4" />
                      <span>Transmit Message via Email</span>
                    </button>
                    <p className="text-[11px] font-mono text-slate-500 text-center mt-2.5">
                      Direct integration. No third-party data tracking.
                    </p>
                  </div>
                </form>

              </div>
            </div>

          </div>

        </div>
      </main>
    </>
  );
}
