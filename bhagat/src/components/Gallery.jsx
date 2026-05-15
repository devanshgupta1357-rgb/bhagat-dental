const images = [
  {
    src: 'https://drbhagatdentalclinic.lovable.app/assets/gallery-1-BLvq2byQ.jpg',
    alt: 'Clinic treatment room with dental chair',
  },
  {
    src: 'https://drbhagatdentalclinic.lovable.app/assets/gallery-2-DvoO8EZ3.jpg',
    alt: 'Clinic secondary treatment area',
  },
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 reveal">
          <p className="text-xs font-bold tracking-widest text-[#2563EB] uppercase mb-3">Clinic Gallery</p>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900">A clean, comfortable environment</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {images.map((img, i) => (
            <div
              key={i}
              className="group relative overflow-hidden rounded-3xl shadow-md hover:shadow-xl transition-all duration-500 reveal"
              style={{ transitionDelay: `${i * 150}ms`, height: '22rem' }}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              {/* Subtle overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
