import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="min-h-[85vh] flex items-center px-6 py-16 relative z-10 fade-in-section opacity-0 translate-y-8">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        
        {/* Sisi Kiri: Foto Pahlawan dengan Efek Hitam Putih ke Berwarna */}
        <div className="flex gap-4 md:gap-8 justify-center order-2 lg:order-1 relative">
          
          {/* Efek Cahaya di Belakang Foto */}
          <div className="absolute inset-0 bg-secondary/10 blur-[120px] rounded-full -z-10 scale-150"></div>
          
          {/* Foto Cut Nyak Dien */}
          <div className="relative group transition-all duration-700 hover:-translate-y-3">
            <div className="w-40 h-56 md:w-64 md:h-80 rounded-full overflow-hidden border-[8px] border-surface shadow-[0_20px_50px_rgba(0,0,0,0.15)] transition-all duration-700 group-hover:shadow-secondary/20">
              <img 
                src="/images/cnd.jpg" 
                alt="Cut Nyak Dien" 
                // Di sini letak perubahannya: grayscale ke berwarna saat hover
                className="w-full h-full object-cover transition-all duration-[1000ms] ease-in-out grayscale group-hover:grayscale-0 scale-110 group-hover:scale-100"
              />
            </div>
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-surface-container-highest border border-outline-variant px-6 py-2 rounded-full shadow-lg whitespace-nowrap">
              <span className="font-headline italic text-primary font-bold">Cut Nyak Dien</span>
            </div>
          </div>

          {/* Foto Teuku Umar */}
          <div className="relative group mt-16 md:mt-24 transition-all duration-700 hover:-translate-y-3">
            <div className="w-40 h-56 md:w-64 md:h-80 rounded-full overflow-hidden border-[8px] border-surface shadow-[0_20px_50px_rgba(0,0,0,0.15)] transition-all duration-700 group-hover:shadow-secondary/20">
              <img 
                src="/images/tu.jpg" 
                alt="Teuku Umar" 
                // Di sini letak perubahannya: grayscale ke berwarna saat hover
                className="w-full h-full object-cover transition-all duration-[1000ms] ease-in-out grayscale group-hover:grayscale-0 scale-110 group-hover:scale-100"
              />
            </div>
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-surface-container-highest border border-outline-variant px-6 py-2 rounded-full shadow-lg whitespace-nowrap">
              <span className="font-headline italic text-primary font-bold">Teuku Umar</span>
            </div>
          </div>
        </div>

        {/* Sisi Kanan: Teks Narasi */}
        <div className="text-center lg:text-left space-y-8 order-1 lg:order-2">
          <div className="inline-flex items-center gap-2 bg-secondary-container/50 text-on-secondary-container px-4 py-2 rounded-full border border-secondary/20 shadow-sm">
            <span className="material-symbols-outlined text-sm">history_edu</span>
            <span className="text-xs font-bold tracking-[0.2em] uppercase">Arsip Pahlawan Aceh</span>
          </div>
          
          <h1 className="text-5xl md:text-8xl font-headline text-primary leading-[1] lg:leading-[1.1]">
            Darah & Doa <br /> 
            <span className="italic text-secondary">Tanah Rencong</span>
          </h1>
          
          <p className="text-xl italic text-on-surface-variant max-w-xl leading-relaxed">
            "Saksi bisu keberanian dua pahlawan yang menyatukan sumpah di bawah langit Aceh, berjuang hingga titik darah terakhir."
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
            <button className="bg-primary text-on-primary px-10 py-4 rounded-xl font-bold shadow-xl hover:shadow-primary/30 hover:-translate-y-1 transition-all flex items-center justify-center gap-3">
              Mulai Menjelajah
              <span className="material-symbols-outlined">explore</span>
            </button>
            <button className="border-2 border-outline-variant text-primary px-10 py-4 rounded-xl font-bold hover:bg-surface-container-low transition-all">
              Lihat Galeri
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;