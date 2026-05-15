const reviews = [
  {
    initial: 'M',
    name: 'Manish Chandel',
    meta: '1 review · 4 months ago',
    rating: 5,
    text: '"Best dental clinic in area"',
    reply: null,
  },
  {
    initial: 'R',
    name: 'Ritik Sengar',
    meta: '1 review · 6 months ago',
    rating: 5,
    text: '"Best dental clinic butibori"',
    reply: 'Thank you',
  },
  {
    initial: 'R',
    name: 'Raju Raut',
    meta: '2 reviews · a year ago',
    rating: 5,
    text: '"Excellent communication with patient\'s and very good results in treatment....."',
    reply: null,
  },
];

function StarRating({ count }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1,2,3,4,5].map(i => (
        <svg key={i} className="w-4 h-4" viewBox="0 0 20 20" fill={i <= count ? '#FACC15' : '#D1D5DB'}>
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
        </svg>
      ))}
    </div>
  );
}

export default function Reviews() {
  return (
    <section id="reviews" className="py-20" style={{ background: 'linear-gradient(180deg, #F0F9FF 0%, #ffffff 100%)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-12 reveal">
          <div>
            <p className="text-xs font-bold tracking-widest text-[#2563EB] uppercase mb-3">Patient Reviews</p>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Loved by our patients</h2>
          </div>
          <div className="bg-white rounded-2xl shadow-md border border-slate-100 px-6 py-4 flex items-center gap-4 flex-shrink-0">
            <span className="text-4xl font-bold text-[#2563EB]">4.6</span>
            <div>
              <StarRating count={5} />
              <p className="text-sm text-slate-500 mt-1">22 Google reviews</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {reviews.map((r, i) => (
            <div
              key={r.name}
              className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 reveal"
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#38BDF8] to-[#2563EB] flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                  {r.initial}
                </div>
                <div>
                  <p className="font-semibold text-slate-900 text-sm">{r.name}</p>
                  <p className="text-xs text-slate-500">{r.meta}</p>
                </div>
              </div>
              <StarRating count={r.rating} />
              <p className="text-sm text-slate-700 mt-3 leading-relaxed">{r.text}</p>
              {r.reply && (
                <div className="mt-4 bg-[#F0F9FF] rounded-xl p-3 border border-[#38BDF8]/20">
                  <p className="text-xs font-semibold text-[#2563EB] mb-1">Response from the owner</p>
                  <p className="text-xs text-slate-600">{r.reply}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
