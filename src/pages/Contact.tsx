import { motion } from "motion/react";
import { Phone, Mail, MapPin, Send, Sparkles, MessageCircle } from "lucide-react";
import { useState } from "react";
import { cn } from "../lib/utils";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "General Inquiry",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch("/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });
    setSubmitted(true);
  };

  return (
    <div className="pt-24">
      {/* Vibrant Header */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 bg-brand-blue -z-10" />
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-brand-emerald/20 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center space-x-2 bg-white/10 text-brand-gold px-4 py-2 rounded-full text-sm font-bold mb-8 backdrop-blur-md"
          >
            <MessageCircle size={16} />
            <span>We're Here to Help</span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-extrabold text-white mb-8 tracking-tight"
          >
            Get in <span className="text-brand-gold">Touch</span>
          </motion.h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Have questions about your immigration journey? Our experts are ready to provide the answers and support you need.
          </p>
        </div>
      </section>

      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-extrabold text-brand-blue mb-10">Contact Information</h2>
              <div className="space-y-10">
                {[
                  { icon: <Phone className="text-brand-vibrant-blue" />, title: "Call Us", detail: "+1 (555) 123-4567", sub: "Mon-Fri, 9am-6pm" },
                  { icon: <Mail className="text-brand-violet" />, title: "Email Us", detail: "info@tapaiimmigration.com", sub: "We'll respond within 24h" },
                  { icon: <MapPin className="text-brand-emerald" />, title: "Visit Us", detail: "123 Business Ave, Suite 100", sub: "Toronto, ON M5V 2L7, Canada" },
                ].map((item, i) => (
                  <div key={i} className="flex items-start space-x-6 group">
                    <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center group-hover:bg-brand-blue group-hover:text-white transition-all shadow-sm">
                      {item.icon}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-gray-400 uppercase tracking-widest mb-1">{item.title}</h3>
                      <p className="text-2xl font-black text-brand-blue mb-1">{item.detail}</p>
                      <p className="text-gray-500 font-medium">{item.sub}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-20 p-10 bg-brand-blue rounded-[3rem] text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2" />
                <h3 className="text-2xl font-extrabold mb-4">Global Network</h3>
                <p className="text-gray-300 mb-8 leading-relaxed">
                  With offices in 5 countries and partners worldwide, we provide truly global support for your immigration needs.
                </p>
                <div className="flex -space-x-4">
                  {[1, 2, 3, 4].map((i) => (
                    <img
                      key={i}
                      src={`https://picsum.photos/seed/user${i}/100/100`}
                      className="w-12 h-12 rounded-full border-4 border-brand-blue"
                      alt="Team"
                      referrerPolicy="no-referrer"
                    />
                  ))}
                  <div className="w-12 h-12 rounded-full bg-brand-gold text-brand-blue flex items-center justify-center font-black text-xs border-4 border-brand-blue">
                    +20
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-gray-50 p-10 md:p-16 rounded-[4rem] border border-gray-100 shadow-sm"
            >
              {submitted ? (
                <div className="text-center py-20">
                  <div className="w-24 h-24 bg-brand-emerald/10 text-brand-emerald rounded-full flex items-center justify-center mx-auto mb-8">
                    <Sparkles size={48} />
                  </div>
                  <h2 className="text-4xl font-black text-brand-blue mb-6">Message Sent!</h2>
                  <p className="text-xl text-gray-600 mb-10">
                    Thank you for reaching out. One of our experts will contact you shortly.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="bg-brand-blue text-white px-10 py-4 rounded-2xl font-bold text-lg hover:bg-brand-blue/90 transition-all"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <>
                  <h2 className="text-4xl font-extrabold text-brand-blue mb-10">Send a Message</h2>
                  <form onSubmit={handleSubmit} className="space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-3">
                        <label className="text-sm font-black text-gray-400 uppercase tracking-widest ml-1">Full Name</label>
                        <input
                          type="text"
                          required
                          className="w-full bg-white border-none rounded-2xl px-6 py-4 text-lg font-medium focus:ring-4 focus:ring-brand-vibrant-blue/20 transition-all shadow-sm"
                          placeholder="John Doe"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        />
                      </div>
                      <div className="space-y-3">
                        <label className="text-sm font-black text-gray-400 uppercase tracking-widest ml-1">Email Address</label>
                        <input
                          type="email"
                          required
                          className="w-full bg-white border-none rounded-2xl px-6 py-4 text-lg font-medium focus:ring-4 focus:ring-brand-vibrant-blue/20 transition-all shadow-sm"
                          placeholder="john@example.com"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        />
                      </div>
                    </div>
                    <div className="space-y-3">
                      <label className="text-sm font-black text-gray-400 uppercase tracking-widest ml-1">Subject</label>
                      <select
                        className="w-full bg-white border-none rounded-2xl px-6 py-4 text-lg font-medium focus:ring-4 focus:ring-brand-vibrant-blue/20 transition-all shadow-sm appearance-none"
                        value={formData.service}
                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      >
                        <option>General Inquiry</option>
                        <option>PR Visa</option>
                        <option>Study Visa</option>
                        <option>Work Visa</option>
                        <option>Business Visa</option>
                      </select>
                    </div>
                    <div className="space-y-3">
                      <label className="text-sm font-black text-gray-400 uppercase tracking-widest ml-1">Message</label>
                      <textarea
                        required
                        rows={6}
                        className="w-full bg-white border-none rounded-2xl px-6 py-4 text-lg font-medium focus:ring-4 focus:ring-brand-vibrant-blue/20 transition-all shadow-sm resize-none"
                        placeholder="How can we help you?"
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      ></textarea>
                    </div>
                    <button
                      type="submit"
                      className="w-full bg-brand-blue text-white py-5 rounded-2xl font-black text-xl hover:bg-brand-blue/90 transition-all flex items-center justify-center group shadow-xl shadow-brand-blue/10"
                    >
                      Send Message
                      <Send size={20} className="ml-3 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </button>
                  </form>
                </>
              )}
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
