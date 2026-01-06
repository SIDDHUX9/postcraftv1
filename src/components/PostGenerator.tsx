import { useState } from "react";
import { motion } from "framer-motion";
import { Copy, Check, Sparkles, AlertCircle } from "lucide-react";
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
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { type PostGenerationOptions } from "@/lib/unicode";
import { generateMultipleVariants } from "@/lib/ai";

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

  const [generatedPosts, setGeneratedPosts] = useState<string[]>([]);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!formData.keyDetails.trim()) return;

    setIsGenerating(true);
    setError(null);

    try {
      const posts = await generateMultipleVariants(formData, 3);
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
    <div className="w-full max-w-7xl mx-auto px-4 py-12 grid lg:grid-cols-2 gap-8">
      {/* Form Section */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Card className="bg-card border-border">
          <CardContent className="p-6 space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-2">
                Generate Your Post
              </h2>
              <p className="text-muted-foreground text-sm">
                Fill in the details and AI will create a professional LinkedIn post
              </p>
            </div>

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
                  placeholder="Describe what you want to share... Be specific about achievements, learnings, or outcomes."
                  value={formData.keyDetails}
                  onChange={(e) =>
                    setFormData({ ...formData, keyDetails: e.target.value })
                  }
                  className="min-h-[120px] bg-background resize-none"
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
                    Generate Post with AI
                  </>
                )}
              </Button>

              <p className="text-xs text-muted-foreground text-center">
                Powered by AI (Llama 3.1 70B) • Analyzes & crafts posts • Unicode formatting
              </p>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Output Section */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        {generatedPosts.length === 0 ? (
          <Card className="bg-card border-border h-full flex items-center justify-center">
            <CardContent className="text-center p-12">
              <Sparkles className="h-16 w-16 text-muted-foreground mx-auto mb-4 opacity-50" />
              <h3 className="text-xl font-semibold text-foreground mb-2">
                Your AI-generated post will appear here
              </h3>
              <p className="text-muted-foreground text-sm">
                Fill in the form and click generate to create your LinkedIn post
              </p>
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
              <TabsContent key={idx} value={idx.toString()}>
                <Card className="bg-card border-border">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-semibold text-foreground">
                        AI Generated Post
                      </h3>
                      <Button
                        onClick={() => handleCopy(post, idx)}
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
                            Copy
                          </>
                        )}
                      </Button>
                    </div>
                    <div className="bg-background border border-border rounded-lg p-6">
                      <pre className="whitespace-pre-wrap font-sans text-foreground leading-relaxed">
                        {post}
                      </pre>
                    </div>
                    <p className="text-xs text-muted-foreground mt-4 text-center">
                      This post uses Unicode formatting (𝗕𝗼𝗹𝗱, 𝘐𝘵𝘢𝘭𝘪𝘤, s̸t̸r̸i̸k̸e̸) that works perfectly on LinkedIn
                    </p>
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
