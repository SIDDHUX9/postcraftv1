import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Hash,
  Sparkles,
  TrendingUp,
  Zap,
  Loader2,
  Cpu,
  Terminal,
  Linkedin,
  Twitter,
  MessageCircle,
  ChevronRight,
  Send,
  Copy,
  Instagram,
  Facebook,
  FileText,
  Youtube,
  Github,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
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
import { type PostGenerationOptions, type PlatformType } from "@/lib/unicode";
import { type PostWithInsights, generateMultipleVariantsWithInsights } from "@/lib/ai";

type PlatformMeta = { id: PlatformType; name: string; icon: any; color: string; bgColor?: string };

const PLATFORMS: PlatformMeta[] = [
  { id: "linkedin", name: "LinkedIn", icon: Linkedin, color: "text-[#0A66C2]" },
  { id: "twitter", name: "X / Twitter", icon: Twitter, color: "text-foreground" },
  { id: "instagram", name: "Instagram", icon: Instagram, color: "text-[#E4405F]" },
  { id: "facebook", name: "Facebook", icon: Facebook, color: "text-[#1877F2]" },
  { id: "telegram", name: "Telegram", icon: Send, color: "text-[#26A5E4]" },
  { id: "threads", name: "Threads", icon: MessageCircle, color: "text-foreground" },
  { id: "reddit", name: "Reddit", icon: Hash, color: "text-[#FF4500]" },
  { id: "medium", name: "Medium", icon: FileText, color: "text-foreground" },
  { id: "youtube", name: "YouTube", icon: Youtube, color: "text-[#FF0000]" },
  { id: "github", name: "GitHub", icon: Github, color: "text-foreground" },
];

const TONE_OPTIONS: Record<PlatformType, { value: string; label: string }[]> = {
  linkedin: [
    { value: "professional", label: "PROFESSIONAL" },
    { value: "builder", label: "BUILDER" },
    { value: "storytelling", label: "NARRATIVE" },
    { value: "calm", label: "THOUGHTFUL" },
  ],
  twitter: [
    { value: "witty", label: "WITTY" },
    { value: "provocative", label: "PROVOCATIVE" },
    { value: "informative", label: "INFORMATIVE" },
    { value: "casual", label: "CASUAL" },
  ],
  telegram: [
    { value: "informative", label: "INFORMATIVE" },
    { value: "urgent", label: "URGENT" },
    { value: "casual", label: "CASUAL" },
    { value: "professional", label: "PROFESSIONAL" },
  ],
  threads: [
    { value: "casual", label: "CASUAL" },
    { value: "edgy", label: "EDGY" },
    { value: "wholesome", label: "WHOLESOME" },
    { value: "provocative", label: "PROVOCATIVE" },
  ],
  reddit: [
    { value: "helpful", label: "HELPFUL" },
    { value: "discussion", label: "DISCUSSION" },
    { value: "enthusiast", label: "ENTHUSIAST" },
    { value: "technical", label: "TECHNICAL" },
  ],
  instagram: [
    { value: "aesthetic", label: "AESTHETIC" },
    { value: "casual", label: "CASUAL" },
    { value: "inspirational", label: "INSPIRATIONAL" },
    { value: "funny", label: "FUNNY" },
  ],
  facebook: [
    { value: "friendly", label: "FRIENDLY" },
    { value: "professional", label: "PROFESSIONAL" },
    { value: "emotional", label: "EMOTIONAL" },
    { value: "informative", label: "INFORMATIVE" },
  ],
  medium: [
    { value: "authoritative", label: "AUTHORITATIVE" },
    { value: "conversational", label: "CONVERSATIONAL" },
    { value: "academic", label: "ACADEMIC" },
    { value: "witty", label: "WITTY" },
  ],
  youtube: [
    { value: "educational", label: "EDUCATIONAL" },
    { value: "energetic", label: "ENERGETIC" },
    { value: "authoritative", label: "AUTHORITATIVE" },
    { value: "casual", label: "CASUAL" },
  ],
  github: [
    { value: "technical", label: "TECHNICAL" },
    { value: "builder", label: "BUILDER" },
    { value: "professional", label: "PROFESSIONAL" },
    { value: "informative", label: "INFORMATIVE" },
  ],
};

function getDefaultFormData(platform: PlatformType): PostGenerationOptions {
  const base = { platform, keyDetails: "", tone: TONE_OPTIONS[platform][0].value, wordLimit: 150, tags: "" };
  switch (platform) {
    case "linkedin": return { ...base, wordLimit: 200, postType: "achievement", cta: "feedback", industry: "" };
    case "twitter": return { ...base, wordLimit: 280, threadMode: false, tweetStyle: "informative" };
    case "telegram": return { ...base, wordLimit: 150, channelName: "", channelType: "tech", includeLinks: false };
    case "threads": return { ...base, wordLimit: 500, engagementHook: "question" };
    case "reddit": return { ...base, wordLimit: 300, subreddit: "", postFormat: "discussion", flair: "" };
    case "instagram": return { ...base, wordLimit: 150, instaContentType: "post", instaAudience: "", instaHashtagCount: 20 };
    case "facebook": return { ...base, wordLimit: 200, fbPostType: "personal", fbFormat: "post" };
    case "medium": return { ...base, wordLimit: 500, mediumTitle: "", mediumPublication: "", mediumReadTime: 5, mediumStyle: "how-to" };
    case "youtube": return { ...base, wordLimit: 500, ytTitle: "", ytCategory: "tutorial", ytDescriptionType: "detailed" };
    case "github": return { ...base, wordLimit: 300, ghRepoName: "", ghUpdateType: "readme", ghTechnicalLevel: "mid" };
    default: return base;
  }
}

/* ─── Shared field styling ─── */
const selectCls = "rounded-none border-border/10 bg-background h-12 mono text-[10px]";
const selectContentCls = "rounded-none bg-card border-border/10";
const labelCls = "mono text-[10px] text-muted-foreground font-bold tracking-widest";
const inputCls = "rounded-none border-border/10 bg-background h-12 mono text-[11px] focus:border-accent/30";

/* ─── Platform-specific field renderers ─── */

function LinkedInFields({ formData, setField }: { formData: PostGenerationOptions; setField: (k: string, v: any) => void }) {
  return (
    <>
      <div className="grid grid-cols-2 gap-8">
        <div className="space-y-4">
          <Label className={labelCls}>POST TYPE</Label>
          <Select value={formData.postType || "achievement"} onValueChange={(v) => setField("postType", v)}>
            <SelectTrigger className={selectCls}><SelectValue /></SelectTrigger>
            <SelectContent className={selectContentCls}>
              <SelectItem value="achievement">ACHIEVEMENT</SelectItem>
              <SelectItem value="project">LAUNCH</SelectItem>
              <SelectItem value="learning">INSIGHT</SelectItem>
              <SelectItem value="journey">STORY</SelectItem>
              <SelectItem value="event">EVENT</SelectItem>
              <SelectItem value="hackathon">HACKATHON</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-4">
          <Label className={labelCls}>CTA STYLE</Label>
          <Select value={formData.cta || "feedback"} onValueChange={(v) => setField("cta", v)}>
            <SelectTrigger className={selectCls}><SelectValue /></SelectTrigger>
            <SelectContent className={selectContentCls}>
              <SelectItem value="feedback">ASK FEEDBACK</SelectItem>
              <SelectItem value="connect">CONNECT</SelectItem>
              <SelectItem value="hiring">HIRING</SelectItem>
              <SelectItem value="thoughts">SPARK DEBATE</SelectItem>
              <SelectItem value="none">NONE</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      <div className="space-y-4">
        <Label className={labelCls}>INDUSTRY</Label>
        <Input placeholder="e.g. AI/ML, FinTech, SaaS…" value={formData.industry || ""} onChange={(e) => setField("industry", e.target.value)} className={inputCls} />
      </div>
    </>
  );
}

function TwitterFields({ formData, setField }: { formData: PostGenerationOptions; setField: (k: string, v: any) => void }) {
  return (
    <>
      <div className="grid grid-cols-2 gap-8">
        <div className="space-y-4">
          <Label className={labelCls}>TWEET STYLE</Label>
          <Select value={formData.tweetStyle || "informative"} onValueChange={(v) => setField("tweetStyle", v)}>
            <SelectTrigger className={selectCls}><SelectValue /></SelectTrigger>
            <SelectContent className={selectContentCls}>
              <SelectItem value="hot-take">HOT TAKE 🔥</SelectItem>
              <SelectItem value="informative">INFORMATIVE</SelectItem>
              <SelectItem value="witty">WITTY</SelectItem>
              <SelectItem value="thread-story">THREAD STORY</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-4">
          <Label className={labelCls}>FORMAT</Label>
          <button
            onClick={() => setField("threadMode", !formData.threadMode)}
            className={`w-full h-12 border mono text-[10px] font-bold tracking-widest transition-all ${formData.threadMode ? "bg-accent text-accent-foreground border-accent" : "bg-background border-border/10 text-muted-foreground hover:border-accent/30"}`}
          >
            {formData.threadMode ? "🧵 THREAD MODE ON" : "SINGLE TWEET"}
          </button>
        </div>
      </div>
    </>
  );
}

function TelegramFields({ formData, setField }: { formData: PostGenerationOptions; setField: (k: string, v: any) => void }) {
  return (
    <>
      <div className="grid grid-cols-2 gap-8">
        <div className="space-y-4">
          <Label className={labelCls}>CHANNEL NAME</Label>
          <Input placeholder="@yourchannel" value={formData.channelName || ""} onChange={(e) => setField("channelName", e.target.value)} className={inputCls} />
        </div>
        <div className="space-y-4">
          <Label className={labelCls}>CHANNEL TYPE</Label>
          <Select value={formData.channelType || "tech"} onValueChange={(v) => setField("channelType", v)}>
            <SelectTrigger className={selectCls}><SelectValue /></SelectTrigger>
            <SelectContent className={selectContentCls}>
              <SelectItem value="tech">TECH</SelectItem>
              <SelectItem value="news">NEWS</SelectItem>
              <SelectItem value="educational">EDUCATIONAL</SelectItem>
              <SelectItem value="community">COMMUNITY</SelectItem>
              <SelectItem value="marketing">MARKETING</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      <div className="space-y-4">
        <button
          onClick={() => setField("includeLinks", !formData.includeLinks)}
          className={`w-full h-12 border mono text-[10px] font-bold tracking-widest transition-all ${formData.includeLinks ? "bg-accent text-accent-foreground border-accent" : "bg-background border-border/10 text-muted-foreground hover:border-accent/30"}`}
        >
          {formData.includeLinks ? "🔗 INCLUDE LINKS — ON" : "INCLUDE LINKS — OFF"}
        </button>
      </div>
    </>
  );
}

function ThreadsFields({ formData, setField }: { formData: PostGenerationOptions; setField: (k: string, v: any) => void }) {
  return (
    <div className="space-y-4">
      <Label className={labelCls}>ENGAGEMENT HOOK</Label>
      <Select value={formData.engagementHook || "question"} onValueChange={(v) => setField("engagementHook", v)}>
        <SelectTrigger className={selectCls}><SelectValue /></SelectTrigger>
        <SelectContent className={selectContentCls}>
          <SelectItem value="question">❓ QUESTION</SelectItem>
          <SelectItem value="hot-take">🔥 HOT TAKE</SelectItem>
          <SelectItem value="unpopular-opinion">🤔 UNPOPULAR OPINION</SelectItem>
          <SelectItem value="story-time">📖 STORY TIME</SelectItem>
          <SelectItem value="tip">💡 PRO TIP</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}

function RedditFields({ formData, setField }: { formData: PostGenerationOptions; setField: (k: string, v: any) => void }) {
  return (
    <>
      <div className="grid grid-cols-2 gap-8">
        <div className="space-y-4">
          <Label className={labelCls}>SUBREDDIT</Label>
          <Input placeholder="e.g. webdev, reactjs…" value={formData.subreddit || ""} onChange={(e) => setField("subreddit", e.target.value)} className={inputCls} />
        </div>
        <div className="space-y-4">
          <Label className={labelCls}>POST FORMAT</Label>
          <Select value={formData.postFormat || "discussion"} onValueChange={(v) => setField("postFormat", v)}>
            <SelectTrigger className={selectCls}><SelectValue /></SelectTrigger>
            <SelectContent className={selectContentCls}>
              <SelectItem value="discussion">DISCUSSION</SelectItem>
              <SelectItem value="question">QUESTION</SelectItem>
              <SelectItem value="guide">GUIDE / HOW-TO</SelectItem>
              <SelectItem value="showcase">SHOWCASE</SelectItem>
              <SelectItem value="announcement">ANNOUNCEMENT</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      <div className="space-y-4">
        <Label className={labelCls}>FLAIR</Label>
        <Input placeholder="e.g. Discussion, Help, Showcase…" value={formData.flair || ""} onChange={(e) => setField("flair", e.target.value)} className={inputCls} />
      </div>
    </>
  );
}

function InstagramFields({ formData, setField }: { formData: PostGenerationOptions; setField: (k: string, v: any) => void }) {
  return (
    <>
      <div className="grid grid-cols-2 gap-8">
        <div className="space-y-4">
          <Label className={labelCls}>CONTENT TYPE</Label>
          <Select value={formData.instaContentType || "post"} onValueChange={(v) => setField("instaContentType", v)}>
            <SelectTrigger className={selectCls}><SelectValue /></SelectTrigger>
            <SelectContent className={selectContentCls}>
              <SelectItem value="post">📸 FEED POST</SelectItem>
              <SelectItem value="reel">🎬 REEL</SelectItem>
              <SelectItem value="story">⏱️ STORY</SelectItem>
              <SelectItem value="carousel">📚 CAROUSEL</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-4">
          <Label className={labelCls}>HASHTAG COUNT</Label>
          <Select value={String(formData.instaHashtagCount || 20)} onValueChange={(v) => setField("instaHashtagCount", Number(v))}>
            <SelectTrigger className={selectCls}><SelectValue /></SelectTrigger>
            <SelectContent className={selectContentCls}>
              <SelectItem value="5">5 TAGS</SelectItem>
              <SelectItem value="10">10 TAGS</SelectItem>
              <SelectItem value="20">20 TAGS</SelectItem>
              <SelectItem value="30">30 TAGS (MAX)</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      <div className="space-y-4">
        <Label className={labelCls}>TARGET AUDIENCE</Label>
        <Input placeholder="e.g. Gen-Z, fitness enthusiasts, tech lovers…" value={formData.instaAudience || ""} onChange={(e) => setField("instaAudience", e.target.value)} className={inputCls} />
      </div>
    </>
  );
}

function FacebookFields({ formData, setField }: { formData: PostGenerationOptions; setField: (k: string, v: any) => void }) {
  return (
    <>
      <div className="grid grid-cols-2 gap-8">
        <div className="space-y-4">
          <Label className={labelCls}>PAGE TYPE</Label>
          <Select value={formData.fbPostType || "personal"} onValueChange={(v) => setField("fbPostType", v)}>
            <SelectTrigger className={selectCls}><SelectValue /></SelectTrigger>
            <SelectContent className={selectContentCls}>
              <SelectItem value="personal">👤 PERSONAL</SelectItem>
              <SelectItem value="business">🏢 BUSINESS</SelectItem>
              <SelectItem value="group">👥 GROUP</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-4">
          <Label className={labelCls}>FORMAT</Label>
          <Select value={formData.fbFormat || "post"} onValueChange={(v) => setField("fbFormat", v)}>
            <SelectTrigger className={selectCls}><SelectValue /></SelectTrigger>
            <SelectContent className={selectContentCls}>
              <SelectItem value="post">📝 POST</SelectItem>
              <SelectItem value="story">⏱️ STORY</SelectItem>
              <SelectItem value="reel">🎬 REEL</SelectItem>
              <SelectItem value="event">📅 EVENT</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </>
  );
}

function MediumFields({ formData, setField }: { formData: PostGenerationOptions; setField: (k: string, v: any) => void }) {
  return (
    <>
      <div className="space-y-4">
        <Label className={labelCls}>ARTICLE TITLE</Label>
        <Input placeholder="Leave empty for AI-generated title…" value={formData.mediumTitle || ""} onChange={(e) => setField("mediumTitle", e.target.value)} className={inputCls} />
      </div>
      <div className="grid grid-cols-2 gap-8">
        <div className="space-y-4">
          <Label className={labelCls}>WRITING STYLE</Label>
          <Select value={formData.mediumStyle || "how-to"} onValueChange={(v) => setField("mediumStyle", v)}>
            <SelectTrigger className={selectCls}><SelectValue /></SelectTrigger>
            <SelectContent className={selectContentCls}>
              <SelectItem value="technical">⚙️ TECHNICAL</SelectItem>
              <SelectItem value="opinion">💭 OPINION</SelectItem>
              <SelectItem value="how-to">📋 HOW-TO</SelectItem>
              <SelectItem value="storytelling">📖 STORYTELLING</SelectItem>
              <SelectItem value="listicle">📃 LISTICLE</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-4">
          <Label className={labelCls}>READ TIME</Label>
          <Select value={String(formData.mediumReadTime || 5)} onValueChange={(v) => setField("mediumReadTime", Number(v))}>
            <SelectTrigger className={selectCls}><SelectValue /></SelectTrigger>
            <SelectContent className={selectContentCls}>
              <SelectItem value="3">3 MIN</SelectItem>
              <SelectItem value="5">5 MIN</SelectItem>
              <SelectItem value="8">8 MIN</SelectItem>
              <SelectItem value="12">12 MIN</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      <div className="space-y-4">
        <Label className={labelCls}>PUBLICATION</Label>
        <Input placeholder="e.g. Towards Data Science, Better Programming…" value={formData.mediumPublication || ""} onChange={(e) => setField("mediumPublication", e.target.value)} className={inputCls} />
      </div>
    </>
  );
}

function YouTubeFields({ formData, setField }: { formData: PostGenerationOptions; setField: (k: string, v: any) => void }) {
  return (
    <>
      <div className="space-y-4">
        <Label className={labelCls}>VIDEO TITLE</Label>
        <Input placeholder="Leave empty for AI title suggestions…" value={formData.ytTitle || ""} onChange={(e) => setField("ytTitle", e.target.value)} className={inputCls} />
      </div>
      <div className="grid grid-cols-2 gap-8">
        <div className="space-y-4">
          <Label className={labelCls}>CATEGORY</Label>
          <Select value={formData.ytCategory || "tutorial"} onValueChange={(v) => setField("ytCategory", v)}>
            <SelectTrigger className={selectCls}><SelectValue /></SelectTrigger>
            <SelectContent className={selectContentCls}>
              <SelectItem value="tutorial">TUTORIAL</SelectItem>
              <SelectItem value="vlog">VLOG</SelectItem>
              <SelectItem value="review">REVIEW</SelectItem>
              <SelectItem value="news">NEWS</SelectItem>
              <SelectItem value="essay">VIDEO ESSAY</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-4">
          <Label className={labelCls}>DESC TYPE</Label>
          <Select value={formData.ytDescriptionType || "detailed"} onValueChange={(v) => setField("ytDescriptionType", v)}>
            <SelectTrigger className={selectCls}><SelectValue /></SelectTrigger>
            <SelectContent className={selectContentCls}>
              <SelectItem value="short">SHORT / PUNCHY</SelectItem>
              <SelectItem value="detailed">DETAILED / STRUCTURED</SelectItem>
              <SelectItem value="optimized">SEO OPTIMIZED</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </>
  );
}

function GitHubFields({ formData, setField }: { formData: PostGenerationOptions; setField: (k: string, v: any) => void }) {
  return (
    <>
      <div className="space-y-4">
        <Label className={labelCls}>REPOSITORY NAME</Label>
        <Input placeholder="e.g. postcraft-v1, awesome-ai…" value={formData.ghRepoName || ""} onChange={(e) => setField("ghRepoName", e.target.value)} className={inputCls} />
      </div>
      <div className="grid grid-cols-2 gap-8">
        <div className="space-y-4">
          <Label className={labelCls}>UPDATE TYPE</Label>
          <Select value={formData.ghUpdateType || "readme"} onValueChange={(v) => setField("ghUpdateType", v)}>
            <SelectTrigger className={selectCls}><SelectValue /></SelectTrigger>
            <SelectContent className={selectContentCls}>
              <SelectItem value="readme">README / OVERVIEW</SelectItem>
              <SelectItem value="release">RELEASE NOTES</SelectItem>
              <SelectItem value="commit">COMMIT MESSAGE</SelectItem>
              <SelectItem value="documentation">DOCUMENTATION</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-4">
          <Label className={labelCls}>TECH LEVEL</Label>
          <Select value={formData.ghTechnicalLevel || "mid"} onValueChange={(v) => setField("ghTechnicalLevel", v)}>
            <SelectTrigger className={selectCls}><SelectValue /></SelectTrigger>
            <SelectContent className={selectContentCls}>
              <SelectItem value="high">HIGH (ELITE)</SelectItem>
              <SelectItem value="mid">MID (PRACTICAL)</SelectItem>
              <SelectItem value="low">LOW (ACCESSIBLE)</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      {formData.ghUpdateType === "readme" && (
        <div className="space-y-4">
          <Label className={labelCls}>TECH STACK</Label>
          <Input
            placeholder="e.g. React, TypeScript, Vite, TailwindCSS…"
            value={formData.ghTechStack || ""}
            onChange={(e) => setField("ghTechStack", e.target.value)}
            className={inputCls}
          />
        </div>
      )}
    </>
  );
}

/* ─── Main Component ─── */
export function PostGenerator() {
  const [platform, setPlatform] = useState<PlatformType>("linkedin");
  const [formData, setFormData] = useState<PostGenerationOptions>(getDefaultFormData("linkedin"));
  const [generatedPosts, setGeneratedPosts] = useState<PostWithInsights[]>([]);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);
  const [progressLabel, setProgressLabel] = useState("INITIALIZING...");
  const progressRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const handlePlatformChange = (id: PlatformType) => {
    setPlatform(id);
    setFormData(prev => ({ ...getDefaultFormData(id), keyDetails: prev.keyDetails }));
  };

  const setField = (key: string, value: any) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  const handleGenerate = async () => {
    if (!formData.keyDetails.trim()) return;
    setIsGenerating(true);
    setError(null);
    setProgress(0);
    setProgressLabel("INITIALIZING...");

    // Animated progress simulation
    const stages = [
      { target: 30, label: "INITIALIZING..." },
      { target: 65, label: "SYNTHESIZING NARRATIVE..." },
      { target: 90, label: "RENDERING VARIANTS..." },
    ];
    let stageIdx = 0;
    let current = 0;
    progressRef.current = setInterval(() => {
      const stage = stages[stageIdx];
      if (!stage) return;
      if (current < stage.target) {
        current += 1;
        setProgress(current);
        setProgressLabel(stage.label);
      } else if (stageIdx < stages.length - 1) {
        stageIdx++;
      }
    }, 80);

    try {
      const variants = await generateMultipleVariantsWithInsights(formData, 3);
      if (progressRef.current) clearInterval(progressRef.current);
      setProgress(100);
      setProgressLabel("COMPLETE.");
      setTimeout(() => setGeneratedPosts(variants), 400);
    } catch (err: any) {
      if (progressRef.current) clearInterval(progressRef.current);
      setError(err.message || "Failed to generate posts.");
      console.error(err);
    } finally {
      setTimeout(() => {
        setIsGenerating(false);
        setProgress(0);
      }, 600);
    }
  };

  const handleCopy = (content: string, index: number) => {
    navigator.clipboard.writeText(content);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const currentPlatformInfo = PLATFORMS.find(p => p.id === platform)!;
  const wordLimitRange = platform === "twitter" ? { min: 20, max: 280, step: 10, unit: "CH" }
    : platform === "threads" ? { min: 50, max: 500, step: 25, unit: "CH" }
    : platform === "medium" ? { min: 200, max: 2000, step: 50, unit: "W" }
    : { min: 50, max: 500, step: 25, unit: "W" };

  const renderPlatformFields = () => {
    const props = { formData, setField };
    switch (platform) {
      case "linkedin": return <LinkedInFields {...props} />;
      case "twitter": return <TwitterFields {...props} />;
      case "telegram": return <TelegramFields {...props} />;
      case "threads": return <ThreadsFields {...props} />;
      case "reddit": return <RedditFields {...props} />;
      case "instagram": return <InstagramFields {...props} />;
      case "facebook": return <FacebookFields {...props} />;
      case "medium": return <MediumFields {...props} />;
      case "youtube": return <YouTubeFields {...props} />;
      case "github": return <GitHubFields {...props} />;
    }
  };

  return (
    <div className="w-full max-w-[98%] md:max-w-[95%] mx-auto grid lg:grid-cols-12 gap-px bg-border/10 border border-border/10">
      {/* ─── LEFT: CONSTRUCTOR PANEL ─── */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="lg:col-span-5 bg-card text-card-foreground p-6 sm:p-10 lg:p-14">
        <div className="space-y-10">
          <div className="space-y-6">
            <div className="mono text-[10px] text-accent flex items-center gap-3 font-bold tracking-[0.3em]">
              <Terminal className="h-4 w-4" />
              CONSTRUCTOR // SYS-01
            </div>
            <h2 className="text-4xl sm:text-5xl font-serif italic tracking-tight text-foreground leading-none">Brief <br /> Constructor.</h2>
            <p className="mono text-[10px] text-muted-foreground leading-relaxed uppercase tracking-widest">
              Select ecosystem and define narrative parameters.
            </p>
          </div>

          {/* Platform Selector */}
          <div className="grid grid-cols-4 gap-px bg-border/10 border border-border/10">
            {PLATFORMS.map((p) => (
              <button
                key={p.id}
                onClick={() => handlePlatformChange(p.id)}
                className={`flex flex-col items-center justify-center p-3 sm:p-4 gap-1.5 sm:gap-2 transition-all ${
                  platform === p.id
                    ? "bg-accent text-accent-foreground"
                    : p.bgColor ? p.bgColor : "bg-background hover:bg-muted/5"
                }`}
              >
                <p.icon className={`h-4 w-4 sm:h-5 sm:w-5 ${platform === p.id ? "text-accent-foreground" : p.color}`} />
                <span className={`mono text-[6px] font-bold tracking-widest truncate w-full text-center`}>
                  {p.name.toUpperCase()}
                </span>
              </button>
            ))}
          </div>

          {/* Dynamic Form Fields */}
          <div className="space-y-px bg-border/10 border border-border/10">
            <div className="bg-background/5 p-4 sm:p-6 space-y-8">

              {/* Tone — always shown, options change per platform */}
              <div className="space-y-4">
                <Label className={labelCls}>TONE VECTOR</Label>
                <Select value={formData.tone} onValueChange={(v) => setField("tone", v)}>
                  <SelectTrigger className={selectCls}><SelectValue /></SelectTrigger>
                  <SelectContent className={selectContentCls}>
                    {TONE_OPTIONS[platform].map(t => (
                      <SelectItem key={t.value} value={t.value}>{t.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Platform-specific fields with animation */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={platform}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-8"
                >
                  {renderPlatformFields()}
                </motion.div>
              </AnimatePresence>

              {/* Content — always shown */}
              <div className="space-y-4">
                <Label className={labelCls}>
                  {platform === "reddit" ? "POST CONTENT / DETAILS" : platform === "twitter" ? "TWEET CONTENT" : "CONTEXT DATA"}
                </Label>
                <Textarea
                  placeholder={
                    platform === "linkedin" ? "What did you achieve? Share metrics, context, and key highlights…"
                    : platform === "twitter" ? "What's the core message of your tweet?"
                    : platform === "telegram" ? "What update or content do you want to share with your channel?"
                    : platform === "threads" ? "What's on your mind? Share the raw thought…"
                    : "Describe your post. Include details, links, or questions…"
                  }
                  value={formData.keyDetails}
                  onChange={(e) => setField("keyDetails", e.target.value)}
                  className="min-h-[140px] sm:min-h-[160px] bg-background border-border/10 rounded-none resize-none text-sm focus:border-accent/30"
                />
              </div>

              {/* Tags — shown for platforms that use them */}
              {platform !== "threads" && (
                <div className="space-y-4">
                  <Label className={labelCls}>{platform === "reddit" ? "TAGS / KEYWORDS" : "HASHTAGS"}</Label>
                  <Input
                    placeholder={platform === "reddit" ? "Keywords for context…" : "#topic1 #topic2"}
                    value={formData.tags || ""}
                    onChange={(e) => setField("tags", e.target.value)}
                    className={inputCls}
                  />
                </div>
              )}

              {/* Word/Char limit — always shown */}
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <Label className={labelCls}>
                    {wordLimitRange.unit === "CH" ? "CHARACTER LIMIT" : "WORD LIMIT"}
                  </Label>
                  <span className="mono text-[10px] text-accent font-bold">{formData.wordLimit} {wordLimitRange.unit}</span>
                </div>
                <Slider
                  min={wordLimitRange.min}
                  max={wordLimitRange.max}
                  step={wordLimitRange.step}
                  value={[formData.wordLimit]}
                  onValueChange={([v]) => setField("wordLimit", v)}
                />
              </div>

              {/* Error display */}
              {error && (
                <div className="p-4 bg-red-500/10 border border-red-500/20 text-red-400 mono text-[10px]">
                  {error}
                </div>
              )}

              {/* Generate button / Progress bar */}
              <div className="relative w-full h-16 sm:h-20 overflow-hidden">
                <AnimatePresence mode="wait">
                  {!isGenerating ? (
                    <motion.button
                      key="btn"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.3 }}
                      onClick={handleGenerate}
                      disabled={!formData.keyDetails.trim()}
                      className="absolute inset-0 w-full h-full bg-foreground text-background hover:bg-foreground/90 disabled:opacity-40 disabled:cursor-not-allowed mono text-xs sm:text-sm font-bold tracking-[0.2em] flex items-center justify-center gap-3 transition-colors"
                    >
                      <Cpu className="h-5 w-5 sm:h-6 sm:w-6" />
                      EXECUTE GENERATION
                    </motion.button>
                  ) : (
                    <motion.div
                      key="progress"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.3 }}
                      className="absolute inset-0 w-full h-full bg-card border border-border/10 flex flex-col justify-center px-6 sm:px-8 overflow-hidden"
                    >
                      {/* Progress fill */}
                      <motion.div
                        className="absolute inset-y-0 left-0 bg-accent/20"
                        animate={{ width: `${progress}%` }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                      />
                      {/* Bright leading edge */}
                      <motion.div
                        className="absolute inset-y-0 w-[2px] bg-accent"
                        animate={{ left: `${progress}%` }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                      />
                      <div className="relative z-10 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <Loader2 className="h-4 w-4 text-accent animate-spin" />
                          <span className="mono text-[10px] font-bold tracking-[0.3em] text-accent">{progressLabel}</span>
                        </div>
                        <span className="mono text-[10px] font-bold text-muted-foreground">{progress}%</span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* ─── RIGHT: OUTPUT PANEL ─── */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="lg:col-span-7 bg-background p-6 sm:p-10 lg:p-14 border-l border-border/10">
        {generatedPosts.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center">
            <div className="h-24 w-24 border border-accent/20 text-accent flex items-center justify-center mb-10 animate-pulse">
              <Zap className="h-10 w-10" />
            </div>
            <h3 className="text-3xl sm:text-4xl font-serif italic text-foreground mb-4">Transmission pending.</h3>
            <p className="mono text-[8px] sm:text-[10px] text-muted-foreground tracking-widest uppercase text-center">Awaiting signal from constructor.</p>
          </div>
        ) : (
          <Tabs defaultValue="0" className="w-full h-full flex flex-col">
            <TabsList className="grid w-full grid-cols-3 h-14 sm:h-16 bg-card border border-border/10 p-px rounded-none">
              {generatedPosts.map((_, idx) => (
                <TabsTrigger key={idx} value={idx.toString()} className="rounded-none h-full data-[state=active]:bg-accent data-[state=active]:text-accent-foreground mono text-[10px] font-bold">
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
                    <Button onClick={() => handleCopy(post.content, idx)} variant="ghost" className="h-10 px-6 rounded-none border border-border/10 mono text-[10px] hover:bg-foreground hover:text-background">
                      {copiedIndex === idx ? "SYNCED" : "COPY ASSET"}
                    </Button>
                  </div>
                  <div className="p-4 sm:p-10">
                    <div className="bg-card/30 border border-border/5 p-6 sm:p-10 relative">
                      <pre className="whitespace-pre-wrap text-base sm:text-lg text-foreground font-sans leading-relaxed">{post.content}</pre>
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
                  <div className="bg-accent p-6 sm:p-10 flex items-center justify-between">
                    <div>
                      <p className="mono text-[8px] sm:text-[10px] text-accent-foreground/60 mb-2 uppercase">Reach Probability</p>
                      <p className="text-3xl sm:text-4xl font-serif italic text-accent-foreground">{post.insights.estimatedReach}</p>
                    </div>
                    <ChevronRight className="h-8 w-8 sm:h-10 sm:w-10 text-accent-foreground opacity-40" />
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
