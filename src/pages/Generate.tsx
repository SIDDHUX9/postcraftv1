import { motion } from "framer-motion";
import {
    ArrowLeft,
    BadgeCheck,
    ChartNoAxesCombined,
    Clock3,
    Sparkles,
    SquarePen,
    WandSparkles,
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
        <div className="relative min-h-screen overflow-x-clip bg-background">
            <AuroraScene className="fixed inset-0 -z-10 opacity-[0.92]" />

            <header className="fixed top-0 left-0 right-0 z-50 border-b border-border/55 bg-background/72 backdrop-blur-xl">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="flex h-16 items-center justify-between">
                        <div className="flex items-center gap-4">
                            <Button variant="ghost" size="sm" onClick={() => navigate("/")} className="gap-2 rounded-full">
                                <ArrowLeft className="h-4 w-4" />
                                <span className="hidden sm:inline">Back</span>
                            </Button>
                            <button onClick={() => navigate("/")} className="flex items-center gap-3" type="button">
                                <img src="/assets/postw.png" alt="PostCraft" className="h-8 w-8 object-contain" />
                                <span className="text-lg font-bold tracking-tight text-foreground">PostCraft</span>
                            </button>
                        </div>
                        <ThemeToggle />
                    </div>
                </div>
            </header>

            <main className="relative z-10 pt-24 pb-20">
                <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
                    <section className="grid gap-6 lg:grid-cols-12 lg:items-stretch">
                        <motion.div
                            initial={{ opacity: 0, y: 18 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.55 }}
                            className="lg:col-span-8 rounded-3xl border border-border/70 bg-card/82 px-6 py-7 shadow-lg shadow-black/5 backdrop-blur-sm sm:px-8 sm:py-8"
                        >
                            <div className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-4 py-2 text-xs font-semibold tracking-[0.14em] uppercase text-primary">
                                <BadgeCheck className="h-3.5 w-3.5" />
                                Generate Studio
                            </div>

                            <h1 className="mt-5 text-4xl font-bold leading-tight text-foreground sm:text-5xl">
                                Build high-trust LinkedIn posts
                                <span className="bg-gradient-to-r from-primary via-primary/80 to-primary/60 bg-clip-text text-transparent">
                                    {" "}
                                    with strategic precision.
                                </span>
                            </h1>

                            <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                                Convert raw notes into publication-ready drafts with stronger framing, sharper storytelling,
                                and practical optimization guidance for serious professional visibility.
                            </p>

                            <div className="mt-6 grid gap-3 sm:grid-cols-3">
                                {studioMetrics.map((metric) => (
                                    <div key={metric.label} className="rounded-2xl border border-border/70 bg-background/70 p-4">
                                        <p className="text-[11px] tracking-[0.13em] uppercase text-muted-foreground">{metric.label}</p>
                                        <p className="mt-1 text-sm font-semibold text-foreground">{metric.value}</p>
                                    </div>
                                ))}
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 18 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.55, delay: 0.08 }}
                            className="lg:col-span-4 rounded-3xl border border-border/70 bg-card/85 p-6 shadow-lg shadow-black/5"
                        >
                            <h2 className="text-lg font-semibold text-foreground">Studio workflow</h2>
                            <div className="mt-5 space-y-4">
                                {workflow.map((item) => (
                                    <div key={item.title} className="flex items-start gap-3">
                                        <div className="mt-0.5 flex h-9 w-9 items-center justify-center rounded-xl bg-primary/12 text-primary">
                                            <item.icon className="h-4 w-4" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-semibold text-foreground">{item.title}</p>
                                            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.detail}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-6 flex items-center gap-3 rounded-2xl border border-border/70 bg-secondary/40 px-4 py-3">
                                <Clock3 className="h-4 w-4 text-primary" />
                                <p className="text-sm text-foreground">Typical first draft delivery: under one minute.</p>
                            </div>
                        </motion.div>
                    </section>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.65, delay: 0.15 }}
                    >
                        <PostGenerator />
                    </motion.div>

                    <motion.section
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.55 }}
                        className="rounded-3xl border border-border/70 bg-card/82 p-6 text-center shadow-lg shadow-black/5 backdrop-blur-sm"
                    >
                        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">Professional tip</p>
                        <h3 className="mt-2 text-2xl font-bold text-foreground sm:text-3xl">
                            Best-performing posts lead with one sharp insight, then back it with evidence.
                        </h3>
                        <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                            In the brief, prioritize concrete outcomes, one key lesson, and a clear reader takeaway.
                            This improves both credibility and comment quality.
                        </p>
                        <Button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} variant="outline" className="mt-5 rounded-full">
                            <Sparkles className="mr-2 h-4 w-4" />
                            Refine Brief Inputs
                        </Button>
                    </motion.section>
                </div>
            </main>
        </div>
    );
}
