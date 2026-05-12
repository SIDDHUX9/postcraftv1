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
  Loader2,
  Cpu,
  Terminal,
  Linkedin,
  Twitter,
  Instagram,
  Facebook,
  Youtube,
  MessageCircle,
  ChevronRight,
  Share2,
  MessagesSquare,
  Send,
  Ghost,
  Camera,
  Github,
  FileText,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Slider } from "@/components/ui/slider";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { type PostGenerationOptions } from "@/lib/unicode";
import { type PostWithInsights } from "@/lib/ai";

type Platform = 
  | "linkedin" | "twitter" | "instagram" | "facebook" 
  | "youtube" | "tiktok" | "threads" | "whatsapp" 
  | "discord" | "telegram" | "reddit" | "pinterest" 
  | "snapchat" | "github" | "medium";

const PLATFORMS: { id: Platform; name: string; icon: any; color: string; bgColor?: string }[] = [
  { id: "linkedin", name: "LinkedIn", icon: Linkedin, color: "text-[#0A66C2]" },
  { id: "twitter", name: "X / Twitter", icon: Twitter, color: "text-black", bgColor: "bg-white" },
  { id: "instagram", name: "Instagram", icon: Instagram, color: "text-[#E4405F]" },
  { id: "facebook", name: "Facebook", icon: Facebook, color: "text-[#1877F2]" },
  { id: "youtube", name: "YouTube", icon: Youtube, color: "text-[#FF0000]" },
  { id: "tiktok", name: "TikTok", icon: Share2, color: "text-[#EE1D52]" },
  { id: "threads", name: "Threads", icon: MessageCircle, color: "text-white" },
  { id: "whatsapp", name: "WhatsApp", icon: MessageCircle, color: "text-[#25D366]" },
  { id: "discord", name: "Discord", icon: MessagesSquare, color: "text-[#5865F2]" },
  { id: "telegram", name: "Telegram", icon: Send, color: "text-[#26A5E4]" },
  { id: "reddit", name: "Reddit", icon: Hash, color: "text-[#FF4500]" },
  { id: "pinterest", name: "Pinterest", icon: Camera, color: "text-[#E60023]" },
  { id: "snapchat", name: "Snapchat", icon: Ghost, color: "text-[#FFFC00]" },
  { id: "github", name: "GitHub", icon: Github, color: "text-black", bgColor: "bg-white" },
  { id: "medium", name: "Medium", icon: FileText, color: "text-black", bgColor: "bg-white" },
];

export function PostGenerator() {
  const [platform, setPlatform] = useState<Platform>("linkedin");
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

    // MOCK DATA BASED ON PLATFORM
    setTimeout(() => {
      const mocks: Record<string, PostWithInsights[]> = {
        default: [
          {
            content: `**🚀 Scaling Narratives on the Global Attention Economy [${platform.toUpperCase()}]**\n\nContent isn't just text—it's infrastructure. In the digital age, your voice is your most valuable asset.\n\n➜ **Strategy:** Modular writing for maximum reach.\n➜ **Precision:** Data-driven hooks that convert.\n➜ **Scale:** Deploy across 15+ ecosystems simultaneously.\n\nHow are you architecting your presence? #PostCraft #DigitalLeadership`,
            insights: {
              bestPostingTimes: ['🕐 Tuesday, 8 AM'],
              imageRecommendation: '🖼️ High-contrast professional headshot or technical diagram.',
              engagementTips: ['💬 Reply to top comments within 30 mins.'],
              hashtagStrategy: `🏷️ #${platform}Growth #SocialGraph`,
              estimatedReach: '📈 4.5x Benchmark'
            }
          }
        ],
      };
      
      setGeneratedPosts(mocks.default);
      setIsGenerating(false);
    }, 2000);
  };

  const handleCopy = (content: string, index: number) => {
    navigator.clipboard.writeText(content);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="w-full max-w-[95%] mx-auto grid lg:grid-cols-12 gap-px bg-border/10 border border-border/10">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="lg:col-span-5 bg-card text-card-foreground p-10 lg:p-14"
      >
        <div className="space-y-10">
          <div className="space-y-6">
            <div className="mono text-[10px] text-accent flex items-center gap-3 font-bold tracking-[0.3em]">
                <Terminal className="h-4 w-4" />
                CONSTRUCTOR // SYS-01
            </div>
            <h2 className="text-5xl font-serif italic tracking-tight text-foreground leading-none">Brief <br /> Constructor.</h2>
            <p className="mono text-[10px] text-muted-foreground leading-relaxed uppercase tracking-widest">
              Select ecosystem and define narrative parameters.
            </p>
          </div>

          {/* Platform Selector */}
          <div className="grid grid-cols-5 gap-px bg-border/10 border border-border/10">
            {PLATFORMS.map((p) => (
              <button
                key={p.id}
                onClick={() => setPlatform(p.id)}
                className={`flex flex-col items-center justify-center p-4 gap-2 transition-all ${
                  platform === p.id 
                    ? "bg-accent text-accent-foreground" 
                    : p.bgColor ? "bg-white" : "bg-background hover:bg-muted/5"
                }`}
              >
                <p.icon className={`h-4 w-4 ${platform === p.id ? "text-accent-foreground" : p.color}`} />
                <span className={`mono text-[6px] font-bold tracking-widest truncate w-full text-center ${p.bgColor && platform !== p.id ? "text-black/60" : ""}`}>
                    {p.name.toUpperCase()}
                </span>
              </button>
            ))}
          </div>

          <div className="space-y-px bg-border/10 border border-border/10">
            <div className="bg-background/5 p-6 space-y-8">
              <div className="grid grid-cols-2 gap-8">
                <div className="space-y-4">
                  <Label className="mono text-[10px] text-muted-foreground font-bold tracking-widest">CORE TYPE</Label>
                  <Select
                    value={formData.postType}
                    onValueChange={(v) => setFormData({ ...formData, postType: v as any })}
                  >
                    <SelectTrigger className="rounded-none border-border/10 bg-background h-12 mono text-[10px]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="rounded-none bg-card border-border/10">
                      <SelectItem value="achievement">ACHIEVEMENT</SelectItem>
                      <SelectItem value="project">LAUNCH</SelectItem>
                      <SelectItem value="learning">INSIGHT</SelectItem>
                      <SelectItem value="journey">STORY</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-4">
                  <Label className="mono text-[10px] text-muted-foreground font-bold tracking-widest">TONE VECTOR</Label>
                  <Select
                    value={formData.tone}
                    onValueChange={(v) => setFormData({ ...formData, tone: v as any })}
                  >
                    <SelectTrigger className="rounded-none border-border/10 bg-background h-12 mono text-[10px]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="rounded-none bg-card border-border/10">
                      <SelectItem value="professional">PROFESSIONAL</SelectItem>
                      <SelectItem value="builder">BUILDER</SelectItem>
                      <SelectItem value="storytelling">NARRATIVE</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-4">
                <Label className="mono text-[10px] text-muted-foreground font-bold tracking-widest">CONTEXT DATA</Label>
                <Textarea
                  placeholder="Input raw context, metrics, and key messages..."
                  value={formData.keyDetails}
                  onChange={(e) => setFormData({ ...formData, keyDetails: e.target.value })}
                  className="min-h-[200px] bg-background border-border/10 rounded-none resize-none text-sm focus:border-accent/30"
                />
              </div>

              <div className="space-y-6">
                <div className="flex justify-between items-center">
                    <Label className="mono text-[10px] text-muted-foreground font-bold tracking-widest">COMPLEXITY DEPTH</Label>
                    <span className="mono text-[10px] text-accent font-bold">{formData.wordLimit} W</span>
                </div>
                <Slider
                  min={50}
                  max={500}
                  step={25}
                  value={[formData.wordLimit]}
                  onValueChange={([v]) => setFormData({ ...formData, wordLimit: v })}
                />
              </div>

              <Button
                onClick={handleGenerate}
                disabled={!formData.keyDetails.trim() || isGenerating}
                className="w-full h-20 bg-foreground text-background hover:bg-foreground/90 rounded-none mono text-sm font-bold tracking-[0.2em]"
              >
                {isGenerating ? (
                  <Loader2 className="mr-4 h-6 w-6 animate-spin" />
                ) : (
                  <>
                    <Cpu className="mr-4 h-6 w-6" />
                    EXECUTE GENERATION
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="lg:col-span-7 bg-background p-10 lg:p-14 border-l border-border/10"
      >
        {generatedPosts.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center">
            <div className="h-24 w-24 border border-accent/20 text-accent flex items-center justify-center mb-10 animate-pulse">
              <Zap className="h-10 w-10" />
            </div>
            <h3 className="text-4xl font-serif italic text-foreground mb-4">Transmission pending.</h3>
            <p className="mono text-[10px] text-muted-foreground tracking-widest uppercase">Awaiting signal from constructor.</p>
          </div>
        ) : (
          <Tabs defaultValue="0" className="w-full h-full flex flex-col">
            <TabsList className="grid w-full grid-cols-3 h-16 bg-card border border-border/10 p-px rounded-none">
              {generatedPosts.map((_, idx) => (
                <TabsTrigger 
                    key={idx} 
                    value={idx.toString()} 
                    className="rounded-none h-full data-[state=active]:bg-accent data-[state=active]:text-accent-foreground mono text-[10px] font-bold"
                >
                  VARIANT 0{idx + 1}
                </TabsTrigger>
              ))}
            </TabsList>

            {generatedPosts.map((post, idx) => (
              <TabsContent key={idx} value={idx.toString()} className="mt-10 space-y-10 flex-1">
                <div className="border border-border/10">
                  <div className="flex items-center justify-between p-6 border-b border-border/10 bg-card">
                    <div className="flex items-center gap-4">
                        <Sparkles className="h-5 w-5 text-accent" />
                        <h3 className="mono text-[10px] font-bold text-foreground tracking-widest">OUTPUT ASSET // {platform.toUpperCase()}</h3>
                    </div>
                    <Button
                      onClick={() => handleCopy(post.content, idx)}
                      variant="ghost"
                      className="h-10 px-6 rounded-none border border-border/10 mono text-[10px] hover:bg-foreground hover:text-background"
                    >
                      {copiedIndex === idx ? "SYNCED" : "COPY ASSET"}
                    </Button>
                  </div>

                  <div className="p-10">
                    <div className="bg-card/30 border border-border/5 p-10 relative">
                      <pre className="whitespace-pre-wrap text-lg text-foreground font-sans leading-relaxed">
                        {post.content}
                      </pre>
                    </div>
                  </div>
                </div>

                <div className="space-y-10">
                  <div className="flex items-center gap-6">
                    <TrendingUp className="h-5 w-5 text-accent" />
                    <h3 className="mono text-[10px] font-bold text-accent tracking-[0.4em]">STRATEGY // OPT-02</h3>
                    <div className="h-px bg-border/20 flex-1" />
                  </div>
                  
                  <div className="grid sm:grid-cols-2 gap-px bg-border/10 border border-border/10">
                    <div className="bg-card p-8">
                      <h4 className="mono text-[10px] text-muted-foreground mb-6 uppercase">Peak Windows</h4>
                      <div className="space-y-3">
                          {post.insights.bestPostingTimes?.map((time, i) => (
                              <p key={i} className="text-sm font-serif italic text-foreground">{time}</p>
                          ))}
                      </div>
                    </div>
                    <div className="bg-card p-8 border-l border-border/10">
                      <h4 className="mono text-[10px] text-muted-foreground mb-6 uppercase">Visual Vector</h4>
                      <p className="text-sm text-muted-foreground">{post.insights.imageRecommendation}</p>
                    </div>
                  </div>

                  <div className="bg-accent p-10 flex items-center justify-between">
                    <div>
                         <p className="mono text-[10px] text-accent-foreground/60 mb-2 uppercase">Reach Probability</p>
                         <p className="text-4xl font-serif italic text-accent-foreground">{post.insights.estimatedReach}</p>
                    </div>
                    <ChevronRight className="h-10 w-10 text-accent-foreground opacity-40" />
                  </div>
                </div>
              </TabsContent>
            ))}
          </Tabs>
        )}
      </motion.div>
    </div>
  );
}
