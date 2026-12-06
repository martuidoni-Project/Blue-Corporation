import {ArrowUpRight} from 'lucide-react';
import type {DivisionCardItem} from '../services/divisionService';

interface DivisionPortalProps {
  divisions: DivisionCardItem[];
}

export function DivisionPortal({divisions}: DivisionPortalProps) {
  return (
    <section
      aria-label="Portal Divisi Blue Corporation"
      className="relative flex-1 flex items-center justify-center overflow-hidden bg-[#060E1F] py-16 lg:py-24"
    >
      {/* Layered Architectural Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(ellipse 75% 55% at 50% 0%, rgba(37, 99, 235, 0.2) 0%, rgba(15, 23, 42, 0.12) 55%, transparent 100%), radial-gradient(circle at 85% 90%, rgba(56, 189, 248, 0.08) 0%, transparent 50%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255, 255, 255, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.04) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          maskImage:
            'radial-gradient(ellipse 80% 70% at 50% 42%, rgba(0, 0, 0, 1) 15%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 70% at 50% 42%, rgba(0, 0, 0, 1) 15%, transparent 100%)',
        }}
      />

      <div className="relative z-10 w-full max-w-[1200px] mx-auto px-6 lg:px-10">
        <div className="max-w-xl mx-auto text-center mb-12 lg:mb-14 space-y-3">
          <div
            aria-hidden="true"
            className="mx-auto w-16 h-px bg-gradient-to-r from-transparent via-blue-400/60 to-transparent mb-4"
          />
          <h1
            className="font-display font-bold tracking-tight text-white"
            style={{fontSize: 'clamp(1.875rem, 3vw, 2.75rem)'}}
          >
            Lini Bisnis Blue Corporation
          </h1>
          <p className="text-sm md:text-base text-slate-300 tracking-[0.01em]">
            Pilih divisi di bawah ini untuk menuju portal website resmi masing-masing unit usaha.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {divisions.map((division) => (
            <a
              key={division.id}
              href={division.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative bg-[#0B172E]/85 backdrop-blur-md border border-white/10 hover:border-blue-400/60 hover:bg-[#0F1E3A]/95 rounded-xl p-8 min-h-[268px] flex flex-col justify-between text-center transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
            >
              <div className="flex items-center justify-between text-slate-400">
                <span className="font-mono tabular-nums text-xs font-medium">
                  {division.order}.
                </span>
                <ArrowUpRight className="w-5 h-5 group-hover:text-blue-300 transition-colors" />
              </div>

              <div className="my-auto py-6 space-y-2">
                <h2 className="font-display text-2xl font-bold tracking-tight text-white group-hover:text-blue-200 transition-colors">
                  {division.name}
                </h2>
                <p className="text-sm text-slate-300 tracking-[0.01em]">{division.subtitle}</p>
              </div>

              <div className="pt-5 border-t border-white/10 flex items-center justify-center gap-2">
                <span className="font-mono text-xs text-slate-400 truncate">
                  {division.websiteLabel}
                </span>
                <span aria-hidden="true" className="text-slate-600">
                  ·
                </span>
                <span className="text-xs font-semibold text-blue-300 group-hover:text-blue-200 whitespace-nowrap shrink-0">
                  Buka Website
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
