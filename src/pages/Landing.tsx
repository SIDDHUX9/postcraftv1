import { motion } from "framer-motion";
import {
    ArrowRight,
    BadgeCheck,
    Clock3,
    Layers3,
    Sparkles,
    Target,
    TrendingUp,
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

const highlights = [
    { label: "Draft speed", value: "< 60 sec" },
    { label: "Post variants", value: "3 per brief" },
    { label: "Clarity model", value: "Professional" },
];

export default function Landing() {
    const navigate = useNavigate();

    return (
        <div className="relative min-h-screen overflow-x-clip bg-background">
            <AuroraScene className="fixed inset-0 -z-10 opacity-[0.95]" />

            <header className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 bg-background/70 backdrop-blur-xl">
                <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
                    <button
                        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                        className="flex items-center gap-3"
                        type="button"
                    >
                        <img src="/assets/postw.png" alt="PostCraft" className="h-8 w-8 object-contain" />
                        <span className="text-lg font-bold tracking-tight text-foreground">PostCraft</span>
                    </button>

                    <div className="flex items-center gap-3">
                        <Button onClick={() => navigate("/generate")} className="rounded-full px-5">
                            Open Studio
                        </Button>
                        <ThemeToggle />
                    </div>
                </div>
            </header>

            <main className="pt-24 pb-24">
                <section className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.55 }}
                        className="lg:col-span-7 rounded-3xl border border-border/70 bg-card/80 p-7 shadow-2xl shadow-black/5 backdrop-blur-sm sm:p-9"
                    >
                        <div className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                            <BadgeCheck className="h-3.5 w-3.5" />
                            LinkedIn Writing System
                        </div>

                        <h1 className="mt-6 text-4xl font-bold leading-tight text-foreground sm:text-5xl lg:text-6xl">
                            Make every post read like
                            <span className="bg-gradient-to-r from-primary via-primary/80 to-primary/65 bg-clip-text text-transparent">
                                {" "}
                                intentional leadership.
                            </span>
                        </h1>

                        <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                            PostCraft is a professional writing studio for high-trust LinkedIn content. Convert rough notes
                            into polished posts with stronger narrative flow, clear positioning, and practical publishing guidance.
                        </p>

                        <div className="mt-7 flex flex-wrap items-center gap-3">
                            <Button size="lg" onClick={() => navigate("/generate")} className="h-11 rounded-full px-7">
                                Start Creating
                                <ArrowRight className="ml-2 h-4 w-4" />
                            </Button>
                            <Button
                                size="lg"
                                variant="outline"
                                onClick={() => document.getElementById("workflow")?.scrollIntoView({ behavior: "smooth" })}
                                className="h-11 rounded-full px-7"
                            >
                                See Workflow
                            </Button>
                        </div>

                        <div className="mt-8 grid gap-3 sm:grid-cols-3">
                            {highlights.map((item) => (
                                <div key={item.label} className="rounded-2xl border border-border/70 bg-background/70 p-4">
                                    <p className="text-[11px] uppercase tracking-[0.13em] text-muted-foreground">{item.label}</p>
                                    <p className="mt-1 text-sm font-semibold text-foreground">{item.value}</p>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    <motion.aside
                        initial={{ opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.55, delay: 0.08 }}
                        className="lg:col-span-5 rounded-3xl border border-border/70 bg-card/85 p-6 shadow-2xl shadow-black/5 backdrop-blur-sm"
                    >
                        <h2 className="text-lg font-semibold text-foreground">What you get in each draft</h2>
                        <div className="mt-5 space-y-4">
                            {[
                                "Narrative-first structure tuned for readability",
                                "Tone controls for professional voice consistency",
                                "Actionable guidance for timing, visuals, and engagement",
                            ].map((item) => (
                                <div key={item} className="flex gap-3 rounded-xl border border-border/65 bg-secondary/35 p-3">
                                    <div className="mt-1 h-2 w-2 rounded-full bg-primary" />
                                    <p className="text-sm text-foreground/90">{item}</p>
                                </div>
                            ))}
                        </div>

                        <div className="mt-6 rounded-2xl border border-border/70 bg-background/80 p-4">
                            <p className="text-xs uppercase tracking-[0.13em] text-muted-foreground">Example Studio Outcome</p>
                            <p className="mt-2 text-sm leading-relaxed text-foreground/90">
                                "Converted a product update into a thought-leadership narrative with clearer hook, stronger
                                credibility cues, and a CTA that invited high-quality comments."
                            </p>
                        </div>
                    </motion.aside>
                </section>

                <section id="workflow" className="mx-auto mt-18 max-w-7xl px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.55 }}
                        className="rounded-3xl border border-border/70 bg-card/80 p-7 shadow-2xl shadow-black/5 backdrop-blur-sm sm:p-9"
                    >
                        <div className="flex flex-wrap items-center justify-between gap-4">
                            <div>
                                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">Studio Flow</p>
                                <h2 className="mt-2 text-3xl font-bold text-foreground sm:text-4xl">From idea to publish-ready in minutes</h2>
                            </div>
                            <div className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-4 py-2 text-sm text-foreground">
                                <Clock3 className="h-4 w-4 text-primary" />
                                Avg. completion under 5 min
                            </div>
                        </div>

                        <div className="mt-8 grid gap-4 md:grid-cols-3">
                            {workflow.map((item) => (
                                <div key={item.title} className="rounded-2xl border border-border/70 bg-background/70 p-5">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/12 text-primary">
                                        <item.icon className="h-5 w-5" />
                                    </div>
                                    <h3 className="mt-4 text-lg font-semibold text-foreground">{item.title}</h3>
                                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.detail}</p>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </section>

                <section className="mx-auto mt-10 max-w-7xl px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.55 }}
                        className="rounded-3xl border border-border/70 bg-gradient-to-br from-card/90 via-card/85 to-primary/10 p-8 text-center shadow-2xl shadow-black/5 backdrop-blur-sm"
                    >
                        <h2 className="text-3xl font-bold text-foreground sm:text-4xl">
                            Ready to publish content that feels sharp, credible, and distinctly yours?
                        </h2>
                        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
                            Open the studio and generate polished post variants with strategic recommendations in one pass.
                        </p>
                        <Button onClick={() => navigate("/generate")} size="lg" className="mt-7 h-11 rounded-full px-8">
                            Open Generate Studio
                            <Target className="ml-2 h-4 w-4" />
                        </Button>
                    </motion.div>
                </section>
            </main>
        </div>
    );
}
