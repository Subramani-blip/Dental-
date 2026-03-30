/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import React, { useState } from "react";
import {
  ArrowRight,
  Zap,
  TrendingUp,
  Users,
  CheckCircle2,
  Star,
  ShieldCheck,
  BrainCircuit,
  Play,
} from "lucide-react";
import { GridShimmer, ParticleDrift, LightBeam, CursorProximity } from "./components/Effects";

const Navbar = () => (
  <nav className="fixed top-0 w-full z-50 border-b border-gray-100 bg-white/80 backdrop-blur-md">
    <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
          <BrainCircuit className="text-white w-5 h-5" />
        </div>
        <span className="font-bold text-xl tracking-tighter">DentAI Scale</span>
      </div>
      <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
        <a href="#features" className="hover:text-black transition-colors">Systems</a>
        <a href="#proof" className="hover:text-black transition-colors">Case Studies</a>
        <a href="#cta" className="hover:text-black transition-colors">Contact</a>
      </div>
      <button className="bg-black text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-gray-800 transition-all border-beam">
        Get Started
      </button>
    </div>
  </nav>
);

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden min-h-[90vh] flex flex-col justify-center">
      <GridShimmer />
      <ParticleDrift />
      <LightBeam />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-bold uppercase tracking-wider mb-6">
              <Zap className="w-3 h-3" /> Proven AI Systems for Dentists
            </span>
            <h1 className="text-5xl md:text-7xl font-serif mb-6 leading-[1.1] text-brand-dark">
              Dentists, are you frustrated that you are working long hours but <span className="italic text-blue-600">not getting new clients?</span>
            </h1>
            <p className="text-2xl font-medium text-gray-900 mb-10 max-w-2xl leading-relaxed">
              Dentists, we will get you <span className="text-blue-600">20 new leads in 30 days</span> or you pay nothing.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-black text-white px-8 py-4 rounded-full font-medium flex items-center justify-center gap-2 hover:scale-105 transition-transform group">
                Book a Strategy Call <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="bg-white text-black border border-gray-200 px-8 py-4 rounded-full font-medium hover:bg-gray-50 transition-colors">
                View Our Systems
              </button>
            </div>
          </motion.div>
        </div>

        {/* Logo Cloud */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="mt-24 pt-12 border-t border-gray-100"
        >
          <p className="text-center text-xs font-bold text-gray-400 uppercase tracking-widest mb-8">Trusted by leading medical institutions</p>
          <div className="flex flex-wrap justify-center gap-x-12 gap-y-8 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
            <div className="flex items-center gap-2 font-bold text-xl tracking-tighter">
              <img src="https://upload.wikimedia.org/wikipedia/commons/e/e3/Mayo_Clinic_logo.svg" alt="Mayo Clinic" className="h-8" referrerPolicy="no-referrer" />
            </div>
            <div className="flex items-center gap-2 font-bold text-xl tracking-tighter">
              <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/Cleveland_Clinic_logo.svg" alt="Cleveland Clinic" className="h-8" referrerPolicy="no-referrer" />
            </div>
            <div className="flex items-center gap-2 font-bold text-xl tracking-tighter">
              <img src="https://upload.wikimedia.org/wikipedia/commons/3/3a/Johns_Hopkins_Medicine_logo.svg" alt="Johns Hopkins Medicine" className="h-10" referrerPolicy="no-referrer" />
            </div>
            <div className="flex items-center gap-2 font-bold text-xl tracking-tighter">
              <img src="https://upload.wikimedia.org/wikipedia/commons/a/a4/Stanford_Health_Care_logo.svg" alt="Stanford Health Care" className="h-8" referrerPolicy="no-referrer" />
            </div>
            <div className="flex items-center gap-2 font-bold text-xl tracking-tighter">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-6 h-6 text-blue-600" />
                <span className="font-serif text-lg">Mass General</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Abstract Parallax Shape */}
      <motion.div 
        className="absolute right-[-5%] top-[20%] w-[500px] h-[500px] rounded-full bg-gradient-to-br from-blue-100 to-purple-50 blur-3xl opacity-60 -z-10"
        animate={{
          y: [0, -40, 0],
          scale: [1, 1.05, 1],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
    </section>
  );
};

const ValuePropDetail = () => {
  const features = [
    {
      icon: <Users className="w-6 h-6 text-blue-600" />,
      title: "Autonomous Patient Acquisition",
      description: "Our AI agents identify and qualify high-value patients 24/7, ensuring your chair time is filled with the right procedures."
    },
    {
      icon: <TrendingUp className="w-6 h-6 text-blue-600" />,
      title: "Revenue Optimization Engine",
      description: "Intelligent analytics that spot missed opportunities in your existing patient base and automate high-ticket treatment follow-ups."
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-blue-600" />,
      title: "HIPAA-Compliant Automation",
      description: "Enterprise-grade security built into every system. Scale with confidence knowing your patient data is protected by the best."
    }
  ];

  return (
    <section id="features" className="py-24 bg-gray-50/50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl mb-4">The Value Proposition</h2>
          <p className="text-gray-600 max-w-xl">We don't just provide tools; we install complete business operating systems powered by artificial intelligence.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <CursorProximity key={i}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card p-8 rounded-2xl h-full flex flex-col hover:-translate-y-2 transition-transform duration-300"
              >
                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  {f.icon}
                </div>
                <h3 className="text-2xl mb-4 font-serif">{f.title}</h3>
                <p className="text-gray-600 leading-relaxed">{f.description}</p>
              </motion.div>
            </CursorProximity>
          ))}
        </div>
      </div>
    </section>
  );
};

const Proof = () => {
  const testimonials = [
    {
      name: "Dr. Sarah Mitchell",
      role: "Founder, Bright Smile Dental",
      content: "DentAI Scale transformed our practice. We saw a 40% increase in high-value implant cases within the first 90 days of implementation.",
      avatar: "https://picsum.photos/seed/dentist1/100/100"
    },
    {
      name: "Dr. James Chen",
      role: "Clinical Director, Metro Dental",
      content: "The autonomous scheduling system is a game-changer. My front desk team is finally focused on patient care instead of fighting with the calendar.",
      avatar: "https://picsum.photos/seed/dentist2/100/100"
    },
    {
      name: "Dr. Elena Rodriguez",
      role: "Owner, Rodriguez Family Dentistry",
      content: "I was skeptical about AI, but the results speak for themselves. Our ROI was positive in month one. The systems are truly 'set and forget'.",
      avatar: "https://picsum.photos/seed/dentist3/100/100"
    }
  ];

  const videoTestimonials = [
    {
      title: "How Dr. Aris Scaled to $2M ARR",
      thumbnail: "https://picsum.photos/seed/video1/600/400",
      duration: "4:20"
    },
    {
      title: "AI Integration: A Dentist's Review",
      thumbnail: "https://picsum.photos/seed/video2/600/400",
      duration: "3:45"
    }
  ];

  return (
    <section id="proof" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-green-50 text-green-600 text-xs font-bold uppercase tracking-wider mb-4">
            <Star className="w-3 h-3 fill-current" /> Trusted by 50+ Modern Practices
          </div>
          <h2 className="text-4xl md:text-5xl mb-4">Proven Results</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">Don't take our word for it. Here's how we've helped dentists across the country reclaim their time and scale their revenue.</p>
        </div>

        {/* Video Testimonials */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {videoTestimonials.map((v, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative group cursor-pointer overflow-hidden rounded-3xl aspect-video"
            >
              <img 
                src={v.thumbnail} 
                alt={v.title} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center group-hover:bg-black/20 transition-colors">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-xl transform transition-transform group-hover:scale-110">
                  <Play className="w-6 h-6 text-blue-600 fill-current ml-1" />
                </div>
              </div>
              <div className="absolute bottom-6 left-6 right-6">
                <h4 className="text-white font-bold text-xl mb-1">{v.title}</h4>
                <p className="text-white/70 text-sm">{v.duration}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-8 border border-gray-100 rounded-2xl bg-white shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />)}
              </div>
              <p className="text-gray-700 italic mb-6 leading-relaxed">"{t.content}"</p>
              <div className="flex items-center gap-4">
                <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-sm" referrerPolicy="no-referrer" />
                <div>
                  <h4 className="font-bold text-sm">{t.name}</h4>
                  <p className="text-xs text-gray-500">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 opacity-40 grayscale hover:grayscale-0 transition-all duration-500">
          <div className="flex items-center justify-center font-bold text-2xl tracking-tighter">HEALTHCARE.AI</div>
          <div className="flex items-center justify-center font-bold text-2xl tracking-tighter">DENTAL_TECH</div>
          <div className="flex items-center justify-center font-bold text-2xl tracking-tighter">SMILE_CORP</div>
          <div className="flex items-center justify-center font-bold text-2xl tracking-tighter">CLINIC_OS</div>
        </div>
      </div>
    </section>
  );
};

const CTA = () => {
  return (
    <section id="cta" className="py-24 relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-black text-white rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden"
        >
          {/* Background Glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-blue-600/20 blur-[100px] -z-10" />
          
          <h2 className="text-3xl md:text-5xl mb-8 font-serif leading-tight">
            Dentists, are you frustrated that you are working long hours but <span className="italic text-blue-400">not getting new clients?</span>
          </h2>
          <p className="text-blue-400 text-xl font-bold mb-10 max-w-xl mx-auto">
            Dentists, we will get you 20 new leads in 30 days or you pay nothing.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="bg-white text-black px-10 py-4 rounded-full font-bold hover:scale-105 transition-transform">
              Book Strategy Call
            </button>
            <button className="bg-transparent border border-gray-700 text-white px-10 py-4 rounded-full font-bold hover:bg-white/5 transition-colors">
              View Case Studies
            </button>
          </div>
          
          <div className="mt-16 pt-16 border-t border-white/10 flex flex-wrap justify-center gap-8 text-sm text-gray-500">
            <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-blue-400" /> No Setup Fees</div>
            <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-blue-400" /> HIPAA Compliant</div>
            <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-blue-400" /> 24/7 Support</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Questionnaire = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    leadValue: "",
    subscriberCount: "",
    weeklyVolume: ""
  });
  const [result, setResult] = useState<number | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const subs = parseFloat(formData.subscriberCount) || 0;
    const val = parseFloat(formData.leadValue) || 0;
    const vol = parseFloat(formData.weeklyVolume) || 0;
    
    // Simple logic: Assuming 2% monthly conversion potential from list
    const potentialMonthlyRevenue = subs * 0.02 * val;
    const currentEfficiency = Math.min(vol / 4, 1); 
    const loss = potentialMonthlyRevenue * (1 - currentEfficiency * 0.5);
    const calculatedLoss = Math.round(loss);

    try {
      // Send to webhook
      await fetch("https://workflows-api.softr.io/v1/workflows/d809750a-0df3-4989-8e67-af9dc0bc8f0e/executions/72b6c82e-76df-4270-b93d-7f2bf604b5a3", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          calculatedMonthlyLoss: calculatedLoss,
          submittedAt: new Date().toISOString()
        }),
      });
    } catch (error) {
      console.error("Error sending to webhook:", error);
    } finally {
      setIsSubmitting(false);
      setResult(calculatedLoss);
    }
  };

  return (
    <section id="questionnaire" className="py-24 bg-white relative overflow-hidden border-t border-gray-100">
      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl mb-4">The Cost of Inaction</h2>
          <p className="text-gray-600 max-w-xl mx-auto">
            Calculate exactly how much revenue your practice is leaving on the table every month by not having automated email systems.
          </p>
        </div>

        <motion.div 
          layout
          className="glass-card p-8 md:p-12 rounded-[2rem] border border-gray-200 shadow-xl relative overflow-hidden"
        >
          {!result ? (
            <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-400 uppercase tracking-wider">Full Name</label>
                <input 
                  required
                  type="text" 
                  placeholder="Dr. Jane Doe"
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-400 uppercase tracking-wider">Email Address</label>
                <input 
                  required
                  type="email" 
                  placeholder="jane@dentalpractice.com"
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-400 uppercase tracking-wider">Avg. Value per Lead ($)</label>
                <input 
                  required
                  type="number" 
                  placeholder="e.g. 2500"
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all"
                  value={formData.leadValue}
                  onChange={(e) => setFormData({...formData, leadValue: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-400 uppercase tracking-wider">Email Subscriber Count</label>
                <input 
                  required
                  type="number" 
                  placeholder="e.g. 1500"
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all"
                  value={formData.subscriberCount}
                  onChange={(e) => setFormData({...formData, subscriberCount: e.target.value})}
                />
              </div>
              <div className="space-y-2 md:col-span-2">
                <label className="text-sm font-bold text-gray-400 uppercase tracking-wider">Weekly Email Volume</label>
                <input 
                  required
                  type="number" 
                  placeholder="How many emails do you send per week?"
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all"
                  value={formData.weeklyVolume}
                  onChange={(e) => setFormData({...formData, weeklyVolume: e.target.value})}
                />
              </div>
              <div className="md:col-span-2 pt-4">
                <button 
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-black text-white py-4 rounded-xl font-bold hover:bg-gray-800 transition-all flex items-center justify-center gap-2 group border-beam disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                    />
                  ) : (
                    <>
                      Calculate My Monthly Loss <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </button>
              </div>
            </form>
          ) : (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-10"
            >
              <div className="inline-flex items-center justify-center w-20 h-20 bg-red-50 rounded-full mb-6">
                <TrendingUp className="w-10 h-10 text-red-500 rotate-180" />
              </div>
              <h3 className="text-3xl md:text-4xl font-serif mb-4">Estimated Monthly Loss</h3>
              <div className="text-6xl md:text-8xl font-bold text-red-600 mb-6 tracking-tighter">
                ${result.toLocaleString()}
              </div>
              <p className="text-gray-600 max-w-md mx-auto mb-10">
                Dr. {formData.name.split(' ')[0]}, your practice is losing approximately <span className="font-bold text-black">${result.toLocaleString()}</span> every single month due to inefficient email systems.
              </p>
              <button 
                onClick={() => setResult(null)}
                className="text-sm text-gray-400 hover:text-black transition-colors underline underline-offset-4"
              >
                Recalculate
              </button>
              <div className="mt-10">
                <button className="bg-black text-white px-8 py-4 rounded-full font-bold hover:scale-105 transition-transform">
                  Stop the Bleeding — Book a Call
                </button>
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="py-12 border-t border-gray-100">
    <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
      <div className="flex items-center gap-2 opacity-50">
        <div className="w-6 h-6 bg-black rounded flex items-center justify-center">
          <BrainCircuit className="text-white w-4 h-4" />
        </div>
        <span className="font-bold tracking-tighter">DentAI Scale</span>
      </div>
      <p className="text-gray-400 text-sm">© 2026 DentAI Scale Systems. All rights reserved.</p>
      <div className="flex gap-6 text-sm text-gray-400">
        <a href="#" className="hover:text-black transition-colors">Privacy</a>
        <a href="#" className="hover:text-black transition-colors">Terms</a>
        <a href="#" className="hover:text-black transition-colors">Twitter</a>
      </div>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="relative">
      <Navbar />
      <main>
        <Hero />
        <ValuePropDetail />
        <Proof />
        <CTA />
        <Questionnaire />
      </main>
      <Footer />
      {/* ElevenLabs Conversational AI Widget */}
      {/* @ts-ignore */}
      <elevenlabs-convai agent-id="agent_0101kmw6hs8pewgsbst64tfthqga"></elevenlabs-convai>
    </div>
  );
}
