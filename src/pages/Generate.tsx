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
import { useNavigate, Link } from "react-router";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

export default function Generate() {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen bg-background font-sans selection:bg-accent/30 overflow-x-hidden">
      {/* BACKGROUND ELEMENTS */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px]" />
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-accent/5 blur-[150px] rounded-full translate-x-1/3 -translate-y-1/3" />
      </div>

      <Header />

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

          <Footer />
        </div>
      </main>
    </div>
  );
}
