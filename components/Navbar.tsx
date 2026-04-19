const Navbar = () => (
  <header className="bg-surface/80 backdrop-blur-md sticky top-0 z-50 border-b border-outline-variant/20">
    <div className="max-w-7xl mx-auto px-8 py-5 flex justify-between items-center">
      <div className="text-2xl font-bold font-headline italic text-primary">The Living Archive</div>
      <nav className="hidden md:flex gap-8 font-medium text-on-surface-variant">
        <a href="#" className="hover:text-primary transition-all">Pahlawan</a>
        <a href="#timeline" className="hover:text-primary transition-all">Garis Waktu</a>
        <a href="#gallery" className="hover:text-primary transition-all border-b-2 border-primary">Galeri</a>
      </nav>
      <button className="bg-primary text-on-primary px-6 py-2.5 rounded-xl hover:opacity-90 flex items-center gap-2 group transition-all">
        <span className="text-sm font-bold">Mulai Penelusuran</span>
        <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">arrow_forward</span>
      </button>
    </div>
  </header>
);
export default Navbar;