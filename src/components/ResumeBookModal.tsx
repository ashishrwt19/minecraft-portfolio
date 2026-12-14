import React from 'react';
import { ExternalLink, Mail, MapPin, Phone, Printer, X } from 'lucide-react';
import { useMinecraftGame } from '../context/MinecraftGameContext';
import { PROFILE } from '../data/profile';
import { mcAudio } from '../utils/mcAudio';

export const ResumeBookModal: React.FC = () => {
  const { resumeOpen, setResumeOpen } = useMinecraftGame();
  if (!resumeOpen) return null;

  return (
    <div
      data-no-break="true"
      className="fixed inset-0 z-[115] flex items-center justify-center bg-black/78 p-3 backdrop-blur-xs sm:p-6"
      onClick={() => setResumeOpen(false)}
    >
      <div
        className="flex max-h-[88vh] w-full max-w-4xl flex-col overflow-hidden border-[5px] border-[#3d2612] bg-[#f4e8c6] text-[#261a0e] shadow-[inset_0_0_0_4px_#d8c28f,0_16px_0_rgba(0,0,0,0.85)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[#b59c6b] bg-[#e6d5a7] px-5 py-3">
          <div>
            <p className="font-pixel text-[8px] text-[#7a3c12]">SIGNED WRITTEN BOOK · FULL RESUME</p>
            <h2 className="mt-0.5 font-pixel text-xs text-[#1f140a] sm:text-sm">
              {PROFILE.name} — {PROFILE.role}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                mcAudio.playClick();
                window.print();
              }}
              className="mc-btn mc-btn-emerald flex items-center gap-1.5 px-3 py-1.5 font-pixel text-[8px]"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>PRINT / PDF</span>
            </button>
            <button
              type="button"
              onClick={() => setResumeOpen(false)}
              className="flex h-8 w-8 items-center justify-center border-2 border-[#3d2612] bg-[#8f3822] text-white hover:bg-[#b54528]"
              aria-label="Close Resume Book"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Full Resume Content */}
        <div className="space-y-6 overflow-y-auto p-5 sm:p-7">
          {/* Contact Strip */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-b-2 border-[#cbb483] pb-4 font-body text-xs text-[#3b2917] sm:text-sm">
            <a href={`mailto:${PROFILE.email}`} className="inline-flex items-center gap-1.5 font-semibold hover:underline">
              <Mail className="h-3.5 w-3.5 text-[#7a3c12]" />
              {PROFILE.email}
            </a>
            <a href={PROFILE.phoneHref} className="inline-flex items-center gap-1.5 hover:underline">
              <Phone className="h-3.5 w-3.5 text-[#7a3c12]" />
              {PROFILE.phone}
            </a>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#7a3c12]" />
              {PROFILE.location}
            </span>
            {PROFILE.socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-[#1e5c2a] hover:underline"
              >
                {s.label}
                <ExternalLink className="h-3 w-3" />
              </a>
            ))}
          </div>

          {/* Summary */}
          <div>
            <h3 className="font-pixel text-[10px] text-[#7a3c12]">SUMMARY</h3>
            <p className="mt-2 font-body text-sm leading-relaxed text-[#2b1e12]">
              {PROFILE.hero.summary}
            </p>
          </div>

          {/* Experience */}
          <div>
            <h3 className="font-pixel text-[10px] text-[#7a3c12]">EXPERIENCE</h3>
            <div className="mt-3 space-y-4">
              {PROFILE.experience.map((exp) => (
                <div key={exp.chapter} className="border-l-4 border-[#8a5a2b] pl-3.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="font-body text-sm font-bold text-[#1a1108] sm:text-base">
                      {exp.role} · <span className="text-[#236630]">{exp.company}</span>
                    </h4>
                    <span className="font-pixel text-[8px] text-[#7a4b16]">{exp.period}</span>
                  </div>
                  <p className="mt-1 font-body text-xs text-[#3b2a19] sm:text-sm">{exp.description}</p>
                  <ul className="mt-1.5 list-disc space-y-1 pl-4 font-body text-xs text-[#2b1e12]">
                    {exp.highlights.map((h, i) => (
                      <li key={i}>{h}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Key Projects */}
          <div>
            <h3 className="font-pixel text-[10px] text-[#7a3c12]">SHIPPED PRODUCTION PROJECTS</h3>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {PROFILE.projects.map((p) => (
                <div key={p.id} className="border-2 border-[#b89f6e] bg-[#fbf3db] p-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-body text-sm font-bold text-[#1a1108]">{p.title}</span>
                    <span className="font-mc text-sm text-[#7a4b16]">{p.year}</span>
                  </div>
                  <p className="mt-1 font-body text-xs text-[#3b2a19]">{p.summary}</p>
                  <div className="mt-2 flex flex-wrap gap-1">
                    {p.stack.map((t) => (
                      <span
                        key={t}
                        className="border border-[#c7b082] bg-[#efe1b8] px-1.5 py-0.5 font-mc text-xs text-[#2b1e12]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Skills & Education */}
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <h3 className="font-pixel text-[10px] text-[#7a3c12]">TECHNICAL SKILLS</h3>
              <div className="mt-2.5 space-y-2">
                {PROFILE.skills.map((g) => (
                  <div key={g.index} className="font-body text-xs text-[#2b1e12]">
                    <strong className="text-[#1a1108]">{g.domain}:</strong> {g.skills.join(', ')}
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-pixel text-[10px] text-[#7a3c12]">EDUCATION</h3>
              <div className="mt-2.5 space-y-2.5">
                {PROFILE.education.map((e) => (
                  <div key={e.degree} className="font-body text-xs text-[#2b1e12]">
                    <div className="font-bold text-[#1a1108]">{e.degree}</div>
                    <div className="text-[#236630]">
                      {e.institution} ({e.period})
                    </div>
                    <div className="text-[#4d3824]">{e.note}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
