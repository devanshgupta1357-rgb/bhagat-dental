import { useState } from 'react';

const hours = [
  { day: 'Monday', time: '9:30 AM – 8:30 PM' },
  { day: 'Tuesday', time: '9:30 AM – 8:00 PM' },
  { day: 'Wednesday', time: '9:30 AM – 8:00 PM' },
  { day: 'Thursday', time: '9:30 AM – 8:00 PM' },
  { day: 'Friday', time: '9:30 AM – 8:00 PM' },
  { day: 'Saturday', time: '9:30 AM – 8:00 PM' },
  { day: 'Sunday', time: '9:30 AM – 2:00 PM' },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', message: '' });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const msg = `Hello, I'd like to book an appointment.%0AName: ${form.name}%0APhone: ${form.phone}%0AMessage: ${form.message}`;
    window.open(`https://wa.me/919822930612?text=${msg}`, '_blank');
  };

  return (
    <section id="contact" className="py-20" style={{ background: 'linear-gradient(180deg, #F0F9FF 0%, #ffffff 100%)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left */}
          <div className="reveal-left">
            <p className="text-xs font-bold tracking-widest text-[#2563EB] uppercase mb-3">Visit Us</p>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3">Book your appointment</h2>
            <p className="text-slate-500 mb-8">Walk-ins welcome. For faster service, call or send us a message.</p>

            {/* Address */}
            <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm mb-4 flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-[#F0F9FF] flex items-center justify-center flex-shrink-0 mt-0.5">
                <svg className="w-5 h-5 text-[#2563EB]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div>
                <p className="font-semibold text-slate-900 mb-1">Address</p>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Laxmi Narayan Plaza (Maa Complex), Doifode Complex, New Town, Main Road, Bori, Maharashtra 441108
                </p>
              </div>
            </div>

            {/* Phone */}
            <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm mb-4 flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-[#F0F9FF] flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5 text-[#2563EB]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <div>
                <p className="font-semibold text-slate-900 mb-0.5">Phone</p>
                <a href="tel:09822930612" className="text-sm text-slate-600 hover:text-[#2563EB] transition-colors">098229 30612</a>
              </div>
            </div>

            {/* Working Hours */}
            <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm mb-5">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-[#F0F9FF] flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-[#2563EB]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="10" strokeWidth={2}/>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6l4 2"/>
                  </svg>
                </div>
                <p className="font-semibold text-slate-900">Working Hours</p>
              </div>
              <div className="divide-y divide-slate-100">
                {hours.map((h) => (
                  <div key={h.day} className="flex justify-between py-2.5">
                    <span className="text-sm text-slate-600">{h.day}</span>
                    <span className="text-sm font-medium text-slate-900">{h.time}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Map */}
            <div className="relative rounded-2xl overflow-hidden border border-slate-200 shadow-sm" style={{ height: '280px' }}>
              <a
                href="https://maps.app.goo.gl/A7ZCayY34TQ5XZ3w8"
                target="_blank"
                rel="noopener noreferrer"
                className="absolute top-3 left-3 z-10 flex items-center gap-1.5 bg-white rounded-xl shadow-md px-3 py-2 text-sm font-medium text-[#2563EB] hover:bg-blue-50 transition-colors border border-slate-100"
              >
                Open in Maps
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
              <iframe
                title="Clinic Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3726.685323761991!2d79.00310807555567!3d20.924976180698483!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bd4981d02100001%3A0x4f3460b86fd07c43!2sDr%20Bhagat%20Dental%20Clinic!5e0!3m2!1sen!2sin!4v1778876795929!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="grayscale-0"
              />
            </div>
          </div>

          {/* Right: Form */}
          <div className="reveal-right">
            <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-md h-fit">
              <h3 className="text-xl font-bold text-slate-900 mb-1">Send a message</h3>
              <p className="text-sm text-slate-500 mb-6">We'll respond on WhatsApp within minutes.</p>

              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Name</label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    required
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB]/30 focus:border-[#2563EB] transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="10-digit mobile number"
                    required
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB]/30 focus:border-[#2563EB] transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Message</label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="How can we help?"
                    rows={4}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB]/30 focus:border-[#2563EB] transition-all resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white font-semibold py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-[1.01] text-sm"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" strokeWidth={2}/>
                    <line x1="16" y1="2" x2="16" y2="6" strokeWidth={2} strokeLinecap="round"/>
                    <line x1="8" y1="2" x2="8" y2="6" strokeWidth={2} strokeLinecap="round"/>
                    <line x1="3" y1="10" x2="21" y2="10" strokeWidth={2}/>
                  </svg>
                  Book Appointment Now
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
