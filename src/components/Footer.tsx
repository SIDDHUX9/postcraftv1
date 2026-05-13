import { 
  Linkedin, 
  Github, 
  Twitter, 
  Mail, 
  ArrowUpRight,
  Hexagon
} from "lucide-react";
import { Link } from "react-router";

export function Footer() {
  const socials = [
    { icon: Linkedin, href: "https://www.linkedin.com/in/siddhu-singh/", label: "LinkedIn" },
    { icon: Github, href: "https://github.com/SIDDHUX9", label: "GitHub" },
    { icon: Twitter, href: "https://x.com/Siddhu_3116", label: "X (Twitter)" },
    { icon: Mail, href: "mailto:siddhunarzo@gmail.com", label: "Email" },
  ];

  return (
    <footer className="bg-black text-white pt-24 pb-12 overflow-hidden border-t border-white/5 font-sans">
      <div className="max-w-[1400px] mx-auto px-6 md:px-8">
        <div className="grid lg:grid-cols-12 gap-16 mb-24">
          {/* BRAND SECTION */}
          <div className="lg:col-span-5 space-y-10">
            <div className="space-y-4">
              <p className="text-[10px] font-bold tracking-[0.3em] text-muted-foreground uppercase opacity-50">ENGINEERING_LOG</p>
              <Link to="/" className="flex items-center gap-4 group">
                <div className="h-10 w-10 bg-white flex items-center justify-center rounded-full group-hover:rotate-12 transition-transform">
                  <img src="/assets/postw.png" alt="Logo" className="h-6 w-6 invert" />
                </div>
                <span className="text-xl md:text-2xl font-bold tracking-tighter">PostCraft V1</span>
              </Link>
            </div>

            <div className="space-y-6">
              <h3 className="text-2xl md:text-3xl font-serif italic leading-tight text-white/90 max-w-sm">
                Architecting the future of social narratives through high-fidelity synthesis.
              </h3>
              <div className="flex items-center gap-3 py-2 px-4 border border-white/10 w-fit rounded-full bg-white/5">
                <Hexagon className="h-4 w-4 text-accent animate-pulse" />
                <span className="mono text-[10px] font-bold tracking-widest uppercase">Powered by PhantomCodes</span>
              </div>
            </div>
          </div>

          {/* LINKS SECTION */}
          <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-12">
            <div className="space-y-8">
              <p className="text-[10px] font-bold tracking-[0.3em] text-muted-foreground uppercase opacity-50">PLATFORM</p>
              <ul className="space-y-4 text-sm text-white/50">
                <li><Link to="/generate" className="hover:text-white transition-colors flex items-center gap-2">Studio Core <ArrowUpRight className="h-3 w-3" /></Link></li>
                <li><Link to="/about" className="hover:text-white transition-colors">About Protocol</Link></li>
                <li><Link to="/docs" className="hover:text-white transition-colors">Engine Docs</Link></li>
              </ul>
            </div>
            
            <div className="space-y-8">
              <p className="text-[10px] font-bold tracking-[0.3em] text-muted-foreground uppercase opacity-50">LEGAL_CORE</p>
              <ul className="space-y-4 text-sm text-white/50">
                <li><Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
                <li><Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link></li>
                <li><Link to="/security" className="hover:text-white transition-colors">Security Specs</Link></li>
              </ul>
            </div>

            <div className="space-y-8 col-span-2 md:col-span-1">
              <p className="text-[10px] font-bold tracking-[0.3em] text-muted-foreground uppercase opacity-50">SOCIAL_VECTOR</p>
              <div className="flex flex-wrap gap-4">
                {socials.map((social, i) => (
                  <a 
                    key={i} 
                    href={social.href} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="h-10 w-10 border border-white/10 rounded-full flex items-center justify-center hover:bg-white hover:text-black transition-all group"
                    title={social.label}
                  >
                    <social.icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM BAR */}
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-8 text-[9px] font-bold tracking-widest uppercase text-muted-foreground opacity-40">
            <span>© 2026 POSTCRAFT STUDIO // ALL RIGHTS RESERVED</span>
            <span className="hidden md:inline">//</span>
            <span>SYSTEM_V1.0.4_STABLE</span>
          </div>
          
          <div className="mono text-[9px] font-bold tracking-widest uppercase text-accent px-4 py-1 border border-accent/20 rounded-full">
            Operational // Global Node Active
          </div>
        </div>
      </div>
    </footer>
  );
}
