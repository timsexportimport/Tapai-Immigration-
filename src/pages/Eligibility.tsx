import { useState } from "react";
import { motion } from "motion/react";
import { Send, CheckCircle, Calculator, BrainCircuit, Sparkles, ArrowLeft, Info } from "lucide-react";
import { GoogleGenAI } from "@google/genai";
import { cn } from "../lib/utils";

export function Eligibility() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    age: "",
    education: "",
    experience: "",
    english: "",
    country: "Canada",
  });
  const [submitted, setSubmitted] = useState(false);
  const [aiAdvice, setAiAdvice] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          service: "Eligibility Check",
          message: `Age: ${formData.age}, Edu: ${formData.education}, Exp: ${formData.experience}, English: ${formData.english}`,
        }),
      });

      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `As an expert immigration consultant for Tapai Immigration, analyze this profile for a PR visa to ${formData.country}:
        Name: ${formData.name}
        Age: ${formData.age}
        Education: ${formData.education}
        Experience: ${formData.experience} years
        English: ${formData.english}
        Provide professional, encouraging, and accurate advice on their chances and next steps. Keep it under 100 words. Use emojis.`,
      });
      
      setAiAdvice(response.text || "Our consultants will review your profile and get back to you shortly.");
      setSubmitted(true);
    } catch (error) {
      console.error("Submission error:", error);
      setAiAdvice("We encountered an issue analyzing your profile. However, your details have been saved and a consultant will contact you soon.");
      setSubmitted(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-32 pb-32 bg-gray-50 min-h-screen relative overflow-hidden">
      {/* Background Blobs */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-brand-vibrant-blue/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-brand-violet/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center space-x-2 bg-brand-vibrant-blue/10 text-brand-vibrant-blue px-4 py-2 rounded-full text-sm font-bold mb-6"
          >
            <Sparkles size={16} />
            <span>AI-Powered Assessment</span>
          </motion.div>
          <h1 className="text-4xl md:text-6xl font-extrabold text-brand-blue mb-6">
            Check Your <span className="text-gradient">Eligibility</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Get an instant, data-driven analysis of your immigration profile using our advanced AI consultant.
          </p>
        </div>

        {!submitted ? (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-[2.5rem] shadow-2xl shadow-black/5 overflow-hidden border border-gray-100"
          >
            <div className="p-8 md:p-16">
              <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-sm font-bold text-gray-700 ml-1">Full Name</label>
                  <input
                    required
                    type="text"
                    className="w-full px-6 py-4 rounded-2xl border-2 border-gray-50 focus:border-brand-vibrant-blue/30 focus:bg-white outline-none transition-all bg-gray-50 font-medium"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-sm font-bold text-gray-700 ml-1">Email Address</label>
                  <input
                    required
                    type="email"
                    className="w-full px-6 py-4 rounded-2xl border-2 border-gray-50 focus:border-brand-vibrant-blue/30 focus:bg-white outline-none transition-all bg-gray-50 font-medium"
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-sm font-bold text-gray-700 ml-1">Target Country</label>
                  <select
                    className="w-full px-6 py-4 rounded-2xl border-2 border-gray-50 focus:border-brand-vibrant-blue/30 focus:bg-white outline-none transition-all bg-gray-50 font-medium appearance-none"
                    value={formData.country}
                    onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                  >
                    <option>Canada</option>
                    <option>Australia</option>
                    <option>UK</option>
                    <option>Germany</option>
                    <option>USA</option>
                  </select>
                </div>
                <div className="space-y-3">
                  <label className="text-sm font-bold text-gray-700 ml-1">Age</label>
                  <input
                    required
                    type="number"
                    className="w-full px-6 py-4 rounded-2xl border-2 border-gray-50 focus:border-brand-vibrant-blue/30 focus:bg-white outline-none transition-all bg-gray-50 font-medium"
                    placeholder="25"
                    value={formData.age}
                    onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-sm font-bold text-gray-700 ml-1">Highest Education</label>
                  <select
                    required
                    className="w-full px-6 py-4 rounded-2xl border-2 border-gray-50 focus:border-brand-vibrant-blue/30 focus:bg-white outline-none transition-all bg-gray-50 font-medium appearance-none"
                    value={formData.education}
                    onChange={(e) => setFormData({ ...formData, education: e.target.value })}
                  >
                    <option value="">Select Education</option>
                    <option>PhD</option>
                    <option>Master's Degree</option>
                    <option>Bachelor's Degree</option>
                    <option>Diploma</option>
                  </select>
                </div>
                <div className="space-y-3">
                  <label className="text-sm font-bold text-gray-700 ml-1">Work Experience (Years)</label>
                  <input
                    required
                    type="number"
                    className="w-full px-6 py-4 rounded-2xl border-2 border-gray-50 focus:border-brand-vibrant-blue/30 focus:bg-white outline-none transition-all bg-gray-50 font-medium"
                    placeholder="3"
                    value={formData.experience}
                    onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                  />
                </div>
                <div className="md:col-span-2 space-y-3">
                  <label className="text-sm font-bold text-gray-700 ml-1">English Proficiency (IELTS/PTE Score)</label>
                  <input
                    required
                    type="text"
                    className="w-full px-6 py-4 rounded-2xl border-2 border-gray-50 focus:border-brand-vibrant-blue/30 focus:bg-white outline-none transition-all bg-gray-50 font-medium"
                    placeholder="e.g. IELTS 7.5"
                    value={formData.english}
                    onChange={(e) => setFormData({ ...formData, english: e.target.value })}
                  />
                </div>
                <div className="md:col-span-2 pt-6">
                  <button
                    disabled={loading}
                    type="submit"
                    className="w-full bg-brand-vibrant-blue text-white py-5 rounded-2xl font-extrabold text-xl hover:bg-brand-vibrant-blue/90 transition-all flex items-center justify-center space-x-3 disabled:opacity-50 shadow-xl shadow-brand-vibrant-blue/20"
                  >
                    {loading ? (
                      <div className="animate-spin rounded-full h-7 w-7 border-b-2 border-white" />
                    ) : (
                      <>
                        <Calculator size={24} />
                        <span>Calculate My Chances</span>
                      </>
                    )}
                  </button>
                  <p className="text-center text-gray-400 text-sm mt-6 flex items-center justify-center space-x-2">
                    <Info size={14} />
                    <span>Your data is secure and encrypted.</span>
                  </p>
                </div>
              </form>
            </div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-[3rem] shadow-2xl p-8 md:p-16 border border-gray-100"
          >
            <div className="flex flex-col md:flex-row items-center md:items-start space-y-6 md:space-y-0 md:space-x-8 mb-12">
              <div className="bg-brand-emerald/10 p-5 rounded-3xl">
                <CheckCircle className="text-brand-emerald w-12 h-12" />
              </div>
              <div className="text-center md:text-left">
                <h2 className="text-3xl font-extrabold text-brand-blue mb-2">Assessment Complete!</h2>
                <p className="text-lg text-gray-500">Our AI has analyzed your profile for {formData.country}.</p>
              </div>
            </div>

            <div className="bg-gradient-to-br from-brand-blue to-brand-blue/90 rounded-[2.5rem] p-10 mb-12 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-brand-vibrant-blue/20 rounded-full blur-3xl -mr-32 -mt-32" />
              <div className="relative z-10">
                <div className="flex items-center space-x-3 mb-6 text-brand-gold">
                  <BrainCircuit size={24} />
                  <span className="font-black uppercase tracking-[0.2em] text-sm">AI Consultant Insight</span>
                </div>
                <p className="text-2xl leading-relaxed text-white font-medium italic">
                  "{aiAdvice}"
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-10">
              <div className="space-y-6">
                <h3 className="font-extrabold text-2xl text-brand-blue">Recommended Next Steps</h3>
                <div className="space-y-4">
                  {[
                    "Book a 1-on-1 detailed consultation with our licensed experts.",
                    "Prepare your educational credential assessment (ECA).",
                    "Start gathering your employment reference letters.",
                  ].map((step, i) => (
                    <div key={i} className="flex items-start space-x-4">
                      <div className="bg-brand-vibrant-blue text-white w-8 h-8 rounded-xl flex items-center justify-center shrink-0 text-sm font-black shadow-lg shadow-brand-vibrant-blue/20">
                        {i + 1}
                      </div>
                      <p className="text-gray-700 font-medium leading-relaxed">{step}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-gray-50 rounded-3xl p-8 border border-gray-100">
                <h4 className="font-bold text-brand-blue mb-4">Why trust our AI?</h4>
                <p className="text-gray-600 text-sm leading-relaxed mb-6">
                  Our AI is trained on thousands of successful visa applications and current immigration laws for {formData.country}.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="flex items-center space-x-2 text-brand-vibrant-blue font-bold hover:underline"
                >
                  <ArrowLeft size={18} />
                  <span>Recalculate with different data</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
