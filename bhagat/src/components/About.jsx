const features = [
  'Experienced dental care',
  'Pain-free treatment approach',
  'Hygiene & sterilization focus',
  'Patient-friendly service',
];

export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top stats row */}
        <div className="flex flex-wrap gap-4 items-center mb-16 reveal">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-0.5">
              {[1,2,3,4,5].map(i => (
                <svg key={i} className="w-5 h-5" viewBox="0 0 20 20" fill="#FACC15">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                </svg>
              ))}
            </div>
            <span className="font-bold text-slate-900">4.6</span>
            <span className="text-slate-500 text-sm">(22 reviews)</span>
          </div>
          <span className="w-px h-5 bg-slate-200" />
          <div className="flex items-center gap-2 text-sm text-slate-600">
            <svg className="w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="10" strokeWidth={2}/>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6l4 2"/>
            </svg>
            Open today · closes 8 PM
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-14 items-center">
          {/* Left: Image */}
          <div className="relative reveal-left">
            <div className="rounded-3xl overflow-hidden shadow-xl" style={{height: '26rem'}}>
              <img
                src="https://drbhagatdentalclinic.lovable.app/assets/dentist-DUVKfOp5.jpg"
                alt="Dr Bhagat at the clinic"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-6 right-8 bg-white rounded-2xl shadow-xl px-5 py-3.5 flex items-center gap-3 border border-slate-100">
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

          {/* Right: Content */}
          <div className="reveal-right">
            <p className="text-xs font-bold tracking-widest text-[#2563EB] uppercase mb-3">About the Clinic</p>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 leading-tight mb-5">
              Compassionate, expert dental care you can trust
            </h2>
            <p className="text-slate-600 leading-relaxed mb-8">
              Dr Bhagat Dental Clinic provides high-quality, painless and affordable dental treatments using modern technology and strict hygiene standards. We are trusted by patients across Butibori for compassionate and expert care.
            </p>

            <div className="grid grid-cols-2 gap-3">
              {features.map((feat) => (
                <div
                  key={feat}
                  className="flex items-center gap-3 bg-[#F0F9FF] rounded-xl p-4 border border-[#38BDF8]/20"
                >
                  <svg className="w-5 h-5 text-[#2563EB] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
                  </svg>
                  <span className="text-sm font-medium text-slate-700">{feat}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
