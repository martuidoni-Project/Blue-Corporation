interface FooterProps {
  onOpenAdmin: () => void;
}

export function Footer({onOpenAdmin}: FooterProps) {
  return (
    <footer className="bg-white border-t border-slate-200 py-6">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-500">
        <p>© {new Date().getFullYear()} PT Blue Corporation Indonesia</p>
        <div className="flex items-center gap-4">
          <span>SCBD Jakarta Selatan · corporate@bluecorp.co.id</span>
          <button
            type="button"
            onClick={onOpenAdmin}
            className="text-slate-600 hover:text-blue-700 underline underline-offset-4 transition-colors cursor-pointer"
          >
            Kelola Portal
          </button>
        </div>
      </div>
    </footer>
  );
}
