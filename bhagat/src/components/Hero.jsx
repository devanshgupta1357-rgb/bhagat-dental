export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-16" style={{background: 'linear-gradient(180deg, #F0F9FF 0%, #ffffff 60%)'}}>
      {/* Background blobs */}
      <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full blur-3xl opacity-40" style={{background: 'radial-gradient(circle, #38BDF8 0%, transparent 70%)'}} />
      <div className="absolute -bottom-12 -right-12 w-80 h-80 rounded-full blur-3xl opacity-30" style={{background: 'radial-gradient(circle, #2563EB 0%, transparent 70%)'}} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="fade-in-left">
            {/* Rating Badge */}
            <div className="inline-flex items-center gap-2 bg-white rounded-full px-4 py-2 shadow-md border border-slate-100 mb-6">
              <div className="flex items-center gap-0.5">
                {[1,2,3,4,5].map(i => (
                  <svg key={i} className="w-4 h-4" viewBox="0 0 20 20" fill={i <= 4 ? '#FACC15' : '#D1D5DB'}>
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                  </svg>
                ))}
              </div>
              <span className="text-sm font-semibold text-slate-900">4.6</span>
              <span className="text-xs text-slate-500">(22 reviews)</span>
              <span className="w-px h-4 bg-slate-200 mx-1" />
              <svg className="w-3.5 h-3.5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" strokeWidth={2}/>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6l4 2"/>
              </svg>
              <span className="text-xs text-slate-600">Open today · closes 8 PM</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 leading-tight mb-2">
              Dr Bhagat Dental Clinic
            </h1>
            <p className="text-xl md:text-2xl font-medium text-slate-600 mb-2">डॉ भगत डेंटल क्लिनिक</p>
            <p className="text-base md:text-lg text-slate-600 mb-6 leading-relaxed">
              Advanced &amp; Affordable Dental Care in Bori, Maharashtra.<br />
              Trusted by <span className="font-semibold text-slate-900">1000+ patients</span> in Bori.
            </p>

            {/* Hygiene badge */}
            <div className="inline-flex items-center gap-2 bg-green-50 border border-green-200 text-green-700 rounded-full px-4 py-2 text-sm font-medium mb-8 ring-1 ring-green-200">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
              </svg>
              Hygiene Sterilized Tools — 100% sterilized equipment for every procedure
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-3">
              <a
                href="#contact"
                className="flex items-center gap-2 bg-[#2563EB] hover:bg-[#1d4ed8] text-white font-semibold px-6 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-[1.02]"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2" strokeWidth={2}/>
                  <line x1="16" y1="2" x2="16" y2="6" strokeWidth={2} strokeLinecap="round"/>
                  <line x1="8" y1="2" x2="8" y2="6" strokeWidth={2} strokeLinecap="round"/>
                  <line x1="3" y1="10" x2="21" y2="10" strokeWidth={2}/>
                </svg>
                Book Appointment
              </a>
              <a
                href="https://wa.me/919822930612"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-white hover:bg-slate-50 text-slate-700 font-semibold px-6 py-3 rounded-full border border-slate-200 shadow-sm hover:shadow-md transition-all duration-200 hover:scale-[1.02]"
              >
                <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 2.093.54 4.059 1.485 5.774L.054 23.268a.5.5 0 00.611.637l5.694-1.493A11.953 11.953 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.907 0-3.695-.481-5.258-1.327l-.369-.209-3.821 1.003 1.015-3.714-.228-.377A9.96 9.96 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
                </svg>
                WhatsApp Us
              </a>
            </div>
          </div>

          {/* Right – Tooth Image */}
          <div className="relative flex justify-center items-center fade-in-right">
            {/* Glow ring */}
            <div className="absolute w-72 h-72 rounded-full blur-3xl opacity-60" style={{background: 'radial-gradient(circle, #38BDF8 0%, transparent 65%)'}} />
            {/* Orbit ring */}
            <div className="absolute w-80 h-80 rounded-full border-2 border-[#38BDF8]/30 animate-spin" style={{animationDuration: '18s'}} />
            <div className="absolute w-64 h-64 rounded-full border border-[#2563EB]/20 animate-spin" style={{animationDuration: '28s', animationDirection: 'reverse'}} />

            {/* 3D Tooth */}
            <div className="relative animate-float z-10">
              <img
                src="https://drbhagatdentalclinic.lovable.app/assets/tooth-3d-BS-1R0Zz.png"
                alt="3D Dental Tooth"
                className="w-72 h-72 md:w-80 md:h-80 object-contain drop-shadow-[0_30px_60px_rgba(37,99,235,0.45)]"
              />
            </div>

            {/* Floating badge: 10+ Years */}
            <div className="absolute bottom-4 -left-4 md:bottom-8 md:-left-8 bg-white rounded-2xl shadow-xl px-5 py-3 flex items-center gap-3 border border-slate-100 animate-float-slow z-20">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#38BDF8] to-[#2563EB] flex items-center justify-center shadow">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"/>
                </svg>
              </div>
              <div>
                <p className="font-bold text-slate-900 text-sm">10+ Years</p>
                <p className="text-xs text-slate-500">of trusted care</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
