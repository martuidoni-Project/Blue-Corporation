export function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200 py-6">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-500">
        <p>© {new Date().getFullYear()} PT Blue Corporation Indonesia</p>
        <p>SCBD Jakarta Selatan · corporate@bluecorp.co.id</p>
      </div>
    </footer>
  );
}
