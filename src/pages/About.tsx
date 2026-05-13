import { motion } from "framer-motion";
import { Footer } from "@/components/Footer";
import { ArrowLeft, Cpu, Globe, Zap, Users, Code } from "lucide-react";
import { useNavigate } from "react-router";

export default function About() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-accent/30">
      <nav className="fixed top-0 w-full z-50 border-b border-white/5 bg-background/80 backdrop-blur-md px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <button onClick={() => navigate("/")} className="flex items-center gap-2 hover:opacity-70 transition-opacity">
            <ArrowLeft className="h-4 w-4" />
            <span className="mono text-[10px] font-bold tracking-widest uppercase">Back to Studio</span>
          </button>
          <span className="mono text-[10px] font-bold tracking-widest uppercase opacity-40">Protocol_Overview // v1.0</span>
        </div>
      </nav>

      <main className="pt-32 pb-20 px-6">
        <div className="max-w-4xl mx-auto space-y-24">
          {/* HERO */}
          <section className="space-y-8 text-center md:text-left">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mono text-[10px] text-accent font-bold tracking-[0.4em] uppercase"
            >
              // MISSION_BRIEF
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-6xl md:text-8xl lg:text-[120px] font-serif italic tracking-tighter leading-[0.85]"
            >
              Narrative <br /> <span className="not-italic text-accent">Synthesis.</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl md:text-2xl text-muted-foreground leading-relaxed max-w-2xl mx-auto md:mx-0"
            >
              PostCraft is a high-fidelity writing protocol designed for creators who demand precision, authority, and reach across the social ecosystem.
            </motion.p>
          </section>

          {/* VALUES */}
          <section className="grid md:grid-cols-3 gap-12">
            {[
              { icon: Cpu, title: "Neural Core", desc: "Built on the Puter.js AI framework for high-latency, ultra-intelligent narrative construction." },
              { icon: Globe, title: "Global Graph", desc: "Optimized for the specific heuristics of LinkedIn, X, Threads, and beyond." },
              { icon: Code, title: "PhantomCodes", desc: "Engineered with passion by PhantomCodes, pushing the boundaries of digital artifacts." },
            ].map((v, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.1 }}
                className="space-y-6 p-8 border border-white/5 bg-card/50 hover:bg-card transition-colors group"
              >
                <v.icon className="h-8 w-8 text-accent group-hover:scale-110 transition-transform" />
                <h3 className="text-2xl font-serif italic">{v.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </section>

          {/* STORY */}
          <section className="grid lg:grid-cols-2 gap-16 items-center border-y border-white/5 py-24">
            <div className="space-y-8">
              <h2 className="text-4xl md:text-5xl font-serif italic tracking-tight">The Artisan <br /> <span className="not-italic text-accent">Engineer.</span></h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                PostCraft wasn't just built; it was architected. We believe that social media shouldn't be a chore—it should be a canvas. By combining advanced AI with artisanal design, we've created a workbench where your ideas can truly scale.
              </p>
              <div className="flex items-center gap-6">
                <div className="h-12 w-12 bg-white rounded-full flex items-center justify-center">
                  <img src="/assets/postw.png" alt="Logo" className="h-6 w-6 invert" />
                </div>
                <div>
                   <p className="mono text-[10px] font-bold tracking-widest uppercase">Lead Architect</p>
                   <p className="text-lg font-serif italic">Siddhu Singh (PhantomCodes)</p>
                </div>
              </div>
            </div>
            <div className="relative h-[400px] bg-white/5 border border-white/5 overflow-hidden">
               <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-transparent animate-pulse" />
               <div className="absolute inset-0 flex items-center justify-center">
                  <Zap className="h-32 w-32 text-accent opacity-20" />
               </div>
            </div>
          </section>

          {/* CTA */}
          <section className="text-center space-y-10 py-12">
            <h2 className="text-4xl font-serif italic">Ready to construct your next narrative?</h2>
            <button 
              onClick={() => navigate("/generate")}
              className="px-12 py-5 bg-foreground text-background mono text-[10px] font-bold tracking-[0.3em] uppercase hover:bg-accent hover:text-accent-foreground transition-all"
            >
              Launch Studio Core
            </button>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
