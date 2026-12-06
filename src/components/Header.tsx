export function Header() {
  return (
    <header className="sticky top-0 z-40 bg-[#060E1F]/80 backdrop-blur-md border-b border-white/10">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10 h-16 md:h-[72px] flex items-center justify-center">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({top: 0, behavior: 'smooth'});
          }}
          className="font-display text-xl md:text-2xl font-bold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400 rounded-sm"
        >
          Blue Corporation
        </a>
      </div>
    </header>
  );
}
