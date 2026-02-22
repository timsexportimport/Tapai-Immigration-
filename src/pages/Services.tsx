import { motion } from "motion/react";
import { ArrowRight, Shield, Zap, HeartHandshake, Award, Sparkles, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "../lib/utils";

const services = [
  {
    title: "Permanent Residency (PR)",
    desc: "Settle permanently in Canada, Australia, or New Zealand with our expert PR guidance.",
    icon: <Shield className="w-12 h-12 text-brand-vibrant-blue" />,
    features: ["Points Calculation", "Documentation Support", "ECA Assistance", "Visa Filing"],
    color: "bg-brand-vibrant-blue/5",
    borderColor: "border-brand-vibrant-blue/10",
  },
  {
    title: "Student Visas",
    desc: "Study in top global universities. We handle everything from university selection to visa approval.",
    icon: <Award className="w-12 h-12 text-brand-violet" />,
    features: ["University Selection", "SOP Writing", "Scholarship Guidance", "Visa Interview Prep"],
    color: "bg-brand-violet/5",
    borderColor: "border-brand-violet/10",
  },
  {
    title: "Work Permits",
    desc: "Global job search and work visa assistance for skilled professionals and healthcare workers.",
    icon: <Zap className="w-12 h-12 text-brand-emerald" />,
    features: ["Job Search Support", "LMAI/Sponsorship", "Work Permit Filing", "Dependent Visas"],
    color: "bg-brand-emerald/5",
    borderColor: "border-brand-emerald/10",
  },
  {
    title: "Business & Investor",
    desc: "Expand your business globally. We assist with entrepreneur and investor visa programs.",
    icon: <HeartHandshake className="w-12 h-12 text-brand-gold" />,
    features: ["Business Plan Writing", "Investment Guidance", "Corporate Setup", "PR Pathway"],
    color: "bg-brand-gold/5",
    borderColor: "border-brand-gold/10",
  },
];

export function Services() {
  return (
    <div className="pt-24">
      {/* Vibrant Header */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 bg-brand-blue -z-10" />
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-vibrant-blue/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center space-x-2 bg-white/10 text-brand-gold px-4 py-2 rounded-full text-sm font-bold mb-8 backdrop-blur-md"
          >
            <Sparkles size={16} />
            <span>Expert Solutions for Every Goal</span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-extrabold text-white mb-8 tracking-tight"
          >
            Our Premium <span className="text-brand-gold">Services</span>
          </motion.h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            From initial assessment to post-landing support, we provide comprehensive, data-driven solutions for all your immigration needs.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {services.map((service, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={cn(
                  "rounded-[3rem] p-10 md:p-16 border transition-all hover:shadow-2xl hover:shadow-black/5 group",
                  service.color,
                  service.borderColor
                )}
              >
                <div className="mb-10 bg-white w-20 h-20 rounded-3xl flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                  {service.icon}
                </div>
                <h2 className="text-4xl font-extrabold text-brand-blue mb-6">{service.title}</h2>
                <p className="text-gray-600 text-xl mb-10 leading-relaxed">
                  {service.desc}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
                  {service.features.map((feature, j) => (
                    <div key={j} className="flex items-center space-x-3">
                      <CheckCircle2 className="text-brand-emerald" size={20} />
                      <span className="text-lg font-bold text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
                <Link
                  to="/contact"
                  className="inline-flex items-center bg-brand-blue text-white px-10 py-4 rounded-2xl font-bold text-lg hover:bg-brand-blue/90 transition-all group"
                >
                  Enquire Now
                  <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-32 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-extrabold text-brand-blue mb-6">Our Success Roadmap</h2>
            <p className="text-xl text-gray-500">A systematic approach to ensure your visa success.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            {[
              { step: "01", title: "Free Assessment", desc: "Initial evaluation of your profile.", color: "bg-brand-vibrant-blue" },
              { step: "02", title: "Documentation", desc: "Gathering and verifying papers.", color: "bg-brand-violet" },
              { step: "03", title: "Visa Filing", desc: "Professional submission.", color: "bg-brand-emerald" },
              { step: "04", title: "Interview Prep", desc: "Mock sessions for success.", color: "bg-brand-gold" },
              { step: "05", title: "Approval", desc: "Final visa grant.", color: "bg-brand-blue" },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-8 rounded-[2.5rem] text-center border border-gray-100 shadow-sm hover:shadow-xl transition-all"
              >
                <div className={cn("w-16 h-16 text-white rounded-2xl flex items-center justify-center text-2xl font-black mx-auto mb-8 shadow-lg", item.color)}>
                  {item.step}
                </div>
                <h3 className="text-xl font-extrabold text-brand-blue mb-3">{item.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed font-medium">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
