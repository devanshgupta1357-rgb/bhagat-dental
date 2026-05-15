export default function Footer() {
  return (
    <footer className="bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#38BDF8] to-[#2563EB] flex items-center justify-center text-white font-bold text-sm shadow-md">
                DB
              </div>
              <span className="font-bold text-slate-900 text-base">Dr Bhagat Dental Clinic</span>
            </div>
            <p className="text-sm text-slate-500 leading-relaxed">Advanced &amp; affordable dental care in Bori, Maharashtra.</p>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-slate-900 mb-4">Contact</h4>
            <div className="flex flex-col gap-2.5 text-sm text-slate-600">
              <p className="leading-relaxed">Laxmi Narayan Plaza (Maa Complex), Doifode Complex, New Town, Main Road, Bori, Maharashtra 441108</p>
              <a href="tel:09822930612" className="flex items-center gap-2 text-[#2563EB] hover:underline font-medium">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                098229 30612
              </a>
            </div>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-semibold text-slate-900 mb-4">Hours</h4>
            <div className="flex flex-col gap-1.5 text-sm text-slate-600">
              <p>Mon–Sat: 9:30 AM – 8:00 PM</p>
              <p>Sun: 9:30 AM – 2:00 PM</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-slate-200 py-5">
        <p className="text-center text-xs text-slate-400">
          © 2026 Dr Bhagat Dental Clinic. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
