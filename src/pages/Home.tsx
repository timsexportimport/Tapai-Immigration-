import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle, Star, Users, Globe2, ShieldCheck, Sparkles } from "lucide-react";

export function Home() {
  return (
    <div className="relative overflow-hidden">
      {/* Vibrant Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20">
        {/* Background Decorative Elements */}
        <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-[800px] h-[800px] bg-brand-vibrant-blue/10 rounded-full blur-3xl -z-10" />
        <div className="absolute bottom-0 left-0 translate-y-1/4 -translate-x-1/4 w-[600px] h-[600px] bg-brand-violet/10 rounded-full blur-3xl -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center space-x-2 bg-brand-vibrant-blue/10 text-brand-vibrant-blue px-4 py-2 rounded-full text-sm font-bold mb-6">
              <Sparkles size={16} />
              <span>World's Most Trusted Consultants</span>
            </div>
            <h1 className="text-6xl md:text-7xl font-extrabold text-brand-blue leading-[1.1] mb-8">
              Your Global <span className="text-gradient">Future</span> Starts Today.
            </h1>
            <p className="text-xl text-gray-600 mb-10 leading-relaxed max-w-xl">
              Navigate the complexities of global immigration with Tapai. Expert guidance for PR, Work, and Study visas tailored to your dreams.
            </p>
            <div className="flex flex-col sm:flex-row gap-5">
              <Link
                to="/eligibility"
                className="bg-brand-vibrant-blue text-white px-10 py-5 rounded-2xl text-lg font-bold hover:bg-brand-vibrant-blue/90 transition-all shadow-xl shadow-brand-vibrant-blue/20 flex items-center justify-center group"
              >
                Check Eligibility
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/contact"
                className="bg-white text-brand-blue border-2 border-gray-100 px-10 py-5 rounded-2xl text-lg font-bold hover:border-brand-vibrant-blue/30 transition-all text-center shadow-sm"
              >
                Book Consultation
              </Link>
            </div>
            
            <div className="mt-12 flex items-center space-x-10">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <img
                    key={i}
                    className="w-12 h-12 rounded-full border-4 border-white shadow-sm"
                    src={`https://i.pravatar.cc/150?u=immig${i}`}
                    alt="Success Story"
                  />
                ))}
              </div>
              <div>
                <div className="flex text-brand-gold mb-1">
                  {[1, 2, 3, 4, 5].map((s) => <Star key={s} size={16} fill="currentColor" />)}
                </div>
                <p className="text-sm font-bold text-brand-blue">50,000+ Success Stories</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative"
          >
            <div className="relative z-10 rounded-[2.5rem] overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=1200"
                alt="Global Team"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Floating Cards */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -top-10 -right-10 glass p-6 rounded-3xl shadow-xl z-20 hidden md:block"
            >
              <div className="flex items-center space-x-4">
                <div className="bg-brand-emerald/20 p-3 rounded-2xl">
                  <ShieldCheck className="text-brand-emerald" />
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">Visa Success</p>
                  <p className="text-xl font-extrabold text-brand-blue">98.4%</p>
                </div>
              </div>
            </motion.div>
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 5, repeat: Infinity }}
              className="absolute -bottom-10 -left-10 glass p-6 rounded-3xl shadow-xl z-20 hidden md:block"
            >
              <div className="flex items-center space-x-4">
                <div className="bg-brand-vibrant-blue/20 p-3 rounded-2xl">
                  <Users className="text-brand-vibrant-blue" />
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">Global Offices</p>
                  <p className="text-xl font-extrabold text-brand-blue">45+</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Bento Grid Services */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-4xl md:text-5xl font-extrabold text-brand-blue mb-6">
                Comprehensive <span className="text-gradient">Visa Solutions</span>
              </h2>
              <p className="text-lg text-gray-600">
                We provide end-to-end support for all your immigration needs, ensuring a smooth transition to your new home.
              </p>
            </div>
            <Link to="/services" className="text-brand-vibrant-blue font-bold flex items-center hover:underline group">
              View All Services <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <motion.div
              whileHover={{ y: -5 }}
              className="md:col-span-2 bg-brand-blue rounded-[2rem] p-10 text-white relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-brand-vibrant-blue/20 rounded-full blur-3xl -mr-32 -mt-32 transition-all group-hover:bg-brand-vibrant-blue/40" />
              <div className="relative z-10">
                <div className="bg-white/10 w-16 h-16 rounded-2xl flex items-center justify-center mb-8">
                  <Globe2 className="text-brand-gold" size={32} />
                </div>
                <h3 className="text-3xl font-bold mb-4">Permanent Residency</h3>
                <p className="text-gray-300 text-lg mb-8 max-w-md">
                  Settle permanently in Canada, Australia, or New Zealand. We handle the entire points-based assessment and documentation.
                </p>
                <Link to="/eligibility" className="inline-flex items-center bg-brand-gold text-brand-blue px-6 py-3 rounded-xl font-bold hover:scale-105 transition-transform">
                  Start Assessment
                </Link>
              </div>
            </motion.div>

            <motion.div
              whileHover={{ y: -5 }}
              className="bg-brand-emerald/10 rounded-[2rem] p-10 border border-brand-emerald/10 group"
            >
              <div className="bg-brand-emerald/20 w-16 h-16 rounded-2xl flex items-center justify-center mb-8">
                <Users className="text-brand-emerald" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-brand-blue mb-4">Family Sponsorship</h3>
              <p className="text-gray-600 mb-8">
                Reunite with your loved ones. We specialize in spousal and parental sponsorship programs.
              </p>
              <Link to="/contact" className="text-brand-emerald font-bold flex items-center group-hover:translate-x-1 transition-transform">
                Explore <ArrowRight size={18} className="ml-2" />
              </Link>
            </motion.div>

            <motion.div
              whileHover={{ y: -5 }}
              className="bg-brand-violet/10 rounded-[2rem] p-10 border border-brand-violet/10 group"
            >
              <div className="bg-brand-violet/20 w-16 h-16 rounded-2xl flex items-center justify-center mb-8">
                <Users className="text-brand-violet" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-brand-blue mb-4">Study Visas</h3>
              <p className="text-gray-600 mb-8">
                Get admission to top universities globally with full visa and scholarship support.
              </p>
              <Link to="/services" className="text-brand-violet font-bold flex items-center group-hover:translate-x-1 transition-transform">
                Explore <ArrowRight size={18} className="ml-2" />
              </Link>
            </motion.div>

            <motion.div
              whileHover={{ y: -5 }}
              className="md:col-span-2 bg-gray-50 rounded-[2rem] p-10 border border-gray-100 flex flex-col md:flex-row items-center gap-10 group"
            >
              <div className="flex-1">
                <h3 className="text-3xl font-bold text-brand-blue mb-4">Work Permits</h3>
                <p className="text-gray-600 text-lg mb-8">
                  Find career opportunities in tech, healthcare, and engineering across Europe and North America.
                </p>
                <Link to="/contact" className="inline-flex items-center text-brand-vibrant-blue font-bold hover:underline">
                  Job Search Assistance <ArrowRight size={18} className="ml-2" />
                </Link>
              </div>
              <div className="w-full md:w-1/3 aspect-square rounded-3xl overflow-hidden shadow-lg">
                <img
                  src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=400"
                  alt="Work"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-24 bg-brand-blue text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-extrabold mb-8">Why Tapai?</h2>
              <div className="space-y-8">
                {[
                  { title: "Licensed Experts", desc: "Registered with ICCRC (Canada) and MARA (Australia)." },
                  { title: "Ethical Practice", desc: "Transparent process with no hidden costs or false promises." },
                  { title: "Global Presence", desc: "45+ offices worldwide to serve you locally." },
                  { title: "End-to-End Support", desc: "From assessment to post-landing settlement services." },
                ].map((item, i) => (
                  <div key={i} className="flex items-start space-x-5">
                    <div className="bg-brand-gold/20 p-2 rounded-lg">
                      <CheckCircle className="text-brand-gold" size={24} />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold mb-1">{item.title}</h4>
                      <p className="text-gray-400">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-[3rem] overflow-hidden border-8 border-white/10">
                <img
                  src="https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&q=80&w=1000"
                  alt="Success"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-10 -right-10 glass p-10 rounded-[2rem] text-brand-blue shadow-2xl">
                <p className="text-5xl font-black mb-2">25+</p>
                <p className="text-sm font-bold uppercase tracking-widest text-gray-500">Years of Excellence</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
