import { motion } from "framer-motion";
import {
  ArrowRight,
  ChevronRight,
  Globe,
  Layers,
  Zap,
  Linkedin,
  Twitter,
  Instagram,
  Sparkles,
  Facebook,
  Youtube,
  MessageCircle,
  Share2,
  FileText,
  Cpu,
  Github,
  Mail,
  Send,
  Hash,
  Video,
  MessagesSquare,
  Ghost,
  Camera,
  Play,
  Activity,
  Workflow,
  Network,
  Menu,
  X,
  ChevronDown,
  ArrowUpRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router";

const SUPPORTED_IDS = new Set(["linkedin", "twitter", "instagram", "facebook", "telegram", "threads", "reddit", "medium"]);

const ALL_PLATFORMS = [
  { id: "linkedin", name: "LinkedIn", icon: Linkedin, color: "text-[#0A66C2]" },
  { id: "twitter", name: "X / Twitter", icon: Twitter, color: "text-foreground" },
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
  { id: "github", name: "GitHub", icon: Github, color: "text-foreground" },
  { id: "medium", name: "Medium", icon: FileText, color: "text-foreground" },
];

const FEATURES = [
  {
    title: "Multimodal Synthesis.",
    desc: "Deploy your message across the entire social ecosystem from a single raw brief. One context, infinite reach.",
    tags: ["Cross-Platform", "Context-Aware"],
    image: "/multimodal.png"
  },
  {
    title: "Narrative Intelligence.",
    desc: "Architect compelling titles and high-fidelity descriptions. Our engine synthesizes context into scroll-stopping social assets.",
    tags: ["Title Engineering", "Content Synthesis"],
    image: "/narrative.png"
  },
  {
    title: "Strategic Reach.",
    desc: "Optimized timing and hashtag heuristics to maximize visibility in real-time across every algorithm.",
    tags: ["Data-Driven", "Real-Time"],
    image: "/strategic.png"
  },
];

export default function Landing() {
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Split platforms into 4 unique groups for the hero matrix
  const row1 = ALL_PLATFORMS.slice(0, 4);
  const row2 = ALL_PLATFORMS.slice(4, 8);
  const row3 = ALL_PLATFORMS.slice(8, 12);
  const row4 = ALL_PLATFORMS.slice(12, 15);

  return (
    <div className="relative min-h-screen bg-background font-sans selection:bg-accent/30 overflow-x-hidden">
      {/* BACKGROUND ELEMENTS */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-accent/5 blur-[120px] rounded-full" />
      </div>

      {/* APTOS-STYLE FLOATING PILL HEADER */}
      <div className="fixed top-6 left-0 right-0 z-50 flex justify-center px-6">
        <nav className="bg-[#0F0E0B] border border-white/5 h-16 md:h-18 px-3 py-2 rounded-full flex items-center justify-between gap-12 w-full max-w-[1200px] shadow-2xl backdrop-blur-md">
          {/* LOGO */}
          <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="flex items-center gap-3 pl-6 hover:opacity-80 transition-opacity">
            <div className="h-8 w-8 bg-foreground flex items-center justify-center rounded-full">
              <img src="/assets/postw.png" alt="Logo" className="h-5 w-5 invert" />
            </div>
            <span className="text-xl font-bold tracking-tighter text-foreground">PostCraft</span>
          </button>

          {/* NAV LINKS (CENTER) */}
          <div className="hidden lg:flex items-center gap-10">
            {['About', 'Ecosystem', 'Platform'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`} 
                className="text-[10px] font-bold tracking-[0.2em] text-white/70 hover:text-white transition-all uppercase flex items-center gap-1.5"
              >
                {item}
                <ChevronDown className="h-3 w-3 opacity-40" />
              </a>
            ))}
          </div>

          {/* CTA & MOBILE TOGGLE (RIGHT) */}
          <div className="flex items-center gap-2 pr-1">
            <Button 
              onClick={() => navigate("/generate")} 
              className="hidden sm:flex rounded-full px-8 bg-white text-black hover:bg-white/90 h-11 md:h-14 text-[9px] md:text-[10px] font-bold tracking-[0.2em] uppercase transition-all active:scale-[0.98] shadow-lg"
            >
              Get Started
            </Button>
            <Button 
              variant="ghost" 
              size="icon" 
              className="lg:hidden text-white hover:bg-white/5 rounded-full"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </nav>
      </div>

      {/* MOBILE MENU OVERLAY */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-background/95 backdrop-blur-xl lg:hidden pt-32 px-6"
          >
            <div className="flex flex-col gap-8 pt-10">
              {['About', 'Ecosystem', 'Platform'].map((item) => (
                <a 
                  key={item} 
                  href={`#${item.toLowerCase()}`} 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-2xl font-serif italic text-foreground border-b border-white/5 pb-4"
                >
                  {item}
                </a>
              ))}
              <Button 
                onClick={() => navigate("/generate")} 
                className="w-full rounded-none h-16 bg-accent text-accent-foreground text-[10px] font-bold tracking-[0.3em] uppercase"
              >
                Launch Protocol <ArrowRight className="ml-4 h-4 w-4" />
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="relative pt-32 md:pt-40 pb-20 md:pb-32">
        {/* HERO SECTION */}
        <section className="max-w-[1400px] mx-auto px-6 md:px-8 mb-24 md:mb-40">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="space-y-8 md:space-y-12 text-center lg:text-left">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mono text-[8px] md:text-[10px] text-accent font-bold tracking-[0.4em] uppercase"
              >
                // ALL-ROUNDER NARRATIVE ENGINE
              </motion.div>
              <motion.h1 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-5xl sm:text-7xl md:text-8xl lg:text-[110px] font-serif italic leading-[0.9] tracking-tighter text-foreground"
              >
                Infinite <br /> 
                <span className="not-italic">Reach.</span>
              </motion.h1>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-base md:text-xl text-muted-foreground leading-relaxed max-w-xl mx-auto lg:mx-0"
              >
                The all-rounder writing protocol for high-impact creators. 
                Deploy professional narratives across 15+ social ecosystems with absolute precision.
              </motion.p>
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex flex-col sm:flex-row gap-4 md:gap-6 pt-4 md:pt-6 justify-center lg:justify-start"
              >
                <Button onClick={() => navigate("/generate")} size="lg" className="rounded-none px-8 md:px-12 h-14 md:h-16 bg-accent text-accent-foreground hover:bg-accent/90 text-[9px] md:text-[10px] font-bold tracking-[0.3em] uppercase">
                  Start Building <ArrowRight className="ml-3 md:ml-4 h-4 w-4" />
                </Button>
                <Button size="lg" variant="ghost" className="rounded-none px-8 md:px-12 h-14 md:h-16 border border-white/10 text-[9px] md:text-[10px] font-bold tracking-[0.3em] uppercase hover:bg-white/5">
                  View Specs
                </Button>
              </motion.div>
            </div>
            
            {/* HERO VISUAL BOX */}
            <div className="relative group overflow-hidden h-[400px] md:h-[600px] bg-card/30 border border-white/5">
                <div className="absolute top-6 md:top-8 left-6 md:left-8 mono text-[6px] md:text-[8px] text-muted-foreground/30 uppercase tracking-[0.5em] z-20 flex items-center gap-2 md:gap-3">
                   <Network className="h-3 w-3 text-accent" />
                   ECOSYSTEM // GLOBAL_FLOW
                </div>
                
                <div className="h-full flex flex-col justify-center gap-3 md:gap-4 relative z-10 scale-[0.6] sm:scale-75 md:scale-90 lg:scale-100">
                   {[row1, row2, row3, row4].map((row, rIdx) => (
                      <div key={rIdx} className={`flex gap-3 md:gap-4 justify-center ${rIdx === 1 ? 'translate-x-[-40px]' : rIdx === 2 ? 'translate-x-[40px]' : ''}`}>
                        {row.map((p, i) => (
                          <div key={i} className={`relative h-24 w-24 md:h-32 md:w-32 bg-white/5 border border-white/5 flex flex-col items-center justify-center gap-2 md:gap-3 group/item hover:bg-accent hover:text-accent-foreground transition-all duration-500 cursor-default ${!SUPPORTED_IDS.has(p.id) ? 'opacity-50' : ''}`}>
                             {!SUPPORTED_IDS.has(p.id) && (
                               <span className="absolute top-1.5 right-1.5 md:top-2 md:right-2 mono text-[4px] md:text-[5px] font-bold tracking-widest bg-white/10 text-muted-foreground px-1 py-0.5 md:px-1.5 md:py-0.5 uppercase rounded-sm">SOON</span>
                             )}
                             <p.icon className={`h-4 w-4 md:h-6 md:w-6 ${p.color} group-hover/item:text-accent-foreground transition-all`} />
                             <span className="mono text-[5px] md:text-[7px] font-bold tracking-[0.1em] text-muted-foreground group-hover/item:text-accent-foreground">{p.name.toUpperCase()}</span>
                          </div>
                        ))}
                      </div>
                   ))}
                </div>

                <div className="absolute bottom-6 md:bottom-8 right-6 md:right-8 mono text-[6px] md:text-[8px] text-muted-foreground/30 uppercase tracking-[0.5em] z-20 flex items-center gap-2">
                   <Activity className="h-2 w-2 md:h-3 md:w-3 text-accent animate-pulse" />
                   PC_DATA_MATRIX // UNIQUE_VECTORS
                </div>
            </div>
          </div>
        </section>

        {/* ECOSYSTEM SHOWCASE */}
        <section id="ecosystem" className="border-y border-white/5 bg-card/20 py-20 md:py-32 overflow-hidden">
           <div className="max-w-[1400px] mx-auto px-6 md:px-8 mb-12 md:mb-20">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 md:gap-12">
                 <h2 className="text-4xl md:text-5xl lg:text-7xl font-serif italic tracking-tighter text-foreground leading-[1.1]">
                   Unified <br className="hidden md:block" /> Social Hub.
                 </h2>
                 <p className="text-xs md:text-lg text-muted-foreground leading-relaxed uppercase mono tracking-widest opacity-60">
                   One core brief. Every major narrative vector supported in real-time.
                 </p>
              </div>
           </div>
           
           <div className="relative">
              <div className="flex gap-4 md:gap-6 px-4">
                 <motion.div 
                   animate={{ x: ["0%", "-50%"] }}
                   transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
                   className="flex gap-4 md:gap-6"
                 >
                   {[...ALL_PLATFORMS, ...ALL_PLATFORMS].map((p, i) => (
                     <div key={i} className={`relative w-[240px] md:w-[300px] h-[320px] md:h-[400px] bg-background border border-white/5 p-8 md:p-12 flex flex-col justify-between group hover:border-accent transition-all ${!SUPPORTED_IDS.has(p.id) ? 'opacity-40' : ''}`}>
                        {!SUPPORTED_IDS.has(p.id) && (
                           <span className="absolute top-4 right-4 mono text-[6px] font-bold tracking-widest border border-white/20 text-muted-foreground px-2 py-1 uppercase rounded-sm">SOON</span>
                        )}
                        <p.icon className={`h-8 w-8 md:h-12 md:w-12 ${p.color} mb-8 md:mb-12 group-hover:scale-110 transition-transform`} />
                        <div className="space-y-3 md:space-y-4">
                           <h3 className="text-2xl md:text-3xl font-serif italic text-foreground">{p.name}</h3>
                           <p className="text-muted-foreground text-[8px] md:text-[9px] leading-relaxed uppercase mono tracking-widest">
                              OPTIMIZED FOR {p.name.toUpperCase()} ALGORITHM
                           </p>
                           <div className="pt-4 md:pt-6 flex items-center gap-2 text-accent opacity-0 group-hover:opacity-100 transition-all">
                              <span className="mono text-[8px] md:text-[9px] font-bold tracking-widest">{SUPPORTED_IDS.has(p.id) ? 'ENTER VECTOR' : 'COMING SOON'}</span>
                              <ChevronRight className="h-3 w-3" />
                           </div>
                        </div>
                     </div>
                   ))}
                 </motion.div>
              </div>
           </div>
        </section>

        {/* FEATURE SPLIT SECTION */}
        <section id="platform" className="max-w-[1400px] mx-auto px-8 py-40">
          <div className="space-y-40">
            {FEATURES.map((f, i) => (
              <div key={i} className={`grid lg:grid-cols-2 gap-20 items-center ${i % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}>
                 <div className={`space-y-10 ${i % 2 !== 0 ? 'lg:order-2' : ''}`}>
                    <div className="mono text-[10px] text-accent tracking-[0.4em] uppercase font-bold">// FEATURE 0{i + 1}</div>
                    <h2 className="text-5xl lg:text-8xl font-serif italic tracking-tighter text-foreground leading-[1]">{f.title}</h2>
                    <p className="text-2xl text-muted-foreground leading-relaxed max-w-xl">{f.desc}</p>
                    <div className="flex gap-4 pt-6">
                      {f.tags.map((t, j) => (
                        <span key={j} className="px-6 py-2 border border-white/10 text-[10px] font-bold tracking-widest text-foreground uppercase">{t}</span>
                      ))}
                    </div>
                 </div>
                 <div className="h-[600px] bg-white/5 border border-white/5 p-px group overflow-hidden relative">
                    <div className="h-full w-full bg-gradient-to-tr from-card to-background relative overflow-hidden">
                       {/* FEATURE IMAGE */}
                       <img 
                          src={f.image} 
                          alt={f.title} 
                          className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-80 group-hover:scale-105 transition-all duration-1000 grayscale hover:grayscale-0"
                       />
                       <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
                       <div className="absolute bottom-8 right-8 mono text-[8px] text-muted-foreground/40 uppercase tracking-[0.5em]">PC_DATA_FLOW // V1.0</div>
                    </div>
                 </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* APTOS-STYLE FOOTER */}
      <footer className="bg-black text-white pt-32 pb-12 overflow-hidden border-t border-white/5">
        <div className="max-w-[1400px] mx-auto px-8">
          <div className="grid lg:grid-cols-12 gap-20 mb-32">
            {/* LEFT SIDE: LOGO & NEWSLETTER */}
            <div className="lg:col-span-5 space-y-16">
              <div className="space-y-4">
                <p className="text-[10px] font-bold tracking-[0.3em] text-muted-foreground uppercase">SYSTEM OPERATOR</p>
                <div className="flex items-center gap-4">
                  <div className="h-10 w-10 bg-white flex items-center justify-center rounded-full">
                    <img src="/assets/postw.png" alt="Logo" className="h-6 w-6 invert" />
                  </div>
                  <span className="text-2xl font-bold tracking-tighter">PostCraft V1</span>
                </div>
              </div>

              <div className="space-y-10">
                <p className="text-[10px] font-bold tracking-[0.3em] text-muted-foreground uppercase">NARRATIVE UPDATES</p>
                <h3 className="text-4xl font-serif italic leading-tight text-white max-w-sm">
                   Subscribe to our protocol log to receive the latest engine updates.
                </h3>
                <div className="relative max-w-sm group">
                   <input 
                      type="email" 
                      placeholder="Protocol Email" 
                      className="w-full bg-transparent border-b border-white/20 py-4 text-sm focus:border-white transition-colors outline-none pr-12 font-serif italic"
                   />
                   <button className="absolute right-0 top-1/2 -translate-y-1/2 h-10 w-10 border border-white/20 rounded-full flex items-center justify-center hover:bg-white hover:text-black transition-all">
                      <ArrowRight className="h-4 w-4" />
                   </button>
                </div>
              </div>
            </div>

            {/* RIGHT SIDE: LINKS */}
            <div className="lg:col-span-7 grid sm:grid-cols-3 gap-12">
               <div className="space-y-10">
                  <p className="text-[10px] font-bold tracking-[0.3em] text-muted-foreground uppercase">ENGINEERING</p>
                  <ul className="space-y-6 text-sm text-white/60">
                     <li className="flex items-center gap-2 hover:text-white cursor-pointer group">API Specs <ArrowUpRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-all" /></li>
                     <li className="flex items-center gap-2 hover:text-white cursor-pointer group">Open Source <ArrowUpRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-all" /></li>
                     <li className="hover:text-white cursor-pointer transition-all">Beta Program</li>
                     <li className="hover:text-white cursor-pointer transition-all">Engine Docs</li>
                     <li className="flex items-center gap-2 hover:text-white cursor-pointer group">Feedback System <ArrowUpRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-all" /></li>
                  </ul>
               </div>
               <div className="space-y-10">
                  <p className="text-[10px] font-bold tracking-[0.3em] text-muted-foreground uppercase">SUPPORTED NETWORKS</p>
                  <ul className="space-y-6 text-sm text-white/60">
                     <li className="hover:text-white cursor-pointer transition-all">LinkedIn Matrix</li>
                     <li className="hover:text-white cursor-pointer transition-all">X / Twitter Flow</li>
                     <li className="flex items-center gap-2 hover:text-white cursor-pointer group">Creator Hub <ArrowUpRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-all" /></li>
                     <li className="hover:text-white cursor-pointer transition-all">Narrative Studio</li>
                     <li className="flex items-center gap-2 hover:text-white cursor-pointer group">Core Systems <ArrowUpRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-all" /></li>
                     <li className="flex items-center gap-2 hover:text-white cursor-pointer group">System Health <ArrowUpRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-all" /></li>
                  </ul>
               </div>
               <div className="space-y-10">
                  <p className="text-[10px] font-bold tracking-[0.3em] text-muted-foreground uppercase">PLATFORM & LEGAL</p>
                  <ul className="space-y-6 text-sm text-white/60">
                     <li className="hover:text-white cursor-pointer transition-all">About PostCraft</li>
                     <li className="hover:text-white cursor-pointer transition-all">Features Matrix</li>
                     <li className="hover:text-white cursor-pointer transition-all">Security Protocol</li>
                     <li className="hover:text-white cursor-pointer transition-all">Use Cases</li>
                     <li className="hover:text-white cursor-pointer transition-all">Engineering Blog</li>
                     <li className="hover:text-white cursor-pointer transition-all">Media Kit</li>
                     <li className="hover:text-white cursor-pointer transition-all">Careers</li>
                  </ul>
               </div>
            </div>
          </div>

          {/* BOTTOM BAR */}
          <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-8">
             <div className="flex flex-wrap items-center gap-8 text-[10px] font-bold tracking-widest uppercase text-muted-foreground">
                <span>© 2026 POSTCRAFT STUDIO // ALL RIGHTS RESERVED</span>
                <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
             </div>
             
             <div className="flex items-center gap-4">
                {[Hash, Send, Linkedin, Youtube, MessagesSquare, Github, Twitter].map((Icon, i) => (
                   <div key={i} className="h-10 w-10 border border-white/10 rounded-full flex items-center justify-center hover:bg-white hover:text-black transition-all cursor-pointer">
                      <Icon className="h-4 w-4" />
                   </div>
                ))}
             </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
