import { motion } from "framer-motion";
import { Footer } from "@/components/Footer";
import { ArrowLeft, BookOpen, Lightbulb, Zap, Rocket, Target } from "lucide-react";
import { useNavigate } from "react-router";

export default function Documentation() {
  const navigate = useNavigate();

  const sections = [
    {
      icon: Lightbulb,
      title: "Narrative Strategy",
      desc: "PostCraft isn't just about text; it's about context. For best results, provide specific metrics, emotional hooks, and clear objectives in your 'Context Data' field.",
      tips: [
        "Include numbers (e.g., '10x growth' instead of 'large growth')",
        "Define the 'Why' behind your achievement",
        "Mention the specific audience you want to reach"
      ]
    },
    {
      icon: Target,
      title: "Ecosystem Optimization",
      desc: "Each social vector has its own language. Our engine automatically adjusts formatting, emoji density, and tone heuristics based on your selection.",
      tips: [
        "Use LinkedIn for professional authority and long-form storytelling",
        "Use X/Twitter for punchy, real-time insights and threads",
        "Use Reddit for authentic, value-first community engagement"
      ]
    },
    {
      icon: Zap,
      title: "The AI Interface",
      desc: "Powered by GPT-4o via Puter.js, our engine understands nuance. Experiment with 'Tone Vectors' to find the perfect voice for your brand.",
      tips: [
        "The 'Builder' tone works best for technical launches",
        "The 'Thoughtful' tone is ideal for reflective personal journeys",
        "The 'Witty' tone excels on X and Threads"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-accent/30">
      <nav className="fixed top-0 w-full z-50 border-b border-white/5 bg-background/80 backdrop-blur-md px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <button onClick={() => navigate("/")} className="flex items-center gap-2 hover:opacity-70 transition-opacity">
            <ArrowLeft className="h-4 w-4" />
            <span className="mono text-[10px] font-bold tracking-widest uppercase">Back to Studio</span>
          </button>
          <span className="mono text-[10px] font-bold tracking-widest uppercase opacity-40">Documentation_Log // v1.0</span>
        </div>
      </nav>

      <main className="pt-32 pb-20 px-6">
        <div className="max-w-5xl mx-auto space-y-24">
          <section className="space-y-8 text-center">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mono text-[10px] text-accent font-bold tracking-[0.4em] uppercase"
            >
              // USER_GUIDE
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-6xl md:text-8xl font-serif italic tracking-tighter"
            >
              Master the <br /> <span className="not-italic text-accent">Protocol.</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto"
            >
              Learn how to architect high-fidelity social narratives that command attention and drive meaningful engagement.
            </motion.p>
          </section>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {sections.map((s, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.1 }}
                className="p-10 border border-white/5 bg-card hover:border-accent/30 transition-all space-y-8 flex flex-col"
              >
                <div className="h-12 w-12 bg-accent/10 flex items-center justify-center rounded-full text-accent">
                  <s.icon className="h-6 w-6" />
                </div>
                <div className="space-y-4 flex-1">
                  <h3 className="text-2xl font-serif italic">{s.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
                </div>
                <div className="pt-6 border-t border-white/5 space-y-3">
                  <p className="mono text-[8px] font-bold tracking-widest uppercase opacity-40">Pro Tips</p>
                  <ul className="space-y-2">
                    {s.tips.map((tip, j) => (
                      <li key={j} className="text-[11px] text-foreground flex items-start gap-2 italic font-serif">
                        <span className="text-accent text-[14px]">›</span>
                        {tip}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>

          <section className="bg-accent p-12 md:p-20 text-accent-foreground space-y-10 relative overflow-hidden">
             <div className="absolute top-0 right-0 p-12 opacity-10">
                <Rocket className="h-64 w-64 rotate-12" />
             </div>
             <div className="relative z-10 space-y-6 max-w-2xl">
                <h2 className="text-4xl md:text-5xl font-serif italic tracking-tight">Ready to launch?</h2>
                <p className="text-lg opacity-80 leading-relaxed">
                  The most powerful narrative is the one you haven't written yet. Start your journey with PostCraft and redefine your digital reach.
                </p>
                <button 
                  onClick={() => navigate("/generate")}
                  className="px-10 py-4 bg-white text-black mono text-[10px] font-bold tracking-widest uppercase hover:invert transition-all"
                >
                  Enter Studio Core
                </button>
             </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
