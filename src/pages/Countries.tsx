import { motion } from "motion/react";
import { MapPin, ArrowRight, Globe2, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "../lib/utils";

const countries = [
  {
    name: "Canada",
    image: "https://images.unsplash.com/photo-1503614472-8c93d56e92ce?auto=format&fit=crop&q=80&w=800",
    desc: "The world's most popular PR destination with over 100 immigration pathways.",
    tags: ["Express Entry", "PNP", "Study Permit"],
    color: "from-red-500/10 to-red-600/10",
  },
  {
    name: "Australia",
    image: "https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?auto=format&fit=crop&q=80&w=800",
    desc: "High quality of life and a points-based system for skilled professionals.",
    tags: ["Subclass 189", "Subclass 190", "Graduate Visa"],
    color: "from-blue-500/10 to-blue-600/10",
  },
  {
    name: "United Kingdom",
    image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&q=80&w=800",
    desc: "New points-based system offering great opportunities for skilled workers.",
    tags: ["Skilled Worker", "Student Visa", "Innovator"],
    color: "from-indigo-500/10 to-indigo-600/10",
  },
  {
    name: "Germany",
    image: "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&q=80&w=800",
    desc: "Europe's economic powerhouse with a growing need for skilled talent.",
    tags: ["Opportunity Card", "Blue Card", "Job Seeker"],
    color: "from-yellow-500/10 to-orange-600/10",
  },
  {
    name: "USA",
    image: "https://images.unsplash.com/photo-1485738422979-f5c462d49f74?auto=format&fit=crop&q=80&w=800",
    desc: "The land of opportunity with diverse visa categories for talent and investment.",
    tags: ["H-1B", "EB-5", "F-1 Student"],
    color: "from-blue-600/10 to-red-600/10",
  },
  {
    name: "New Zealand",
    image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&q=80&w=800",
    desc: "Stunning landscapes and a welcoming environment for skilled migrants.",
    tags: ["Skilled Migrant", "Work to Residence"],
    color: "from-emerald-500/10 to-emerald-600/10",
  },
];

export function Countries() {
  return (
    <div className="pt-24">
      {/* Vibrant Header */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 bg-brand-blue -z-10" />
        <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-brand-violet/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center space-x-2 bg-white/10 text-brand-emerald px-4 py-2 rounded-full text-sm font-bold mb-8 backdrop-blur-md"
          >
            <Globe2 size={16} />
            <span>Global Opportunities Await</span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-extrabold text-white mb-8 tracking-tight"
          >
            Destinations <span className="text-brand-gold">Worldwide</span>
          </motion.h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Explore your options in the world's most developed nations. We provide end-to-end support for these premium destinations.
          </p>
        </div>
      </section>

      {/* Countries Grid */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {countries.map((country, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group bg-white rounded-[3rem] overflow-hidden border border-gray-100 shadow-sm hover:shadow-2xl transition-all"
              >
                <div className="relative h-72 overflow-hidden">
                  <img
                    src={country.image}
                    alt={country.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 flex items-center space-x-2">
                    <div className="bg-brand-gold p-2 rounded-xl">
                      <MapPin size={16} className="text-brand-blue" />
                    </div>
                    <span className="text-2xl font-black text-white">{country.name}</span>
                  </div>
                </div>
                <div className={cn("p-10 bg-gradient-to-br", country.color)}>
                  <p className="text-gray-600 text-lg mb-8 leading-relaxed font-medium">
                    {country.desc}
                  </p>
                  <div className="flex flex-wrap gap-3 mb-10">
                    {country.tags.map((tag, j) => (
                      <span key={j} className="bg-white/80 backdrop-blur-sm text-brand-blue text-xs font-black px-4 py-2 rounded-xl shadow-sm border border-black/5">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <Link
                    to="/eligibility"
                    className="w-full bg-brand-blue text-white py-4 rounded-2xl font-bold text-lg hover:bg-brand-blue/90 transition-all flex items-center justify-center group shadow-xl shadow-brand-blue/10"
                  >
                    Check Eligibility
                    <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 bg-brand-blue relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-brand-vibrant-blue/10 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" />
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <div className="inline-flex items-center space-x-2 bg-white/10 text-brand-gold px-4 py-2 rounded-full text-sm font-bold mb-8">
            <Sparkles size={16} />
            <span>Expert Guidance</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-extrabold text-white mb-8 tracking-tight">Not sure which country is right for you?</h2>
          <p className="text-xl text-gray-400 mb-12 leading-relaxed">
            Our experts can help you choose the best destination based on your profile, budget, and career goals.
          </p>
          <Link
            to="/contact"
            className="bg-brand-gold text-brand-blue px-12 py-5 rounded-2xl font-black text-xl hover:scale-105 transition-transform shadow-2xl shadow-brand-gold/20 inline-block"
          >
            Get Expert Advice
          </Link>
        </div>
      </section>
    </div>
  );
}
