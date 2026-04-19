import React from 'react';

interface TimelineEvent {
  year: string;
  title: string;
  desc: string;
  img: string;
  category: string;
}

const Timeline: React.FC = () => {
  const events: TimelineEvent[] = [
    {
      year: "1873",
      category: "Awal Invasi",
      title: "Pecahnya Perang Aceh",
      desc: "Belanda menyatakan perang terhadap Kesultanan Aceh. Cut Nyak Dien mulai membakar semangat perlawanan rakyat di garis depan.",
      img: "/images/event1.jpg"
    },
    {
      year: "1880",
      category: "Sumpah Setia",
      title: "Pernikahan Perjuangan",
      desc: "Cut Nyak Dien menikah dengan Teuku Umar. Keduanya bersumpah untuk membebaskan Tanah Rencong dari belenggu kolonial.",
      img: "/images/event2.jpg"
    },
    {
      year: "1893",
      category: "Taktik Perang",
      title: "Strategi Kamuflase",
      desc: "Teuku Umar berpura-pura menyerah kepada Belanda untuk mencuri senjata dan perlengkapan perang sebelum kembali memihak rakyat.",
      img: "/images/event3.jpg"
    },
    {
      year: "1899",
      category: "Tragedi Meulaboh",
      title: "Gugurnya Teuku Umar",
      desc: "Teuku Umar gugur dalam serangan mendadak di Meulaboh. Cut Nyak Dien bersumpah untuk terus memimpin gerilya meski dalam kesendirian.",
      img: "/images/event4.jpg"
    },
    {
      year: "1905",
      category: "Akhir Perlawanan",
      title: "Penangkapan & Pengasingan",
      desc: "Dalam kondisi sakit dan mata yang mulai buta, Cut Nyak Dien ditangkap dan diasingkan ke Sumedang hingga akhir hayatnya.",
      img: "/images/event5.jpg"
    }
  ];

  return (
    <section id="timeline" className="py-24 bg-surface-container-low px-6 fade-in-section transition-all duration-1000 opacity-0 translate-y-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20 space-y-4">
          <span className="text-secondary font-bold tracking-[0.3em] uppercase text-xs italic">Kronologi Peristiwa</span>
          <h2 className="text-5xl md:text-6xl font-headline text-primary">Jejak Langkah Perjuangan</h2>
        </div>

        <div className="relative">
          {/* Garis Tengah untuk Desktop */}
          <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-outline-variant -translate-x-1/2 hidden md:block opacity-40"></div>

          <div className="space-y-20">
            {events.map((event, idx) => (
              <div key={idx} className={`relative flex flex-col ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-12`}>
                
                {/* Bagian Teks */}
                <div className={`md:w-1/2 w-full ${idx % 2 === 0 ? 'md:text-right' : 'md:text-left'} px-6`}>
                  <div className="inline-block px-4 py-1 bg-secondary-container/30 text-secondary rounded-full text-xs font-bold mb-3">
                    {event.category}
                  </div>
                  <h3 className="text-5xl font-headline font-bold text-tertiary-fixed-dim block mb-2">{event.year}</h3>
                  <h4 className="text-2xl font-headline text-primary mb-4">{event.title}</h4>
                  <p className="text-on-surface-variant leading-relaxed italic text-lg">{event.desc}</p>
                </div>

                {/* Titik Tengah */}
                <div className="absolute left-1/2 -translate-x-1/2 w-4 h-4 bg-primary rounded-full border-4 border-surface z-10 hidden md:block shadow-lg shadow-primary/20"></div>

                {/* Bagian Gambar */}
                <div className="md:w-1/2 w-full px-6">
                  <div className="group relative overflow-hidden rounded-[2.5rem] shadow-2xl transition-all duration-500 hover:rotate-1">
                    <img 
                      src={event.img} 
                      className="w-full aspect-video object-cover grayscale transition-all duration-1000 group-hover:grayscale-0 scale-110 group-hover:scale-100" 
                      alt={event.title} 
                    />
                    <div className="absolute inset-0 bg-primary/20 opacity-40 group-hover:opacity-0 transition-opacity"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Timeline;