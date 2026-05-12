import { motion } from "framer-motion";
import {
  ArrowLeft,
  ChevronDown,
  ChevronRight,
  Cpu,
  Globe,
  Layers,
  Settings,
  Sparkles,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { PostGenerator } from "@/components/PostGenerator";
import { useNavigate } from "react-router";

export default function Generate() {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen bg-background font-sans selection:bg-accent/30 overflow-x-hidden">
      {/* BACKGROUND ELEMENTS */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px]" />
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-accent/5 blur-[150px] rounded-full translate-x-1/3 -translate-y-1/3" />
      </div>

      {/* APTOS-STYLE FLOATING PILL HEADER */}
      <div className="fixed top-6 left-0 right-0 z-50 flex justify-center px-6">
        <nav className="bg-[#0F0E0B] border border-white/5 h-16 md:h-18 px-3 py-2 rounded-full flex items-center justify-between gap-12 w-full max-w-[1200px] shadow-2xl backdrop-blur-md">
          <div className="flex items-center gap-12 pl-6">
            <button onClick={() => navigate("/")} className="flex items-center gap-3 group">
              <div className="h-8 w-8 bg-foreground flex items-center justify-center rounded-full group-hover:bg-accent transition-colors">
                <ArrowLeft className="h-4 w-4 invert group-hover:invert-0" />
              </div>
              <span className="text-xl font-bold tracking-tighter text-foreground uppercase">Studio</span>
            </button>
            <div className="hidden lg:flex items-center gap-6 text-[10px] font-bold tracking-[0.25em] text-muted-foreground uppercase">
              <span className="text-accent flex items-center gap-2">
                <div className="h-1 w-1 bg-accent rounded-full animate-pulse" />
                Live
              </span>
              <span className="opacity-30">/</span>
              <span>Narrative_Flow</span>
            </div>
          </div>
          <div className="pr-1">
             <Button onClick={() => navigate("/")} variant="ghost" className="rounded-full px-8 border border-white/10 text-[10px] font-bold tracking-[0.2em] uppercase hover:bg-white/5 h-12 md:h-14 mr-4">
                Exit
             </Button>
             <Button className="rounded-full px-8 bg-white text-black hover:bg-white/90 h-12 md:h-14 text-[10px] font-bold tracking-[0.2em] uppercase transition-all shadow-lg">
                Get Support
             </Button>
          </div>
        </nav>
      </div>

      <main className="relative pt-32 pb-20 px-6 md:px-10">
        <div className="max-w-[1440px] mx-auto space-y-20">
          {/* HEADER SECTION */}
          <section className="space-y-8 pt-10">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="mono text-[10px] text-accent font-bold tracking-[0.4em] uppercase flex items-center gap-3"
            >
              <Cpu className="h-4 w-4" />
              NARRATIVE GENERATION CORE
            </motion.div>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12">
               <motion.h1 
                 initial={{ opacity: 0, y: 20 }}
                 animate={{ opacity: 1, y: 0 }}
                 transition={{ delay: 0.1 }}
                 className="text-5xl md:text-7xl lg:text-9xl font-serif italic tracking-tighter text-foreground leading-[0.8]"
               >
                 Post <br />
                 <span className="not-italic">Constructor.</span>
               </motion.h1>
               <motion.div 
                 initial={{ opacity: 0, y: 20 }}
                 animate={{ opacity: 1, y: 0 }}
                 transition={{ delay: 0.2 }}
                 className="max-w-md space-y-6"
               >
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    Architecting high-impact narratives across the global social graph. 
                    Engineered for precision, scale, and algorithmic visibility.
                  </p>
                  <div className="flex items-center gap-6 text-[10px] font-bold tracking-widest uppercase text-muted-foreground">
                     <span className="flex items-center gap-2">
                        <Globe className="h-3 w-3" />
                        GLOBAL_READY
                     </span>
                     <span className="flex items-center gap-2">
                        <Zap className="h-3 w-3" />
                        ULTRA_LATENCY
                     </span>
                  </div>
               </motion.div>
            </div>
          </section>

          {/* GENERATOR INTERFACE */}
          <motion.section
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-accent/5 blur-[100px] -z-10 rounded-full" />
            <PostGenerator />
          </motion.section>

          {/* FOOTER INFO */}
          <footer className="pt-20 border-t border-white/5 grid md:grid-cols-3 gap-12">
             <div className="space-y-4">
                <h4 className="mono text-[10px] text-foreground font-bold tracking-widest uppercase">System Status</h4>
                <div className="flex items-center gap-4">
                   <div className="h-2 w-2 bg-accent rounded-full animate-pulse" />
                   <span className="mono text-[8px] text-muted-foreground uppercase tracking-widest">Core Engine Operational</span>
                </div>
             </div>
             <div className="space-y-4">
                <h4 className="mono text-[10px] text-foreground font-bold tracking-widest uppercase">Encryption</h4>
                <div className="flex items-center gap-4">
                   <span className="mono text-[8px] text-muted-foreground uppercase tracking-widest">End-to-End Narrative Security Active</span>
                </div>
             </div>
             <div className="space-y-4 text-right">
                <p className="mono text-[8px] text-muted-foreground uppercase tracking-widest">© 2026 POSTCRAFT // STUDIO_V1</p>
             </div>
          </footer>
        </div>
      </main>
    </div>
  );
}
