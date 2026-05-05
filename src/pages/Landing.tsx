import { motion, useScroll, useTransform } from "framer-motion";
import { Check, Sparkles, ArrowRight, Clock, Image, TrendingUp, Zap, Brain, Target, Award, Users, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ThemeToggle";
import { useNavigate } from "react-router";
import { useState, useEffect } from "react";

export default function Landing() {
  const navigate = useNavigate();
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 200], [1, 0]);

  // Typewriter effect
  const [typewriterText, setTypewriterText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [phraseIndex, setPhraseIndex] = useState(0);

  useEffect(() => {
    const phrases = ["Maximize Engagement", "Go Viral", "Drive Results", "Stand Out"];
    const currentPhrase = phrases[phraseIndex];
    const typingSpeed = isDeleting ? 50 : 100;
    const pauseAfterTyping = 2000;
    const pauseAfterDeleting = 500;

    const timeout = setTimeout(() => {
      if (!isDeleting && typewriterText === currentPhrase) {
        // Finished typing, wait then start deleting
        setTimeout(() => setIsDeleting(true), pauseAfterTyping);
      } else if (isDeleting && typewriterText === "") {
        // Finished deleting, move to next phrase
        setIsDeleting(false);
        setPhraseIndex((prev) => (prev + 1) % phrases.length);
        setTimeout(() => {}, pauseAfterDeleting);
      } else if (isDeleting) {
        // Delete one character
        setTypewriterText(currentPhrase.substring(0, typewriterText.length - 1));
      } else {
        // Type one character
        setTypewriterText(currentPhrase.substring(0, typewriterText.length + 1));
      }
    }, typingSpeed);

    return () => clearTimeout(timeout);
  }, [typewriterText, isDeleting, phraseIndex]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Elegant Header */}
      <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-background/80 border-b border-border/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo and Brand */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-3 cursor-pointer"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              <img
                src="/assets/postw.png"
                alt="PostCraft"
                className="h-8 w-8 object-contain"
              />
              <span className="text-lg font-bold text-foreground tracking-tight">
                PostCraft
              </span>
            </motion.div>

            {/* Navigation Links */}
            <motion.nav
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="hidden md:flex items-center gap-1"
            >
              <a
                href="#home"
                className="px-4 py-2 text-sm font-medium text-foreground/80 hover:text-foreground hover:bg-accent rounded-md transition-all"
                onClick={(e) => {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              >
                Home
              </a>
              <a
                href="#features"
                className="px-4 py-2 text-sm font-medium text-foreground/80 hover:text-foreground hover:bg-accent rounded-md transition-all"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Features
              </a>
              <a
                href="#about"
                className="px-4 py-2 text-sm font-medium text-foreground/80 hover:text-foreground hover:bg-accent rounded-md transition-all"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                About
              </a>
              <Button
                size="sm"
                onClick={() => navigate("/generate")}
                className="ml-2 bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                Generate Post
              </Button>
            </motion.nav>

            {/* Theme Toggle */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-3"
            >
              {/* Mobile Generate Button */}
              <Button
                size="sm"
                onClick={() => navigate("/generate")}
                className="md:hidden bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                Generate
              </Button>
              <ThemeToggle />
            </motion.div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="relative overflow-hidden pt-16">
        {/* Animated background gradient */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-primary/5 pointer-events-none"
          animate={{
            backgroundPosition: ["0% 0%", "100% 100%"],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            repeatType: "reverse"
          }}
        />

        {/* Floating elements */}
        <motion.div
          className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl"
          animate={{
            y: [0, -30, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-96 h-96 bg-primary/5 rounded-full blur-3xl"
          animate={{
            y: [0, 30, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />

        <div className="max-w-7xl mx-auto px-4 py-20 sm:py-28 relative z-10">
          {/* Two-column layout: text left, post mockup right */}
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left column */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              {/* Badge */}
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="flex mb-8"
              >
                <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-5 py-2.5 rounded-full text-sm font-medium border border-primary/20 backdrop-blur-sm">
                  <Sparkles className="h-4 w-4 animate-pulse" />
                  <span className="font-semibold">Best-in-Class LinkedIn Post Generator</span>
                </div>
              </motion.div>

              {/* Main headline with typewriter */}
              <motion.h1
                className="text-5xl sm:text-6xl lg:text-7xl font-bold text-foreground mb-6 leading-tight"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
              >
                LinkedIn Posts That
                <br />
                <span className="bg-gradient-to-r from-primary via-primary/80 to-primary/60 bg-clip-text text-transparent inline-block min-h-[1.2em]">
                  {typewriterText}
                  <span className="animate-pulse ml-1">|</span>
                </span>
              </motion.h1>

              {/* Subtitle */}
              <motion.p
                className="text-lg sm:text-xl text-muted-foreground mb-10 leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.4 }}
              >
                AI-powered post generation with{" "}
                <span className="text-foreground font-semibold">real-time optimization insights</span>.
                Get best posting times, image recommendations, and engagement strategies.
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                className="flex flex-col sm:flex-row items-start gap-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.6 }}
              >
                <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                  <Button
                    onClick={() => navigate("/generate")}
                    size="lg"
                    className="text-lg px-10 py-7 bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 transition-all"
                  >
                    <Sparkles className="mr-2 h-5 w-5" />
                    Generate Your Best Post
                  </Button>
                </motion.div>
                <Button
                  onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}
                  size="lg"
                  variant="outline"
                  className="text-lg px-10 py-7 border-2"
                >
                  See How It Works
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </motion.div>

              {/* Stats */}
              <motion.div
                className="grid grid-cols-3 gap-6 mt-14 pt-10 border-t border-border/50"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.8 }}
              >
                {[
                  { icon: Zap, label: "Lightning Fast", value: "<1s" },
                  { icon: Brain, label: "AI Powered", value: "Llama 3.3" },
                  { icon: Target, label: "Avg. Reach", value: "3-5x" }
                ].map((stat, idx) => (
                  <motion.div
                    key={idx}
                    className="text-left"
                    whileHover={{ scale: 1.05 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-primary/10 mb-2">
                      <stat.icon className="h-5 w-5 text-primary" />
                    </div>
                    <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            {/* Right column – LinkedIn Post Mockup */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="hidden lg:block"
            >
              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="relative"
              >
                {/* Glow behind card */}
                <div className="absolute -inset-4 bg-primary/10 rounded-3xl blur-2xl" />

                {/* LinkedIn post card */}
                <div className="relative bg-card border-2 border-primary/20 rounded-2xl shadow-2xl shadow-primary/10 overflow-hidden">
                  {/* LinkedIn-style header */}
                  <div className="flex items-center gap-3 p-4 border-b border-border/60">
                    <div className="w-11 h-11 rounded-full bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center text-primary-foreground font-bold text-sm shrink-0">
                      SS
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground">Siddhu Singh</p>
                      <p className="text-xs text-muted-foreground">Software Engineer · 1st</p>
                      <p className="text-xs text-muted-foreground">2m ago · 🌐</p>
                    </div>
                  </div>

                  {/* Post body */}
                  <div className="p-5">
                    <pre className="whitespace-pre-wrap font-sans text-foreground text-sm leading-relaxed">
{`🚀 𝗝𝘂𝘀𝘁 𝘀𝗵𝗶𝗽𝗽𝗲𝗱 𝘀𝗼𝗺𝗲𝘁𝗵𝗶𝗻𝗴 𝗜'𝗺 𝗽𝗿𝗼𝘂𝗱 𝗼𝗳

Spent the last few weeks building something I'm
proud of.

𝗪𝗵𝗮𝘁 𝘄𝗲 𝗯𝘂𝗶𝗹𝘁:
✔️ Clean, 𝘪𝘯𝘵𝘶𝘪𝘵𝘪𝘷𝘦 UI
✔️ Real-world use case
✔️ Scalable architecture

Grateful for the learnings 🙌
Always open to feedback 🤝

#TechLeadership #Building #AI`}
                    </pre>
                  </div>

                  {/* Engagement bar */}
                  <div className="px-5 pb-4 border-t border-border/40 pt-3 flex items-center justify-between text-xs text-muted-foreground">
                    <span>👍 ❤️ 🎉 <span className="ml-1">247</span></span>
                    <span>48 comments · 12 reposts</span>
                  </div>

                  {/* AI badge overlay */}
                  <div className="absolute top-3 right-3">
                    <div className="flex items-center gap-1 bg-primary/10 text-primary border border-primary/20 rounded-full px-2 py-0.5 text-xs font-medium backdrop-blur-sm">
                      <Sparkles className="h-3 w-3" />
                      AI-crafted
                    </div>
                  </div>
                </div>

                {/* Floating insight cards */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1, duration: 0.5 }}
                  className="absolute -right-8 top-12 bg-card border border-border rounded-xl shadow-lg p-3 text-xs w-36"
                >
                  <div className="flex items-center gap-1.5 mb-1">
                    <Clock className="h-3.5 w-3.5 text-orange-500" />
                    <span className="font-semibold text-foreground">Best Time</span>
                  </div>
                  <p className="text-muted-foreground">Tue–Thu, 8–10 AM</p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.2, duration: 0.5 }}
                  className="absolute -left-8 bottom-16 bg-card border border-border rounded-xl shadow-lg p-3 text-xs w-36"
                >
                  <div className="flex items-center gap-1.5 mb-1">
                    <TrendingUp className="h-3.5 w-3.5 text-green-500" />
                    <span className="font-semibold text-foreground">Est. Reach</span>
                  </div>
                  <p className="text-muted-foreground">3–5× followers</p>
                </motion.div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-24 bg-muted/30 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-white/[0.02] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
              Everything You Need for Viral Posts
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              PostCraft combines AI intelligence with engagement optimization
            </p>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {[
              {
                icon: Brain,
                title: "Real AI Analysis",
                description: "Llama 3.3 70B analyzes your content and creates scroll-stopping posts optimized for engagement",
                gradient: "from-blue-500/10 to-purple-500/10",
                iconBg: "bg-blue-500/15",
                iconColor: "text-blue-600 dark:text-blue-400"
              },
              {
                icon: Clock,
                title: "Best Posting Times",
                description: "Research-backed optimal posting times for each content type to maximize reach (3x more impressions)",
                gradient: "from-orange-500/10 to-red-500/10",
                iconBg: "bg-orange-500/15",
                iconColor: "text-orange-600 dark:text-orange-400"
              },
              {
                icon: Image,
                title: "Image Recommendations",
                description: "Specific visual suggestions with engagement stats (38% more engagement with faces, 65% with before/after)",
                gradient: "from-green-500/10 to-teal-500/10",
                iconBg: "bg-green-500/15",
                iconColor: "text-green-600 dark:text-green-400"
              },
              {
                icon: TrendingUp,
                title: "Engagement Strategies",
                description: "Pro tips on reply timing, tagging strategy, and algorithm optimization for maximum visibility",
                gradient: "from-pink-500/10 to-rose-500/10",
                iconBg: "bg-pink-500/15",
                iconColor: "text-pink-600 dark:text-pink-400"
              },
              {
                icon: Award,
                title: "Unicode Formatting",
                description: "Perfect 𝗕𝗼𝗹𝗱, 𝘐𝘵𝘢𝘭𝘪𝘤, and s̸t̸r̸i̸k̸e̸ formatting that works flawlessly on LinkedIn",
                gradient: "from-yellow-500/10 to-amber-500/10",
                iconBg: "bg-yellow-500/15",
                iconColor: "text-yellow-600 dark:text-yellow-400"
              },
              {
                icon: Users,
                title: "3-5x Expected Reach",
                description: "With optimal timing, imagery, and engagement tactics, expect 3-5x your follower count in reach",
                gradient: "from-indigo-500/10 to-blue-500/10",
                iconBg: "bg-indigo-500/15",
                iconColor: "text-indigo-600 dark:text-indigo-400"
              }
            ].map((feature, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                whileHover={{ scale: 1.02, y: -5 }}
                transition={{ type: "spring", stiffness: 300 }}
                className={`relative bg-gradient-to-br ${feature.gradient} backdrop-blur-sm border border-border rounded-2xl p-8 group cursor-pointer`}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/0 to-primary/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl ${feature.iconBg} mb-5 group-hover:scale-110 transition-transform`}>
                  <feature.icon className={`h-6 w-6 ${feature.iconColor}`} />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* How It Works / About */}
      <section id="about" className="py-24">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
              From Idea to Viral Post in Seconds
            </h2>
            <p className="text-xl text-muted-foreground">Four simple steps to LinkedIn success</p>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { num: "1", title: "Enter Details", desc: "Share what you want to post about" },
              { num: "2", title: "Choose Style", desc: "Select post type, tone & word limit" },
              { num: "3", title: "AI Analyzes", desc: "Get 3 optimized variants with insights" },
              { num: "4", title: "Copy & Post", desc: "Use optimal timing & image suggestions" }
            ].map((step, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="relative text-center group"
              >
                <motion.div
                  className="w-20 h-20 bg-primary text-primary-foreground rounded-2xl flex items-center justify-center text-3xl font-bold mx-auto mb-6 shadow-lg shadow-primary/25"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  {step.num}
                </motion.div>
                <h3 className="text-xl font-bold text-foreground mb-2">{step.title}</h3>
                <p className="text-muted-foreground">{step.desc}</p>
                {idx < 3 && (
                  <motion.div
                    className="hidden md:block absolute top-10 -right-4 text-primary"
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <ArrowRight className="h-8 w-8" />
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Example Output */}
      <section className="py-24 bg-muted/30">
        <div className="max-w-5xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
              See the Difference
            </h2>
            <p className="text-xl text-muted-foreground">AI-crafted posts with perfect formatting</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.02 }}
            className="bg-card border-2 border-primary/20 rounded-2xl p-10 shadow-2xl shadow-primary/10"
          >
            <pre className="whitespace-pre-wrap font-sans text-foreground leading-relaxed text-lg">
{`🚀 𝗝𝘂𝘀𝘁 𝘀𝗵𝗶𝗽𝗽𝗲𝗱 𝘀𝗼𝗺𝗲𝘁𝗵𝗶𝗻𝗴 𝗜'𝗺 𝗽𝗿𝗼𝘂𝗱 𝗼𝗳

Spent the last few weeks building something I'm proud of.

𝗪𝗵𝗮𝘁 𝘄𝗲 𝗯𝘂𝗶𝗹𝘁:
✔️ Clean, 𝘪𝘯𝘵𝘶𝘪𝘵𝘪𝘷𝘦 UI
✔️ Real-world use case
✔️ Scalable architecture

Grateful for the learnings 🙌
Always open to feedback 🤝

#TechLeadership #Building #AI`}
            </pre>
            <div className="mt-6 pt-6 border-t border-border">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground flex items-center gap-2">
                  <Check className="h-4 w-4 text-primary" />
                  Perfect Unicode formatting
                </span>
                <span className="text-muted-foreground flex items-center gap-2">
                  <Check className="h-4 w-4 text-primary" />
                  Algorithm optimized
                </span>
                <span className="text-muted-foreground flex items-center gap-2">
                  <Check className="h-4 w-4 text-primary" />
                  Scroll-stopping hook
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 bg-gradient-to-br from-primary/10 via-primary/5 to-transparent relative overflow-hidden">
        <motion.div
          className="absolute inset-0 opacity-30"
          animate={{
            backgroundPosition: ["0% 0%", "100% 100%"],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            repeatType: "reverse"
          }}
        />
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <motion.h2
              className="text-5xl sm:text-6xl font-bold text-foreground mb-8 leading-tight"
              whileHover={{ scale: 1.02 }}
            >
              Ready to 3x Your
              <br />
              LinkedIn Engagement?
            </motion.h2>
            <p className="text-2xl text-muted-foreground mb-10">
              Generate posts that actually get noticed
            </p>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                onClick={() => navigate("/generate")}
                size="lg"
                className="text-xl px-14 py-8 bg-primary hover:bg-primary/90 text-primary-foreground shadow-2xl shadow-primary/30"
              >
                <Sparkles className="mr-3 h-7 w-7 animate-pulse" />
                Start Creating Now
              </Button>
            </motion.div>
            <p className="text-sm text-muted-foreground mt-6">
              Free • No signup required • Works instantly
            </p>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 border-t border-border bg-muted/20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <img
                  src="/assets/postw.png"
                  alt="PostCraft Logo"
                  className="h-10 w-10 object-contain"
                />
                <span className="text-xl font-bold text-foreground">PostCraft</span>
              </div>
              <p className="text-muted-foreground">
                The best-in-class LinkedIn post generator. AI-powered, engagement-optimized, and loved by creators.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-4">Features</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>• AI Post Generation</li>
                <li>• Unicode Formatting</li>
                <li>• Engagement Insights</li>
                <li>• Posting Time Optimization</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-4">Built With</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>• Groq AI (Llama 3.3 70B)</li>
                <li>• React + TypeScript</li>
                <li>• TailwindCSS</li>
                <li>• Framer Motion</li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-border">
            {/* Phantom Codes Credit */}
            <div className="text-center mb-6">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="inline-block"
              >
                <div className="flex items-center justify-center gap-2 mb-2">
                  <div className="h-px w-8 bg-gradient-to-r from-transparent to-primary/50" />
                  <Award className="h-5 w-5 text-primary" />
                  <a
                    href="https://sidcode.vercel.app/#projects"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-primary uppercase tracking-wider hover:underline transition-all"
                  >
                    Phantom Codes
                  </a>
                  <Award className="h-5 w-5 text-primary" />
                  <div className="h-px w-8 bg-gradient-to-l from-transparent to-primary/50" />
                </div>
                <p className="text-foreground font-bold text-lg mb-1">
                  A Collection of Real-World Problem Solving Projects
                </p>
                <p className="text-muted-foreground text-sm">
                  Building practical solutions that make a difference
                </p>
              </motion.div>
            </div>

            {/* Creator Credit */}
            <div className="text-center pt-6 border-t border-border/50">
              <p className="text-muted-foreground mb-2">
                Built for builders, professionals, and creators
              </p>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="inline-block"
              >
                <p className="text-foreground font-bold text-lg">
                  Crafted by{" "}
                  <a
                    href="https://www.linkedin.com/in/siddhu-singh"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-gradient-to-r from-primary via-primary/80 to-primary/60 bg-clip-text text-transparent hover:underline transition-all"
                  >
                    Siddhu Singh
                  </a>
                </p>
              </motion.div>

              {/* Contact Buttons */}
              <div className="flex items-center justify-center gap-3 mt-4">
                <motion.a
                  href="https://www.linkedin.com/in/siddhu-singh"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center justify-center h-9 w-9 rounded-full bg-primary/10 hover:bg-primary/20 border border-primary/20 hover:border-primary/40 transition-all"
                  aria-label="LinkedIn Profile"
                >
                  <Linkedin className="h-4 w-4 text-primary" />
                </motion.a>
                <motion.a
                  href="mailto:siddhu3116@gmail.com"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center justify-center h-9 w-9 rounded-full bg-primary/10 hover:bg-primary/20 border border-primary/20 hover:border-primary/40 transition-all"
                  aria-label="Send Email"
                >
                  <Mail className="h-4 w-4 text-primary" />
                </motion.a>
              </div>

              <p className="text-sm text-muted-foreground mt-4">
                PostCraft — Make every post count. ✨
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
