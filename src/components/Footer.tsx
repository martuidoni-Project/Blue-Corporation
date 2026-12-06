interface FooterProps {
  onOpenAdmin: () => void;
}

export function Footer({onOpenAdmin}: FooterProps) {
  return (
    <footer className="bg-[#060E1F] border-t border-white/10 py-6">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-400">
        <p>© {new Date().getFullYear()} PT Blue Corporation Indonesia</p>
        <div className="flex items-center gap-4">
          <span>SCBD Jakarta Selatan · corporate@bluecorp.co.id</span>
          <button
            type="button"
            onClick={onOpenAdmin}
            className="text-slate-300 hover:text-blue-300 underline underline-offset-4 transition-colors cursor-pointer"
          >
            Kelola Portal
          </button>
        </div>
      </div>
    </footer>
  );
}
