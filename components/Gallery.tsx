import React from 'react';

const Gallery: React.FC = () => {
  const artifacts = [
    { name: "Rencong", desc: "Simbol keberanian rakyat Aceh.", img: "3" },
    { name: "Kopiah Meukeutop", desc: "Penutup kepala tradisional bangsawan Aceh.", img: "0" },
    { name: "Banda Aceh 1880", desc: "Kondisi Aceh saat masa perang.", img: "1" }
  ];

  return (
    <section id="gallery" className="py-24 px-6 fade-in-section transition-all duration-1000 opacity-0 translate-y-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <span className="text-xs font-bold tracking-[0.3em] uppercase text-secondary">Khazanah Budaya</span>
          <h2 className="text-4xl md:text-5xl font-headline text-primary">Galeri Artefak Aceh</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {artifacts.map((art, i) => (
            <div key={i} className="group relative overflow-hidden rounded-2xl shadow-lg aspect-square">
              <img src={`http://googleusercontent.com/profile/picture/${art.img}`} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0" alt={art.name} />
              <div className="absolute inset-0 bg-primary/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-6">
                <h4 className="text-surface font-headline text-xl">{art.name}</h4>
                <p className="text-surface/80 text-sm italic">{art.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;