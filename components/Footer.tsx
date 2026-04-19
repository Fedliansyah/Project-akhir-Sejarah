import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-primary text-surface py-16 px-6">
      <div className="max-w-7xl mx-auto flex flex-col items-center gap-8">
        <div className="text-xl font-headline italic">The Living Archive</div>
        <div className="flex gap-6 text-sm opacity-70">
          <a href="#" className="hover:text-secondary">Twitter</a>
          <a href="#" className="hover:text-secondary">Instagram</a>
          <a href="#" className="hover:text-secondary">Email</a>
        </div>
        <div className="text-center text-xs tracking-widest opacity-50">
          © 2026 THE LIVING ARCHIVE. DEDICATED TO THE HEROES OF ACEH.
        </div>
      </div>
    </footer>
  );
};

export default Footer;