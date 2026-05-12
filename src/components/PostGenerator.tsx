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
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Separator } from "@/components/ui/separator";
import { type PostGenerationOptions } from "@/lib/unicode";
import { generateMultipleVariantsWithInsights, type PostWithInsights } from "@/lib/ai";

const getPlaceholderByPostType = (postType: string): string => {
  const placeholders: Record<string, string> = {
    achievement: "📌 Example: 'Just completed my AWS Solutions Architect certification after 3 months of preparation. Scored 920/1000. Key topics that helped: VPC design, S3 security, Lambda optimization.'\n\n💡 Include: What you achieved, how long it took, key metrics/results, what you learned, challenges overcome.",
    event: "📌 Example: 'Attended Google I/O 2024 in Mountain View. Key takeaways: New Gemini API features, Android 15 updates, Firebase improvements. Met 50+ developers, attended 8 sessions.'\n\n💡 Include: Event name, location, key learnings, networking highlights, memorable moments, actionable insights.",
    project: "📌 Example: 'Built an AI-powered task manager using Next.js, OpenAI API, and Supabase. Features: smart scheduling, voice input, analytics dashboard. 1000+ users in first week, 4.8★ rating.'\n\n💡 Include: Project name, tech stack, key features, problem it solves, results/metrics, challenges faced, what's next.",
    learning: "📌 Example: 'Spent last 30 days learning Rust. Built a CLI tool for file encryption. Key insights: ownership model is brilliant, steep learning curve worth it, performance gains are real.'\n\n💡 Include: What you learned, duration, how you learned (course/book/project), key insights, practical applications, advice for others.",
    hackathon: "📌 Example: 'Won 1st place at ETHGlobal hackathon with our DeFi lending platform. Built in 36 hours using Solidity, React, and Hardhat. Prize: $10k + mentorship. Team of 4.'\n\n💡 Include: Hackathon name, what you built, tech stack, team size, placement/prize, time constraints, key innovations.",
    journey: "📌 Example: 'From bootcamp graduate to Senior Engineer at Microsoft in 18 months. Applied to 200+ companies, got 15 interviews, 3 offers. Key factors: consistent LeetCode practice, open source contributions, networking.'\n\n💡 Include: Starting point, current status, timeline, key milestones, numbers/metrics, lessons learned, advice for others."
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

  const fieldGroupClass = "rounded-2xl border border-border/70 bg-background/70 p-4";

  return (
    <div className="w-full max-w-7xl mx-auto grid lg:grid-cols-12 gap-6 lg:gap-8">
      <motion.div
        initial={{ opacity: 0, x: -24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        className="lg:col-span-5 lg:sticky lg:top-24 lg:self-start"
      >
        <Card className="border-border/70 bg-card/90 backdrop-blur-sm shadow-xl shadow-black/5 rounded-3xl">
          <CardContent className="p-6 sm:p-7 space-y-6">
            <div className="space-y-2">
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-primary/85">Brief Builder</p>
              <h2 className="text-2xl sm:text-3xl text-foreground">Shape Your Story</h2>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                Provide context once and get three polished variants with practical publishing guidance.
              </p>
            </div>

            {error && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
            <div className="grid grid-cols-3 gap-2">
              {[
                { label: "Variants", value: "3" },
                { label: "Word cap", value: `${formData.wordLimit}` },
                { label: "Tone", value: formData.tone },
              ].map((item) => (
                <div key={item.label} className="rounded-xl border border-border/70 bg-secondary/35 px-3 py-2">
                  <p className="text-[10px] uppercase tracking-[0.15em] text-muted-foreground">{item.label}</p>
                  <p className="text-sm font-semibold text-foreground truncate">{item.value}</p>
                </div>
              ))}
            </div>
            <div className="space-y-4">
              <div className={fieldGroupClass}>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label htmlFor="postType" className="text-foreground">Post Type</Label>
                    <Select
                      value={formData.postType}
                      onValueChange={(value) =>
                        setFormData({
                          ...formData,
                          postType: value as PostGenerationOptions["postType"],
                        })
                      }
                    >
                      <SelectTrigger id="postType" className="w-full bg-background/90 border-border/70">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="achievement">Achievement</SelectItem>
                        <SelectItem value="event">Event</SelectItem>
                        <SelectItem value="project">Project Launch</SelectItem>
                        <SelectItem value="learning">Learning</SelectItem>
                        <SelectItem value="hackathon">Hackathon</SelectItem>
                        <SelectItem value="journey">Personal Journey</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="tone" className="text-foreground">Tone</Label>
                    <Select
                      value={formData.tone}
                      onValueChange={(value) =>
                        setFormData({
                          ...formData,
                          tone: value as PostGenerationOptions["tone"],
                        })
                      }
                    >
                      <SelectTrigger id="tone" className="w-full bg-background/90 border-border/70">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="professional">Professional</SelectItem>
                        <SelectItem value="calm">Calm</SelectItem>
                        <SelectItem value="storytelling">Storytelling</SelectItem>
                        <SelectItem value="builder">Builder</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              <div className={fieldGroupClass}>
                <div className="space-y-1.5">
                  <Label htmlFor="keyDetails" className="text-foreground">Key Details *</Label>
                  <Textarea
                    id="keyDetails"
                    placeholder={getPlaceholderByPostType(formData.postType)}
                    value={formData.keyDetails}
                    onChange={(e) => setFormData({ ...formData, keyDetails: e.target.value })}
                    className="min-h-[210px] bg-background/90 border-border/70 resize-none leading-relaxed"
                  />
                </div>
              </div>

              <div className={fieldGroupClass}>
                <div className="space-y-2">
                  <Label htmlFor="wordLimit" className="text-foreground block">
                    Word Limit: {formData.wordLimit} words
                  </Label>
                  <Slider
                    id="wordLimit"
                    min={50}
                    max={500}
                    step={25}
                    value={[formData.wordLimit]}
                    onValueChange={([value]) => setFormData({ ...formData, wordLimit: value })}
                    className="py-2"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>50 words</span>
                    <span>500 words</span>
                  </div>
                </div>
              </div>

              <div className={fieldGroupClass}>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label htmlFor="eventName" className="text-foreground">Event Name (Optional)</Label>
                    <Input
                      id="eventName"
                      placeholder="TechCon 2026"
                      value={formData.eventName}
                      onChange={(e) => setFormData({ ...formData, eventName: e.target.value })}
                      className="bg-background/90 border-border/70"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="date" className="text-foreground">Date (Optional)</Label>
                    <Input
                      id="date"
                      placeholder="January 2026"
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      className="bg-background/90 border-border/70"
                    />
                  </div>
                </div>
              </div>

              <div className={fieldGroupClass}>
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <Label htmlFor="tags" className="text-foreground">Tags (Optional)</Label>
                    <Input
                      id="tags"
                      placeholder="tech, building, startup"
                      value={formData.tags}
                      onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                      className="bg-background/90 border-border/70"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="cta" className="text-foreground">Call to Action</Label>
                    <Select
                      value={formData.cta}
                      onValueChange={(value) =>
                        setFormData({
                          ...formData,
                          cta: value as PostGenerationOptions["cta"],
                        })
                      }
                    >
                      <SelectTrigger id="cta" className="w-full bg-background/90 border-border/70">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="feedback">Open to feedback</SelectItem>
                        <SelectItem value="connect">Let's connect</SelectItem>
                        <SelectItem value="hiring">We're hiring</SelectItem>
                        <SelectItem value="thoughts">Share thoughts</SelectItem>
                        <SelectItem value="none">None</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              <Button
                onClick={handleGenerate}
                disabled={!formData.keyDetails.trim() || isGenerating}
                className="w-full h-11 bg-primary hover:bg-primary/90 text-primary-foreground shadow-md shadow-primary/20"
              >
                {isGenerating ? (
                  <>
                    <Sparkles className="mr-2 h-5 w-5 animate-pulse" />
                    Generating with AI...
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-2 h-5 w-5" />
                    Generate Professional Variants
                  </>
                )}
              </Button>

              <p className="text-xs text-muted-foreground text-center">
                Powered by Puter.js AI with post-level publishing guidance.
              </p>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.55, ease: "easeOut", delay: 0.08 }}
        className="lg:col-span-7"
      >
        {generatedPosts.length === 0 ? (
          <Card className="border-border/70 bg-card/90 backdrop-blur-sm shadow-xl shadow-black/5 min-h-[680px] flex items-center justify-center rounded-3xl">
            <CardContent className="p-8 sm:p-10 max-w-xl">
              <div className="h-14 w-14 rounded-2xl bg-primary/12 text-primary flex items-center justify-center mb-5">
                <ClipboardCheck className="h-7 w-7" />
              </div>
              <h3 className="text-2xl text-foreground mb-3">Draft Workspace Ready</h3>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Generate to receive copy-ready variants and clear recommendations for timing, visuals,
                hashtag mix, and engagement quality.
              </p>
              <div className="space-y-3">
                {[
                  "Three distinct narrative angles",
                  "Professional writing optimized for LinkedIn clarity",
                  "Actionable publishing guidance for each draft",
                ].map((point) => (
                  <div key={point} className="flex items-start gap-3 rounded-lg border border-border/60 bg-secondary/40 p-3">
                    <div className="mt-0.5 h-2 w-2 rounded-full bg-primary" />
                    <p className="text-sm text-foreground/90">{point}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ) : (
          <Tabs defaultValue="0" className="w-full">
            <TabsList className="grid w-full grid-cols-3 h-auto bg-secondary/65 border border-border/60 p-1 rounded-xl">
              {generatedPosts.map((_, idx) => (
                <TabsTrigger key={idx} value={idx.toString()} className="py-2 rounded-lg data-[state=active]:bg-card">
                  Variant {idx + 1}
                </TabsTrigger>
              ))}
            </TabsList>

            {generatedPosts.map((post, idx) => (
              <TabsContent key={idx} value={idx.toString()} className="mt-4 space-y-4">
                <Card className="border-border/70 bg-card/90 shadow-md rounded-2xl">
                  <CardContent className="p-5 sm:p-6">
                    <div className="flex items-center justify-between mb-4 gap-3">
                      <h3 className="text-lg text-foreground flex items-center gap-2">
                        <Sparkles className="h-4 w-4 text-primary" />
                        AI Generated Post
                      </h3>
                      <Button
                        onClick={() => handleCopy(post.content, idx)}
                        variant="outline"
                        size="sm"
                        className="gap-2 border-border/70 bg-background/90"
                      >
                        {copiedIndex === idx ? (
                          <>
                            <Check className="h-4 w-4" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="h-4 w-4" />
                            Copy
                          </>
                        )}
                      </Button>
                    </div>

                    <div className="bg-background/90 border border-border/70 rounded-xl p-5 mb-3">
                      <pre className="whitespace-pre-wrap text-[15px] text-foreground leading-relaxed font-sans">
                        {post.content}
                      </pre>
                    </div>
                    <p className="text-xs text-muted-foreground text-center">
                      Unicode formatting (Bold, Italic) is supported on LinkedIn.
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-border/70 bg-card/90 shadow-md rounded-2xl">
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <TrendingUp className="h-5 w-5 text-primary" />
                      Engagement Optimization
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {post.insights && (
                      <>
                        <div className="grid sm:grid-cols-2 gap-4">
                          <div className="rounded-xl border border-border/65 bg-secondary/35 p-4">
                            <div className="flex items-center gap-2 mb-2">
                              <Clock className="h-4 w-4 text-primary" />
                              <h4 className="font-semibold text-foreground">Best Posting Times</h4>
                            </div>
                            <ul className="space-y-1 text-sm text-muted-foreground">
                              {post.insights.bestPostingTimes?.map((time, i) => (
                                <li key={i}>- {time}</li>
                              ))}
                            </ul>
                          </div>

                          <div className="rounded-xl border border-border/65 bg-secondary/35 p-4">
                            <div className="flex items-center gap-2 mb-2">
                              <Image className="h-4 w-4 text-primary" />
                              <h4 className="font-semibold text-foreground">Image Recommendation</h4>
                            </div>
                            <p className="text-sm text-muted-foreground">{post.insights.imageRecommendation}</p>
                          </div>
                        </div>

                        <Separator />

                        <div>
                          <div className="flex items-center gap-2 mb-2">
                            <Hash className="h-4 w-4 text-primary" />
                            <h4 className="font-semibold text-foreground">Hashtag Strategy</h4>
                          </div>
                          <p className="text-sm text-muted-foreground">{post.insights.hashtagStrategy}</p>
                        </div>

                        <Separator />

                        <div>
                          <div className="flex items-center gap-2 mb-2">
                            <Lightbulb className="h-4 w-4 text-primary" />
                            <h4 className="font-semibold text-foreground">Pro Tips for Maximum Reach</h4>
                          </div>
                          <ul className="space-y-1 text-sm text-muted-foreground">
                            {post.insights.engagementTips?.map((tip, i) => (
                              <li key={i}>- {tip}</li>
                            ))}
                          </ul>
                        </div>

                        <div className="rounded-xl bg-primary/10 border border-primary/25 px-4 py-3">
                          <p className="text-sm font-medium text-foreground">{post.insights.estimatedReach}</p>
                        </div>
                      </>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>
            ))}
          </Tabs>
        )}
      </motion.div>
    </div>
  );
}
