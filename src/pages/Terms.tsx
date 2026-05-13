import { motion } from "framer-motion";
import { Footer } from "@/components/Footer";
import { ArrowLeft, FileText, Scale, Zap } from "lucide-react";
import { useNavigate } from "react-router";

export default function Terms() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-accent/30">
      <nav className="fixed top-0 w-full z-50 border-b border-white/5 bg-background/80 backdrop-blur-md px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <button onClick={() => navigate("/")} className="flex items-center gap-2 hover:opacity-70 transition-opacity">
            <ArrowLeft className="h-4 w-4" />
            <span className="mono text-[10px] font-bold tracking-widest uppercase">Back to Studio</span>
          </button>
          <span className="mono text-[10px] font-bold tracking-widest uppercase opacity-40">Legal_Framework // v1.0</span>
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
              <Scale className="h-6 w-6" />
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-7xl font-serif italic tracking-tighter"
            >
              Terms of <br /> <span className="not-italic">Service.</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl text-muted-foreground leading-relaxed"
            >
              Operating parameters for the PostCraft narrative engine. By accessing our protocol, you agree to these foundational heuristics.
            </motion.p>
          </section>

          <div className="space-y-12 border-t border-white/5 pt-12">
            <section className="space-y-4">
              <h2 className="text-2xl font-bold tracking-tight">1. Protocol Usage</h2>
              <p className="text-muted-foreground leading-relaxed">
                PostCraft is an AI-powered construction tool. You are responsible for the narratives you deploy. While we optimize for algorithmic reach, we do not guarantee viral success or specific engagement metrics.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold tracking-tight">2. Narrative Ownership</h2>
              <p className="text-muted-foreground leading-relaxed">
                You retain full ownership of the content generated using PostCraft. We grant you a perpetual, global license to use, modify, and distribute the synthesized output across any social network.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold tracking-tight">3. System Limits</h2>
              <p className="text-muted-foreground leading-relaxed">
                Abuse of the narrative engine (e.g., spamming, generating harmful content, or attempting to breach our neural gateways) will result in immediate termination of protocol access.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold tracking-tight">4. "As-Is" Deployment</h2>
              <p className="text-muted-foreground leading-relaxed">
                The protocol is provided "as-is". We are constantly iterating. Features may shift, evolve, or be deprecated as we optimize for the global social graph.
              </p>
            </section>
          </div>

          <div className="bg-accent p-8 space-y-4">
            <div className="flex items-center gap-3 text-accent-foreground">
              <Zap className="h-5 w-5" />
              <span className="mono text-[10px] font-bold tracking-widest uppercase">System_Agreement</span>
            </div>
            <p className="text-sm text-accent-foreground/80 leading-relaxed">
              By using PostCraft, you acknowledge that narrative synthesis is a collaborative effort between human intent and neural intelligence.
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
