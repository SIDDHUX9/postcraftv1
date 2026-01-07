import { useState } from "react";
import { motion } from "framer-motion";
import { Copy, Check, Sparkles, AlertCircle, Clock, Image, TrendingUp, Hash, Lightbulb } from "lucide-react";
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

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-8 grid lg:grid-cols-2 gap-8">
      {/* Form Section */}
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="lg:sticky lg:top-24 lg:self-start"
      >
        <Card className="bg-card/50 backdrop-blur-sm border-2 shadow-xl hover:shadow-2xl transition-shadow duration-300">
          <CardContent className="p-6 sm:p-8 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">
                Generate Your Post
              </h2>
              <p className="text-muted-foreground">
                AI analyzes your content and creates optimized LinkedIn posts
              </p>
            </motion.div>

            {error && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="postType" className="text-foreground">
                    Post Type
                  </Label>
                  <Select
                    value={formData.postType}
                    onValueChange={(value) =>
                      setFormData({
                        ...formData,
                        postType: value as PostGenerationOptions["postType"],
                      })
                    }
                  >
                    <SelectTrigger id="postType" className="bg-background">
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

                <div>
                  <Label htmlFor="tone" className="text-foreground">
                    Tone
                  </Label>
                  <Select
                    value={formData.tone}
                    onValueChange={(value) =>
                      setFormData({
                        ...formData,
                        tone: value as PostGenerationOptions["tone"],
                      })
                    }
                  >
                    <SelectTrigger id="tone" className="bg-background">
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

              <div>
                <Label htmlFor="keyDetails" className="text-foreground">
                  Key Details *
                </Label>
                <Textarea
                  id="keyDetails"
                  placeholder={getPlaceholderByPostType(formData.postType)}
                  value={formData.keyDetails}
                  onChange={(e) =>
                    setFormData({ ...formData, keyDetails: e.target.value })
                  }
                  className="min-h-[180px] bg-background resize-none"
                />
              </div>

              <div>
                <Label htmlFor="wordLimit" className="text-foreground mb-2 block">
                  Word Limit: {formData.wordLimit} words
                </Label>
                <Slider
                  id="wordLimit"
                  min={50}
                  max={500}
                  step={25}
                  value={[formData.wordLimit]}
                  onValueChange={([value]) =>
                    setFormData({ ...formData, wordLimit: value })
                  }
                  className="py-4"
                />
                <div className="flex justify-between text-xs text-muted-foreground mt-1">
                  <span>50 words</span>
                  <span>500 words</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="eventName" className="text-foreground">
                    Event Name (Optional)
                  </Label>
                  <Input
                    id="eventName"
                    placeholder="TechCon 2026"
                    value={formData.eventName}
                    onChange={(e) =>
                      setFormData({ ...formData, eventName: e.target.value })
                    }
                    className="bg-background"
                  />
                </div>

                <div>
                  <Label htmlFor="date" className="text-foreground">
                    Date (Optional)
                  </Label>
                  <Input
                    id="date"
                    placeholder="January 2026"
                    value={formData.date}
                    onChange={(e) =>
                      setFormData({ ...formData, date: e.target.value })
                    }
                    className="bg-background"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="tags" className="text-foreground">
                  Tags (Optional)
                </Label>
                <Input
                  id="tags"
                  placeholder="tech, building, startup (comma-separated)"
                  value={formData.tags}
                  onChange={(e) =>
                    setFormData({ ...formData, tags: e.target.value })
                  }
                  className="bg-background"
                />
              </div>

              <div>
                <Label htmlFor="cta" className="text-foreground">
                  Call to Action
                </Label>
                <Select
                  value={formData.cta}
                  onValueChange={(value) =>
                    setFormData({
                      ...formData,
                      cta: value as PostGenerationOptions["cta"],
                    })
                  }
                >
                  <SelectTrigger id="cta" className="bg-background">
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

              <Button
                onClick={handleGenerate}
                disabled={!formData.keyDetails.trim() || isGenerating}
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                size="lg"
              >
                {isGenerating ? (
                  <>
                    <Sparkles className="mr-2 h-5 w-5 animate-pulse" />
                    Generating with AI...
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-2 h-5 w-5" />
                    Generate Best-in-Class Post
                  </>
                )}
              </Button>

              <p className="text-xs text-muted-foreground text-center">
                Powered by Groq AI (Llama 3.3 70B) • Optimized for maximum engagement
              </p>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Output Section */}
      <motion.div
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
      >
        {generatedPosts.length === 0 ? (
          <Card className="bg-card/50 backdrop-blur-sm border-2 shadow-xl h-full flex items-center justify-center">
            <CardContent className="text-center p-12">
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <motion.div
                  animate={{
                    rotate: [0, 10, -10, 0],
                    scale: [1, 1.1, 1]
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  <Sparkles className="h-16 w-16 text-primary mx-auto mb-4 opacity-60" />
                </motion.div>
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  Your AI-optimized posts will appear here
                </h3>
                <p className="text-muted-foreground">
                  Fill in the form and click generate to create 3 unique variants optimized for maximum reach
                </p>
              </motion.div>
            </CardContent>
          </Card>
        ) : (
          <Tabs defaultValue="0" className="w-full">
            <TabsList className="grid w-full grid-cols-3 bg-muted">
              {generatedPosts.map((_, idx) => (
                <TabsTrigger key={idx} value={idx.toString()}>
                  Variant {idx + 1}
                </TabsTrigger>
              ))}
            </TabsList>
            {generatedPosts.map((post, idx) => (
              <TabsContent key={idx} value={idx.toString()} className="space-y-4">
                <Card className="bg-card border-border">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-semibold text-foreground">
                        AI Generated Post
                      </h3>
                      <Button
                        onClick={() => handleCopy(post.content, idx)}
                        variant="outline"
                        size="sm"
                        className="gap-2"
                      >
                        {copiedIndex === idx ? (
                          <>
                            <Check className="h-4 w-4" />
                            Copied!
                          </>
                        ) : (
                          <>
                            <Copy className="h-4 w-4" />
                            Copy Post
                          </>
                        )}
                      </Button>
                    </div>
                    <div className="bg-background border border-border rounded-lg p-6 mb-4">
                      <pre className="whitespace-pre-wrap font-sans text-foreground leading-relaxed">
                        {post.content}
                      </pre>
                    </div>
                    <p className="text-xs text-muted-foreground text-center">
                      Unicode formatting (𝗕𝗼𝗹𝗱, 𝘐𝘵𝘢𝘭𝘪𝘤) works perfectly on LinkedIn
                    </p>
                  </CardContent>
                </Card>

                {/* Engagement Insights */}
                <Card className="bg-card border-border">
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <TrendingUp className="h-5 w-5 text-primary" />
                      Engagement Optimization
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {post.insights && (
                      <>
                        {/* Best Posting Times */}
                        <div>
                          <div className="flex items-center gap-2 mb-2">
                            <Clock className="h-4 w-4 text-primary" />
                            <h4 className="font-semibold text-foreground">Best Posting Times</h4>
                          </div>
                          <ul className="space-y-1 text-sm text-muted-foreground">
                            {post.insights.bestPostingTimes?.map((time, i) => (
                              <li key={i}>{time}</li>
                            ))}
                          </ul>
                        </div>

                        <Separator />

                        {/* Image Recommendation */}
                        <div>
                          <div className="flex items-center gap-2 mb-2">
                            <Image className="h-4 w-4 text-primary" />
                            <h4 className="font-semibold text-foreground">Image Recommendation</h4>
                          </div>
                          <p className="text-sm text-muted-foreground">{post.insights.imageRecommendation}</p>
                        </div>

                        <Separator />

                        {/* Hashtag Strategy */}
                        <div>
                          <div className="flex items-center gap-2 mb-2">
                            <Hash className="h-4 w-4 text-primary" />
                            <h4 className="font-semibold text-foreground">Hashtag Strategy</h4>
                          </div>
                          <p className="text-sm text-muted-foreground">{post.insights.hashtagStrategy}</p>
                        </div>

                        <Separator />

                        {/* Engagement Tips */}
                        <div>
                          <div className="flex items-center gap-2 mb-2">
                            <Lightbulb className="h-4 w-4 text-primary" />
                            <h4 className="font-semibold text-foreground">Pro Tips for Maximum Reach</h4>
                          </div>
                          <ul className="space-y-1 text-sm text-muted-foreground">
                            {post.insights.engagementTips?.map((tip, i) => (
                              <li key={i}>{tip}</li>
                            ))}
                          </ul>
                        </div>

                        <Separator />

                        {/* Estimated Reach */}
                        <div className="bg-primary/5 border border-primary/20 rounded-lg p-3">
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
