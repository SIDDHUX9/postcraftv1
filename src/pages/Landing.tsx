import { motion } from "framer-motion";
import { Check, Sparkles, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PostGenerator } from "@/components/PostGenerator";
import { useState } from "react";

export default function Landing() {
  const [showGenerator, setShowGenerator] = useState(false);

  const scrollToGenerator = () => {
    setShowGenerator(true);
    setTimeout(() => {
      document.getElementById("generator")?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 py-24 sm:py-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <div className="flex justify-center mb-6">
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium"
              >
                <Sparkles className="h-4 w-4" />
                PostCraft
              </motion.div>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-foreground mb-6 leading-tight">
              Write LinkedIn posts that
              <br />
              <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                actually look professional
              </span>
            </h1>

            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
              AI-powered LinkedIn post generator with perfect Unicode
              formatting — copy, paste, and publish without losing style.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                onClick={scrollToGenerator}
                size="lg"
                className="text-lg px-8 py-6 bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                <Sparkles className="mr-2 h-5 w-5" />
                Generate Post
              </Button>
              <Button
                onClick={scrollToGenerator}
                size="lg"
                variant="outline"
                className="text-lg px-8 py-6"
              >
                Try Free
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              LinkedIn AI posts usually break when you paste them
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {[
              "Markdown doesn't survive copy-paste",
              "Formatting gets destroyed",
              "Emojis look spammy",
              "Posts feel generic",
            ].map((problem, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="bg-card border border-destructive/50 rounded-lg p-6 text-center"
              >
                <div className="text-destructive text-4xl mb-3">✗</div>
                <p className="text-foreground font-medium">{problem}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <p className="text-2xl font-bold text-primary">PostCraft fixes all of that.</p>
          </motion.div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              How It Works
            </h2>
            <p className="text-xl text-muted-foreground">Simple. Clean. Effective.</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {[
              { num: "1", text: "Enter your details" },
              { num: "2", text: "Choose tone & post type" },
              { num: "3", text: "Get a perfectly formatted LinkedIn post" },
              { num: "4", text: "Copy → Paste → Post" },
            ].map((step, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  {step.num}
                </div>
                <p className="text-foreground font-medium">{step.text}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <p className="text-lg text-muted-foreground">No edits. No cleanup.</p>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              What makes PostCraft different?
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {[
              "AI-powered content generation",
              "Unicode bold, italic & strikethrough",
              "Adjustable word limit (50-500 words)",
              "Multiple formatting styles",
              "3 unique variants per generation",
              "Copy-paste that actually works",
            ].map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="bg-card border border-border rounded-lg p-6 flex items-start gap-4"
              >
                <Check className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                <p className="text-foreground font-medium">{feature}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <p className="text-lg text-muted-foreground italic">
              Powered by GPT-4, optimized for LinkedIn.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Example Output Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Example Output
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="bg-card border border-border rounded-lg p-8"
          >
            <pre className="whitespace-pre-wrap font-sans text-foreground leading-relaxed text-lg">
{`🚀 𝗝𝘂𝘀𝘁 𝘀𝗵𝗶𝗽𝗽𝗲𝗱 𝗮 𝗻𝗲𝘄 𝗽𝗿𝗼𝗷𝗲𝗰𝘁

Spent the last few weeks building something I'm proud of.

𝗪𝗵𝗮𝘁 𝘄𝗲 𝗯𝘂𝗶𝗹𝘁:
✔️ Clean, 𝘪𝘯𝘵𝘶𝘪𝘵𝘪𝘷𝘦 UI
✔️ Real-world use case
✔️ Scalable architecture

Grateful for the learnings 🙌
Always open to feedback 🤝`}
            </pre>
            <p className="text-xs text-center text-muted-foreground mt-4">
              Example showing 𝗕𝗼𝗹𝗱 and 𝘐𝘵𝘢𝘭𝘪𝘤 Unicode formatting
            </p>
          </motion.div>
        </div>
      </section>

      {/* Generator Section */}
      {showGenerator && (
        <section id="generator" className="py-20 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
                Generate Your Post
              </h2>
              <p className="text-xl text-muted-foreground">
                Create a professional LinkedIn post in seconds
              </p>
            </motion.div>
            <PostGenerator />
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-b from-primary/5 to-transparent">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-6">
              Stop fixing AI posts.
              <br />
              Start posting confidently.
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Generate your LinkedIn post now — free.
            </p>
            <Button
              onClick={scrollToGenerator}
              size="lg"
              className="text-lg px-10 py-6 bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              <Sparkles className="mr-2 h-5 w-5" />
              Get Started
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-border">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-muted-foreground mb-2">
            Built for builders, professionals, and creators.
          </p>
          <p className="text-foreground font-semibold">
            PostCraft — make every post count.
          </p>
        </div>
      </footer>
    </div>
  );
}
