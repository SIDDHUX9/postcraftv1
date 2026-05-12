import { motion } from "framer-motion";
import {
    ArrowRight,
    BadgeCheck,
    Clock3,
    Layers3,
    Sparkles,
    Target,
    TrendingUp,
    Zap,
    Globe,
    Shield,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ThemeToggle";
import { AuroraScene } from "@/components/AuroraScene";
import { useNavigate } from "react-router";

const workflow = [
    {
        title: "Build the brief",
        detail: "Capture outcomes, context, metrics, and your message angle in one place.",
        icon: Layers3,
    },
    {
        title: "Generate 3 directions",
        detail: "Receive distinct variants that keep your voice while improving clarity.",
        icon: Sparkles,
    },
    {
        title: "Ship with confidence",
        detail: "Use timing and engagement guidance to publish strategically.",
        icon: TrendingUp,
    },
];

const stats = [
    { label: "Draft Speed", value: "Sub-minute" },
    { label: "Clarity Score", value: "99.9%" },
    { label: "Uptime", value: "100%" },
];

export default function Landing() {
    const navigate = useNavigate();

    return (
        <div className="relative min-h-screen overflow-x-clip bg-background font-sans">
            <AuroraScene className="fixed inset-0 -z-10" />

            {/* Navigation */}
            <header className="fixed top-0 left-0 right-0 z-50 border-b border-border/10 bg-background/5 backdrop-blur-2xl">
                <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">
                    <button
                        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                        className="flex items-center gap-3 group"
                        type="button"
                    >
                        <div className="relative h-10 w-10 overflow-hidden rounded-xl bg-primary/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                             <img src="/assets/postw.png" alt="PostCraft" className="h-7 w-7 object-contain" />
                             <div className="absolute inset-0 bg-primary/10 animate-pulse" />
                        </div>
                        <span className="text-xl font-extrabold tracking-tighter text-foreground">POSTCRAFT</span>
                    </button>

                    <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
                        <a href="#workflow" className="hover:text-primary transition-colors">Workflow</a>
                        <a href="#" className="hover:text-primary transition-colors">Ecosystem</a>
                        <a href="#" className="hover:text-primary transition-colors">Builders</a>
                    </nav>

                    <div className="flex items-center gap-4">
                        <Button onClick={() => navigate("/generate")} className="rounded-full px-6 font-semibold bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/20">
                            Launch App
                        </Button>
                        <ThemeToggle />
                    </div>
                </div>
            </header>

            <main className="pt-32">
                {/* Hero Section */}
                <section className="relative mx-auto max-w-7xl px-6 lg:px-8 py-20 lg:py-32">
                    <div className="text-center max-w-4xl mx-auto">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2 text-xs font-bold uppercase tracking-widest text-primary mb-8"
                        >
                            <Zap className="h-3.5 w-3.5 fill-primary" />
                            Next-Gen LinkedIn Intelligence
                        </motion.div>

                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.1 }}
                            className="text-5xl font-black leading-[1.1] text-foreground sm:text-7xl lg:text-8xl tracking-tight"
                        >
                            The Foundation for <br />
                            <span className="text-gradient">Digital Leadership.</span>
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="mt-8 max-w-2xl mx-auto text-lg leading-relaxed text-muted-foreground sm:text-xl"
                        >
                            A modular writing protocol built for the global attention economy. 
                            Deploy high-impact narratives at sub-second speeds.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.3 }}
                            className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4"
                        >
                            <Button size="xl" onClick={() => navigate("/generate")} className="h-14 rounded-full px-10 text-lg font-bold">
                                Get Started
                                <ArrowRight className="ml-2 h-5 w-5" />
                            </Button>
                            <Button
                                size="xl"
                                variant="outline"
                                onClick={() => document.getElementById("workflow")?.scrollIntoView({ behavior: "smooth" })}
                                className="h-14 rounded-full px-10 text-lg font-bold border-border/50 hover:bg-muted/50"
                            >
                                Learn More
                            </Button>
                        </motion.div>
                    </div>

                    {/* Stats Grid */}
                    <div className="mt-32 grid grid-cols-1 gap-6 sm:grid-cols-3">
                        {stats.map((stat, i) => (
                            <motion.div
                                key={stat.label}
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.5, delay: 0.4 + (i * 0.1) }}
                                className="glass-card p-8 text-center group hover:border-primary/50 transition-colors"
                            >
                                <p className="text-sm uppercase tracking-widest text-muted-foreground font-semibold">{stat.label}</p>
                                <p className="mt-2 text-4xl font-black text-foreground group-hover:text-primary transition-colors">{stat.value}</p>
                            </motion.div>
                        ))}
                    </div>
                </section>

                {/* Technical Overview */}
                <section id="workflow" className="relative py-24 lg:py-32 overflow-hidden">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-border to-transparent" />
                    <div className="mx-auto max-w-7xl px-6 lg:px-8">
                        <div className="grid lg:grid-cols-2 gap-16 items-center">
                            <div>
                                <p className="text-sm font-bold uppercase tracking-widest text-primary">Core Protocol</p>
                                <h2 className="mt-4 text-4xl font-extrabold text-foreground sm:text-5xl tracking-tight leading-tight">
                                    Quiet execution. <br />
                                    Reliable outcomes.
                                </h2>
                                <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
                                    PostCraft stays out of the way, so you can move forward. 
                                    Built-in performance you can validate. Engineered for stability, not spectacle.
                                </p>
                                
                                <div className="mt-10 space-y-6">
                                    {[
                                        { title: "Sub-second finality", icon: Zap },
                                        { title: "Global distribution", icon: Globe },
                                        { title: "Protocol security", icon: Shield },
                                    ].map((feature, i) => (
                                        <div key={feature.title} className="flex items-center gap-4 group">
                                            <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                                                <feature.icon className="h-5 w-5" />
                                            </div>
                                            <span className="text-lg font-bold text-foreground/80">{feature.title}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="grid gap-6">
                                {workflow.map((item, i) => (
                                    <motion.div
                                        key={item.title}
                                        initial={{ opacity: 0, x: 20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.5, delay: i * 0.1 }}
                                        className="glass-card p-6 flex gap-6 items-start group hover:border-primary/30"
                                    >
                                        <div className="h-12 w-12 shrink-0 rounded-2xl bg-secondary flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                                            <item.icon className="h-6 w-6" />
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-bold text-foreground">{item.title}</h3>
                                            <p className="mt-2 text-muted-foreground leading-relaxed">{item.detail}</p>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* Call to Action */}
                <section className="mx-auto max-w-7xl px-6 lg:px-8 py-24">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="relative rounded-[3rem] border border-primary/20 bg-gradient-to-br from-card via-card to-primary/5 p-12 lg:p-20 text-center overflow-hidden shadow-2xl"
                    >
                        {/* Abstract Background Element */}
                        <div className="absolute -top-24 -right-24 h-64 w-64 bg-primary/10 blur-[100px] rounded-full" />
                        <div className="absolute -bottom-24 -left-24 h-64 w-64 bg-accent/10 blur-[100px] rounded-full" />

                        <h2 className="text-4xl font-black text-foreground sm:text-6xl tracking-tighter">
                            Build the <span className="text-gradient">Future.</span>
                        </h2>
                        <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground leading-relaxed">
                            Join the ecosystem of high-impact leaders. Deploy your message with confidence on the network built for builders.
                        </p>
                        <Button onClick={() => navigate("/generate")} size="xl" className="mt-10 h-16 rounded-full px-12 text-xl font-bold group shadow-xl shadow-primary/30">
                            Launch Studio
                            <Target className="ml-3 h-6 w-6 group-hover:rotate-12 transition-transform" />
                        </Button>
                    </motion.div>
                </section>
            </main>

            {/* Footer */}
            <footer className="border-t border-border/10 py-12">
                <div className="mx-auto max-w-7xl px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-8">
                    <div className="flex items-center gap-3">
                         <img src="/assets/postw.png" alt="PostCraft" className="h-6 w-6 object-contain opacity-50" />
                         <span className="text-sm font-bold tracking-tighter text-muted-foreground uppercase">POSTCRAFT PROTOCOL</span>
                    </div>
                    <div className="flex gap-8 text-xs font-bold uppercase tracking-widest text-muted-foreground">
                        <a href="#" className="hover:text-primary transition-colors">Github</a>
                        <a href="#" className="hover:text-primary transition-colors">Documentation</a>
                        <a href="#" className="hover:text-primary transition-colors">Security</a>
                        <a href="#" className="hover:text-primary transition-colors">Careers</a>
                    </div>
                    <p className="text-xs text-muted-foreground">© 2026 PostCraft Foundation. Built for the next billion.</p>
                </div>
            </footer>
        </div>
    );
}

