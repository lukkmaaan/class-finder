import React from "react";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

const ContactUs = () => {
  const contacts = [
    { icon: <FaEnvelope />, label: "Email", value: "classfinder@gmail.com", href: "mailto:classfinder@gmail.com" },
    { icon: <FaPhoneAlt />, label: "Phone", value: "+91 98956 95664", href: "tel:+919895695664" },
    { icon: <FaMapMarkerAlt />, label: "Address", value: "Kondotty, Kerala, India", href: null },
  ];

  return (
    <section className="bg-slate-50 pt-24 pb-16 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
            Get In Touch
          </h1>
          <p className="mt-2 text-slate-600 text-sm sm:text-base max-w-xl mx-auto">
            Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-start">
          <div className="bg-white rounded-2xl border border-slate-100 shadow-lg shadow-slate-200/50 p-6 sm:p-8">
            <h2 className="text-xl font-bold text-slate-900 mb-2">Let's Connect</h2>
            <p className="text-slate-600 text-sm mb-8">
              Need assistance? We're here to help with any questions about our services.
            </p>
            <div className="space-y-6">
              {contacts.map((item) => (
                <div key={item.label} className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#163201]/10 flex items-center justify-center text-[#163201] flex-shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900 text-sm">{item.label}</h4>
                    {item.href ? (
                      <a href={item.href} className="text-slate-600 text-sm hover:text-[#163201] transition-colors">
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-slate-600 text-sm">{item.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-100 shadow-lg shadow-slate-200/50 p-6 sm:p-8">
            <h2 className="text-xl font-bold text-slate-900 mb-1">Send Message</h2>
            <p className="text-slate-600 text-sm mb-6">Fill out the form and we'll get back to you soon.</p>
            <form className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">First Name</label>
                  <input className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-sm focus:ring-2 focus:ring-[#163201]/20 focus:border-[#163201] outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Last Name</label>
                  <input className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-sm focus:ring-2 focus:ring-[#163201]/20 focus:border-[#163201] outline-none" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Email</label>
                <input type="email" className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-sm focus:ring-2 focus:ring-[#163201]/20 focus:border-[#163201] outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Subject</label>
                <input className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-sm focus:ring-2 focus:ring-[#163201]/20 focus:border-[#163201] outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Message</label>
                <textarea rows={4} className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-sm resize-none focus:ring-2 focus:ring-[#163201]/20 focus:border-[#163201] outline-none" />
              </div>
              <button type="button" className="w-full py-3.5 rounded-xl bg-[#163201] hover:bg-[#1a4d14] text-white font-semibold text-sm transition-colors shadow-lg shadow-[#163201]/20">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactUs;
