import { motion } from "framer-motion";
import { Footer } from "@/components/Footer";
import { ArrowLeft, Shield, Lock, Eye } from "lucide-react";
import { useNavigate } from "react-router";
import { Button } from "@/components/ui/button";

export default function Privacy() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-accent/30">
      <nav className="fixed top-0 w-full z-50 border-b border-white/5 bg-background/80 backdrop-blur-md px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <button onClick={() => navigate("/")} className="flex items-center gap-2 hover:opacity-70 transition-opacity">
            <ArrowLeft className="h-4 w-4" />
            <span className="mono text-[10px] font-bold tracking-widest uppercase">Back to Studio</span>
          </button>
          <span className="mono text-[10px] font-bold tracking-widest uppercase opacity-40">Security_Protocol // v1.0</span>
        </div>
      </nav>

      <main className="pt-32 pb-20 px-6">
        <div className="max-w-3xl mx-auto space-y-16">
          <section className="space-y-6">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="h-12 w-12 bg-accent/10 flex items-center justify-center rounded-full text-accent"
            >
              <Shield className="h-6 w-6" />
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-7xl font-serif italic tracking-tighter"
            >
              Privacy <br /> <span className="not-italic">Protocol.</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl text-muted-foreground leading-relaxed"
            >
              Your narrative data is yours. We architect systems that prioritize high-fidelity security and absolute data sovereignty.
            </motion.p>
          </section>

          <div className="space-y-12 border-t border-white/5 pt-12">
            <section className="space-y-4">
              <h2 className="text-2xl font-bold tracking-tight">1. Data Synthesis</h2>
              <p className="text-muted-foreground leading-relaxed">
                PostCraft synthesizes your input to generate social narratives. We do not sell your "raw briefs" or "context data" to third-party aggregators. All generation is processed through secure neural gateways.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold tracking-tight">2. Neural Memory</h2>
              <p className="text-muted-foreground leading-relaxed">
                Our engine may cache snippets of your generation to improve local performance, but this data remains within your encrypted local environment unless explicitly synced to our cloud protocol.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold tracking-tight">3. Algorithmic Integrity</h2>
              <p className="text-muted-foreground leading-relaxed">
                We utilize Puter.js and other high-end neural providers to facilitate narrative construction. These providers adhere to strict data processing standards.
              </p>
            </section>
          </div>

          <div className="bg-card border border-white/5 p-8 space-y-4">
            <div className="flex items-center gap-3 text-accent">
              <Lock className="h-5 w-5" />
              <span className="mono text-[10px] font-bold tracking-widest uppercase">Encrypted_State</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Last Updated: May 13, 2026. For questions regarding your digital footprint, contact <a href="mailto:siddhunarzo@gmail.com" className="text-foreground hover:underline">siddhunarzo@gmail.com</a>.
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
