import { useState } from "react";
import { motion } from "framer-motion";
import {
  AlertCircle,
  Check,
  ClipboardCheck,
  Clock,
  Copy,
  Hash,
  Image,
  Lightbulb,
  Sparkles,
  TrendingUp,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Separator } from "@/components/ui/separator";
import { type PostGenerationOptions } from "@/lib/unicode";
import { generateMultipleVariantsWithInsights, type PostWithInsights } from "@/lib/ai";

const getPlaceholderByPostType = (postType: string): string => {
  const placeholders: Record<string, string> = {
    achievement: "📌 Example: 'Just completed my AWS Solutions Architect certification after 3 months of preparation. Scored 920/1000.'\n\n💡 Include: What you achieved, key metrics, lessons learned, and challenges.",
    event: "📌 Example: 'Attended Google I/O 2024. Key takeaways: Gemini API features, Android 15 updates.'\n\n💡 Include: Event name, key learnings, and networking highlights.",
    project: "📌 Example: 'Built an AI-powered task manager using Next.js and Supabase. 1000+ users in first week.'\n\n💡 Include: Project name, tech stack, and measurable impact.",
    learning: "📌 Example: 'Spent 30 days learning Rust. Key insights: ownership model is brilliant, performance gains are real.'\n\n💡 Include: Topic, duration, and practical applications.",
    hackathon: "📌 Example: 'Won 1st place at ETHGlobal with our DeFi lending platform. Built in 36 hours.'\n\n💡 Include: Name, placement, tech stack, and innovation highlights.",
    journey: "📌 Example: 'From bootcamp to Senior Engineer in 18 months. Applied to 200+ companies.'\n\n💡 Include: Timeline, key milestones, and advice for others."
  };

  return placeholders[postType] || placeholders.achievement;
};

export function PostGenerator() {
  const [formData, setFormData] = useState<PostGenerationOptions>({
    postType: "achievement",
    tone: "professional",
    keyDetails: "",
    wordLimit: 150,
    eventName: "",
    date: "",
    tags: "",
    cta: "feedback",
  });

  const [generatedPosts, setGeneratedPosts] = useState<PostWithInsights[]>([]);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!formData.keyDetails.trim()) return;

    setIsGenerating(true);
    setError(null);

    try {
      const posts = await generateMultipleVariantsWithInsights(formData, 3);
      setGeneratedPosts(posts);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to generate post');
      console.error('Generation error:', err);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopy = (content: string, index: number) => {
    navigator.clipboard.writeText(content);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const fieldGroupClass = "rounded-2xl border border-border/10 bg-background/5 p-5";

  return (
    <div className="w-full max-w-7xl mx-auto grid lg:grid-cols-12 gap-8 lg:gap-10">
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start"
      >
        <div className="glass-card p-6 lg:p-8 space-y-8">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-[10px] font-black uppercase tracking-widest text-primary">
                <Zap className="h-3 w-3 fill-primary" />
                Input Protocol
            </div>
            <h2 className="text-3xl font-black tracking-tight text-foreground">Brief Constructor</h2>
            <p className="text-sm text-muted-foreground leading-relaxed font-medium">
              Define the core parameters of your narrative. Our AI protocol will generate three optimized variants with strategic insights.
            </p>
          </div>

          {error && (
            <Alert variant="destructive" className="bg-destructive/10 border-destructive/20 rounded-xl">
              <AlertCircle className="h-4 w-4 text-destructive" />
              <AlertDescription className="text-destructive font-bold text-xs uppercase tracking-tight">{error}</AlertDescription>
            </Alert>
          )}

          <div className="grid grid-cols-3 gap-3">
            {[
              { label: "Pipeline", value: "3 Variants" },
              { label: "Complexity", value: `${formData.wordLimit} W` },
              { label: "Vector", value: formData.tone },
            ].map((item) => (
              <div key={item.label} className="rounded-xl border border-border/10 bg-secondary/20 px-3 py-3">
                <p className="text-[9px] font-black uppercase tracking-widest text-muted-foreground mb-1">{item.label}</p>
                <p className="text-xs font-bold text-foreground truncate uppercase">{item.value}</p>
              </div>
            ))}
          </div>

          <div className="space-y-5">
            <div className={fieldGroupClass}>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="postType" className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Type</Label>
                  <Select
                    value={formData.postType}
                    onValueChange={(value) =>
                      setFormData({
                        ...formData,
                        postType: value as PostGenerationOptions["postType"],
                      })
                    }
                  >
                    <SelectTrigger id="postType" className="w-full bg-background/50 border-border/10 rounded-xl font-bold text-xs uppercase tracking-tight">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="rounded-xl border-border/10 bg-card/95 backdrop-blur-xl">
                      <SelectItem value="achievement">Achievement</SelectItem>
                      <SelectItem value="event">Event</SelectItem>
                      <SelectItem value="project">Launch</SelectItem>
                      <SelectItem value="learning">Learning</SelectItem>
                      <SelectItem value="hackathon">Hackathon</SelectItem>
                      <SelectItem value="journey">Journey</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="tone" className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Tone</Label>
                  <Select
                    value={formData.tone}
                    onValueChange={(value) =>
                      setFormData({
                        ...formData,
                        tone: value as PostGenerationOptions["tone"],
                      })
                    }
                  >
                    <SelectTrigger id="tone" className="w-full bg-background/50 border-border/10 rounded-xl font-bold text-xs uppercase tracking-tight">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="rounded-xl border-border/10 bg-card/95 backdrop-blur-xl">
                      <SelectItem value="professional">Professional</SelectItem>
                      <SelectItem value="calm">Calm</SelectItem>
                      <SelectItem value="storytelling">Narrative</SelectItem>
                      <SelectItem value="builder">Builder</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            <div className={fieldGroupClass}>
              <div className="space-y-2">
                <Label htmlFor="keyDetails" className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Contextual Data *</Label>
                <Textarea
                  id="keyDetails"
                  placeholder={getPlaceholderByPostType(formData.postType)}
                  value={formData.keyDetails}
                  onChange={(e) => setFormData({ ...formData, keyDetails: e.target.value })}
                  className="min-h-[200px] bg-background/50 border-border/10 rounded-xl resize-none text-[15px] leading-relaxed focus:border-primary/30"
                />
              </div>
            </div>

            <div className={fieldGroupClass}>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                    <Label htmlFor="wordLimit" className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                        Complexity Limit
                    </Label>
                    <span className="text-[10px] font-black text-primary font-mono">{formData.wordLimit} WORDS</span>
                </div>
                <Slider
                  id="wordLimit"
                  min={50}
                  max={500}
                  step={25}
                  value={[formData.wordLimit]}
                  onValueChange={([value]) => setFormData({ ...formData, wordLimit: value })}
                  className="py-2"
                />
              </div>
            </div>

            <div className={fieldGroupClass}>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="eventName" className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Entity</Label>
                  <Input
                    id="eventName"
                    placeholder="Project / Event"
                    value={formData.eventName}
                    onChange={(e) => setFormData({ ...formData, eventName: e.target.value })}
                    className="bg-background/50 border-border/10 rounded-xl font-bold text-xs"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="date" className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Timestamp</Label>
                  <Input
                    id="date"
                    placeholder="Q1 2026"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="bg-background/50 border-border/10 rounded-xl font-bold text-xs"
                  />
                </div>
              </div>
            </div>

            <Button
              onClick={handleGenerate}
              disabled={!formData.keyDetails.trim() || isGenerating}
              className="w-full h-14 bg-primary hover:bg-primary/90 text-primary-foreground font-black uppercase tracking-widest text-sm shadow-xl shadow-primary/20 rounded-xl transition-all active:scale-[0.98]"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="mr-3 h-5 w-5 animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  <Sparkles className="mr-3 h-5 w-5" />
                  Execute Generation
                </>
              )}
            </Button>

            <p className="text-[10px] font-black text-muted-foreground/50 text-center uppercase tracking-widest">
                AI Protocol Engine v1.0.42
            </p>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="lg:col-span-7"
      >
        {generatedPosts.length === 0 ? (
          <div className="glass-card min-h-[700px] flex flex-col items-center justify-center p-10 text-center">
            <div className="h-20 w-20 rounded-3xl bg-primary/10 text-primary flex items-center justify-center mb-8 animate-pulse">
              <ClipboardCheck className="h-10 w-10" />
            </div>
            <h3 className="text-3xl font-black tracking-tight text-foreground mb-4">Output Terminal Pending</h3>
            <p className="text-muted-foreground leading-relaxed font-medium max-w-md mx-auto mb-10">
              Awaiting transmission. Complete the constructor to initialize narrative variants and engagement optimization.
            </p>
            <div className="grid gap-4 w-full max-w-lg">
              {[
                "Three High-Fidelity Variants",
                "Strategic Reach Optimization",
                "Human-Centric Formatting",
              ].map((point) => (
                <div key={point} className="flex items-center gap-4 rounded-2xl border border-border/10 bg-background/20 p-5 group hover:bg-primary/5 hover:border-primary/20 transition-all">
                  <div className="h-10 w-10 shrink-0 rounded-xl bg-secondary flex items-center justify-center text-primary font-black font-mono text-xs">
                     √
                  </div>
                  <p className="text-sm font-black uppercase tracking-widest text-foreground/80 text-left">{point}</p>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <Tabs defaultValue="0" className="w-full">
            <TabsList className="grid w-full grid-cols-3 h-16 bg-background/20 border border-border/10 p-1 rounded-2xl">
              {generatedPosts.map((_, idx) => (
                <TabsTrigger 
                    key={idx} 
                    value={idx.toString()} 
                    className="rounded-xl data-[state=active]:bg-primary data-[state=active]:text-primary-foreground font-black uppercase tracking-widest text-[10px]"
                >
                  Variant 0{idx + 1}
                </TabsTrigger>
              ))}
            </TabsList>

            {generatedPosts.map((post, idx) => (
              <TabsContent key={idx} value={idx.toString()} className="mt-6 space-y-6">
                <div className="glass-card overflow-hidden">
                  <div className="flex items-center justify-between p-6 border-b border-border/10 bg-primary/5">
                    <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded-lg bg-primary/20 flex items-center justify-center text-primary">
                             <Sparkles className="h-4 w-4" />
                        </div>
                        <h3 className="text-sm font-black uppercase tracking-widest text-foreground">Output Content</h3>
                    </div>
                    <Button
                      onClick={() => handleCopy(post.content, idx)}
                      variant="outline"
                      size="sm"
                      className="h-10 px-6 rounded-xl border-border/10 bg-background/50 font-black uppercase tracking-widest text-[10px] hover:bg-primary hover:text-primary-foreground transition-all"
                    >
                      {copiedIndex === idx ? (
                        <>
                          <Check className="h-3.5 w-3.5 mr-2" />
                          Synchronized
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5 mr-2" />
                          Copy Asset
                        </>
                      )}
                    </Button>
                  </div>

                  <div className="p-8 sm:p-10">
                    <div className="bg-background/40 border border-border/10 rounded-2xl p-8 shadow-inner">
                      <pre className="whitespace-pre-wrap text-[16px] text-foreground leading-relaxed font-sans font-medium selection:bg-primary/30">
                        {post.content}
                      </pre>
                    </div>
                    <p className="mt-6 text-[10px] font-black uppercase tracking-widest text-muted-foreground/60 text-center">
                       Formatted for high-impact LinkedIn reach
                    </p>
                  </div>
                </div>

                <div className="glass-card overflow-hidden">
                  <div className="p-6 border-b border-border/10 bg-secondary/30">
                    <h3 className="text-sm font-black uppercase tracking-widest text-foreground flex items-center gap-3">
                      <TrendingUp className="h-5 w-5 text-primary" />
                      Optimization Strategy
                    </h3>
                  </div>
                  <CardContent className="p-8 space-y-8">
                    {post.insights && (
                      <>
                        <div className="grid sm:grid-cols-2 gap-6">
                          <div className="rounded-2xl border border-border/10 bg-background/30 p-6 group hover:border-primary/20 transition-colors">
                            <div className="flex items-center gap-3 mb-4">
                              <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                                <Clock className="h-5 w-5" />
                              </div>
                              <h4 className="text-[11px] font-black uppercase tracking-widest text-foreground">Peak Engagement</h4>
                            </div>
                            <div className="space-y-2">
                                {post.insights.bestPostingTimes?.map((time, i) => (
                                    <div key={i} className="flex items-center gap-3">
                                        <div className="h-1 w-3 rounded-full bg-primary/40" />
                                        <p className="text-sm font-bold text-muted-foreground">{time}</p>
                                    </div>
                                ))}
                            </div>
                          </div>

                          <div className="rounded-2xl border border-border/10 bg-background/30 p-6 group hover:border-primary/20 transition-colors">
                            <div className="flex items-center gap-3 mb-4">
                              <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                                <Image className="h-5 w-5" />
                              </div>
                              <h4 className="text-[11px] font-black uppercase tracking-widest text-foreground">Visual Asset</h4>
                            </div>
                            <p className="text-sm font-bold text-muted-foreground leading-relaxed">{post.insights.imageRecommendation}</p>
                          </div>
                        </div>

                        <div className="p-6 rounded-2xl border border-border/10 bg-background/30 group hover:border-primary/20 transition-colors">
                          <div className="flex items-center gap-3 mb-4">
                            <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                              <Hash className="h-5 w-5" />
                            </div>
                            <h4 className="text-[11px] font-black uppercase tracking-widest text-foreground">Network Tags</h4>
                          </div>
                          <p className="text-sm font-bold text-muted-foreground leading-relaxed">{post.insights.hashtagStrategy}</p>
                        </div>

                        <div className="p-6 rounded-2xl border border-border/10 bg-background/30 group hover:border-primary/20 transition-colors">
                          <div className="flex items-center gap-3 mb-4">
                            <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                              <Lightbulb className="h-5 w-5" />
                            </div>
                            <h4 className="text-[11px] font-black uppercase tracking-widest text-foreground">Execution Insights</h4>
                          </div>
                          <div className="space-y-3">
                            {post.insights.engagementTips?.map((tip, i) => (
                                <div key={i} className="flex items-start gap-4">
                                     <div className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                                     <p className="text-sm font-bold text-muted-foreground leading-relaxed">{tip}</p>
                                </div>
                            ))}
                          </div>
                        </div>

                        <div className="rounded-2xl bg-primary/5 border border-primary/20 p-6 flex items-center justify-between group">
                          <div>
                               <p className="text-[10px] font-black uppercase tracking-widest text-primary mb-1">Reach Probability</p>
                               <p className="text-lg font-black text-foreground tracking-tight">{post.insights.estimatedReach}</p>
                          </div>
                          <div className="h-14 w-14 rounded-2xl bg-primary flex items-center justify-center text-primary-foreground shadow-lg shadow-primary/20 group-hover:scale-110 transition-transform">
                               <TrendingUp className="h-8 w-8" />
                          </div>
                        </div>
                      </>
                    )}
                  </CardContent>
                </div>
              </TabsContent>
            ))}
          </Tabs>
        )}
      </motion.div>
    </div>
  );
}

