import {ArrowUpRight} from 'lucide-react';
import {SERVICE_DIVISIONS} from '../data/corporateData';

const SHORT_DIVISIONS = [
  {
    id: 'construction',
    number: '01',
    name: 'Blue Construction',
    subtitle: 'Konstruksi & Infrastruktur',
    websiteUrl: SERVICE_DIVISIONS[0].websiteUrl,
    websiteLabel: SERVICE_DIVISIONS[0].websiteLabel,
  },
  {
    id: 'realestate',
    number: '02',
    name: 'Blue Real Estate',
    subtitle: 'Properti & Manajemen Aset',
    websiteUrl: SERVICE_DIVISIONS[1].websiteUrl,
    websiteLabel: SERVICE_DIVISIONS[1].websiteLabel,
  },
  {
    id: 'autoblue',
    number: '03',
    name: 'Auto Blue',
    subtitle: 'Armada & Otomotif Korporat',
    websiteUrl: SERVICE_DIVISIONS[2].websiteUrl,
    websiteLabel: SERVICE_DIVISIONS[2].websiteLabel,
  },
] as const;

export function DivisionPortal() {
  return (
    <section
      aria-label="Portal Divisi Blue Corporation"
      className="flex-1 flex items-center justify-center bg-slate-50 py-16 lg:py-24"
    >
      <div className="w-full max-w-[1200px] mx-auto px-6 lg:px-10">
        <div className="max-w-xl mx-auto text-center mb-12 space-y-2">
          <h1
            className="font-display font-bold tracking-tight text-slate-900"
            style={{fontSize: 'clamp(1.875rem, 3vw, 2.75rem)'}}
          >
            Lini Bisnis Blue Corporation
          </h1>
          <p className="text-sm md:text-base text-slate-600">
            Pilih divisi di bawah ini untuk menuju portal website resmi masing-masing unit usaha.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {SHORT_DIVISIONS.map((division) => (
            <a
              key={division.id}
              href={division.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-white border border-slate-200 hover:border-blue-700 rounded-xl p-8 min-h-[260px] flex flex-col justify-between text-center transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
            >
              <div className="flex items-center justify-between text-slate-400">
                <span className="font-mono tabular-nums text-xs font-medium">
                  {division.number}.
                </span>
                <ArrowUpRight className="w-5 h-5 group-hover:text-blue-700 transition-colors" />
              </div>

              <div className="my-auto py-6 space-y-2">
                <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 group-hover:text-blue-700 transition-colors">
                  {division.name}
                </h2>
                <p className="text-sm text-slate-600">{division.subtitle}</p>
              </div>

              <div className="pt-5 border-t border-slate-100 flex items-center justify-center gap-2">
                <span className="font-mono text-xs text-slate-500 truncate">
                  {division.websiteLabel}
                </span>
                <span aria-hidden="true" className="text-slate-300">
                  ·
                </span>
                <span className="text-xs font-semibold text-blue-700 whitespace-nowrap shrink-0">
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
