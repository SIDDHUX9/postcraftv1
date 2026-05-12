import { motion } from "framer-motion";
import {
    ArrowLeft,
    BadgeCheck,
    ChartNoAxesCombined,
    Clock3,
    Sparkles,
    SquarePen,
    WandSparkles,
    Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { PostGenerator } from "@/components/PostGenerator";
import { ThemeToggle } from "@/components/ThemeToggle";
import { AuroraScene } from "@/components/AuroraScene";
import { useNavigate } from "react-router";

export default function Generate() {
    const navigate = useNavigate();

    const studioMetrics = [
        { label: "Output", value: "3 polished variants" },
        { label: "Voice", value: "Professional, human" },
        { label: "Support", value: "Timing + engagement" },
    ];

    const workflow = [
        {
            title: "Context and outcomes",
            detail: "Add your core facts, measurable impact, and intent.",
            icon: SquarePen,
        },
        {
            title: "Narrative generation",
            detail: "Generate alternatives that preserve voice and improve clarity.",
            icon: WandSparkles,
        },
        {
            title: "Publishing strategy",
            detail: "Apply recommendations to maximize quality reach.",
            icon: ChartNoAxesCombined,
        },
    ];

    return (
        <div className="relative min-h-screen overflow-x-clip bg-background font-sans">
            <AuroraScene className="fixed inset-0 -z-10" />

            {/* Navigation */}
            <header className="fixed top-0 left-0 right-0 z-50 border-b border-border/10 bg-background/5 backdrop-blur-2xl">
                <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">
                    <div className="flex items-center gap-6">
                        <Button variant="ghost" size="sm" onClick={() => navigate("/")} className="gap-2 rounded-full hover:bg-primary/10 hover:text-primary">
                            <ArrowLeft className="h-4 w-4" />
                            <span className="hidden sm:inline font-bold uppercase tracking-widest text-xs">Exit Studio</span>
                        </Button>
                        <div className="h-6 w-[1px] bg-border/50 hidden sm:block" />
                        <button onClick={() => navigate("/")} className="flex items-center gap-3 group" type="button">
                            <div className="relative h-8 w-8 overflow-hidden rounded-lg bg-primary/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                                <img src="/assets/postw.png" alt="PostCraft" className="h-5 w-5 object-contain" />
                            </div>
                            <span className="text-lg font-black tracking-tighter text-foreground hidden sm:block">POSTCRAFT</span>
                        </button>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="hidden lg:flex items-center gap-2 px-4 py-2 rounded-full border border-primary/20 bg-primary/5 text-[10px] font-black uppercase tracking-widest text-primary animate-in fade-in slide-in-from-right-4 duration-1000">
                            <div className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
                            Live Protocol v1.0
                        </div>
                        <ThemeToggle />
                    </div>
                </div>
            </header>

            <main className="relative z-10 pt-32 pb-20">
                <div className="mx-auto max-w-7xl space-y-12 px-6 lg:px-8">
                    <section className="grid gap-8 lg:grid-cols-12 lg:items-stretch">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            className="lg:col-span-8 glass-card p-8 lg:p-10"
                        >
                            <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2 text-[10px] font-black uppercase tracking-widest text-primary mb-6">
                                <Zap className="h-3 w-3 fill-primary" />
                                Deployment Terminal
                            </div>

                            <h1 className="text-4xl font-black leading-tight text-foreground sm:text-6xl tracking-tight">
                                Deploy <br />
                                <span className="text-gradient">Strategic Narrative.</span>
                            </h1>

                            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted-foreground">
                                Convert raw context into high-impact digital assets. 
                                Our protocol optimizes for trust, authority, and engagement.
                            </p>

                            <div className="mt-10 grid gap-4 sm:grid-cols-3">
                                {studioMetrics.map((metric, i) => (
                                    <motion.div 
                                        key={metric.label}
                                        initial={{ opacity: 0, scale: 0.95 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        transition={{ delay: 0.3 + i * 0.1 }}
                                        className="rounded-2xl border border-border/50 bg-background/50 p-5 hover:border-primary/30 transition-colors group"
                                    >
                                        <p className="text-[10px] font-black tracking-widest uppercase text-muted-foreground mb-1">{metric.label}</p>
                                        <p className="text-sm font-bold text-foreground group-hover:text-primary transition-colors">{metric.value}</p>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.1 }}
                            className="lg:col-span-4 glass-card p-8"
                        >
                            <h2 className="text-lg font-black uppercase tracking-tight text-foreground">Execution Flow</h2>
                            <div className="mt-8 space-y-6">
                                {workflow.map((item, i) => (
                                    <div key={item.title} className="flex items-start gap-4 group">
                                        <div className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                                            <item.icon className="h-5 w-5" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-black text-foreground uppercase tracking-tight">{item.title}</p>
                                            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.detail}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-10 flex items-center gap-3 rounded-2xl border border-primary/10 bg-primary/5 px-5 py-4">
                                <Clock3 className="h-5 w-5 text-primary animate-pulse" />
                                <p className="text-sm font-bold text-foreground">Sub-minute finality guaranteed.</p>
                            </div>
                        </motion.div>
                    </section>

                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="relative"
                    >
                        {/* Glow effect behind generator */}
                        <div className="absolute -inset-4 bg-primary/5 blur-3xl -z-10 rounded-full" />
                        <PostGenerator />
                    </motion.div>

                    <motion.section
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="glass-card p-10 text-center relative overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 p-4 opacity-10">
                             <Sparkles className="h-32 w-32 text-primary" />
                        </div>
                        
                        <p className="text-[10px] font-black uppercase tracking-widest text-primary mb-4">Strategic Advisory</p>
                        <h3 className="text-3xl font-black text-foreground sm:text-4xl tracking-tight leading-tight">
                            Lead with one sharp insight.
                        </h3>
                        <p className="mx-auto mt-4 max-w-3xl text-lg leading-relaxed text-muted-foreground">
                            High-impact narratives prioritize concrete outcomes and clear lessons. 
                            The network rewards clarity over noise.
                        </p>
                        <Button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} variant="outline" className="mt-10 h-12 rounded-full px-8 font-bold border-border/50 hover:bg-muted/50">
                            <Sparkles className="mr-2 h-4 w-4 text-primary" />
                            Refine Deployment Brief
                        </Button>
                    </motion.section>
                </div>
            </main>

            <footer className="border-t border-border/10 py-12">
                <div className="mx-auto max-w-7xl px-8 flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                    <div className="flex items-center gap-3">
                         <img src="/assets/postw.png" alt="PostCraft" className="h-5 w-5 object-contain opacity-30" />
                         <span>Terminal ID: PC-771-NX</span>
                    </div>
                    <p>© 2026 POSTCRAFT PROTOCOL</p>
                </div>
            </footer>
        </div>
    );
}

