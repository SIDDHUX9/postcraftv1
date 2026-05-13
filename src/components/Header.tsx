import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ChevronDown, 
  Menu, 
  X, 
  ArrowLeft,
  ArrowRight
} from "lucide-react";
import { Link, useNavigate, useLocation } from "react-router";
import { Button } from "@/components/ui/button";

export function Header() {
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const isGeneratePage = location.pathname === "/generate";

  const navLinks = [
    { name: "Docs", path: "/docs" },
    { name: "About", path: "/about" },
    { name: "Privacy", path: "/privacy" },
    { name: "Terms", path: "/terms" },
  ];

  return (
    <>
      <div className="fixed top-6 left-0 right-0 z-50 flex justify-center px-6">
        <nav className="bg-[#0F0E0B] border border-white/5 h-16 md:h-18 px-3 py-2 rounded-full flex items-center justify-between gap-12 w-full max-w-[1200px] shadow-2xl backdrop-blur-md">
          {/* LOGO / BACK (LEFT) */}
          <div className="flex items-center pl-6 min-w-[140px]">
            {isGeneratePage ? (
              <button onClick={() => navigate("/")} className="flex items-center gap-3 group">
                <div className="h-8 w-8 bg-foreground flex items-center justify-center rounded-full group-hover:bg-accent transition-colors">
                  <ArrowLeft className="h-4 w-4 invert group-hover:invert-0" />
                </div>
                <span className="text-xl font-bold tracking-tighter text-foreground uppercase">Studio</span>
              </button>
            ) : (
              <Link to="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
                <img src="/assets/postw.png" alt="Logo" className="h-8 w-8 object-contain" />
                <span className="text-xl font-bold tracking-tighter text-foreground">PostCraft</span>
              </Link>
            )}
          </div>

          {/* DESKTOP NAV (CENTER) */}
          <div className="hidden lg:flex items-center justify-center gap-8 flex-1">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                to={link.path} 
                className={`text-[10px] font-bold tracking-[0.2em] transition-all uppercase flex items-center gap-1.5 ${
                  location.pathname === link.path ? "text-accent" : "text-white/70 hover:text-white"
                }`}
              >
                {link.name}
                <ChevronDown className="h-3 w-3 opacity-40" />
              </Link>
            ))}
          </div>

          {/* CTA & MOBILE TOGGLE (RIGHT) */}
          <div className="flex items-center gap-2 pr-1 min-w-[140px] justify-end">
            {!isGeneratePage && (
              <Button 
                onClick={() => navigate("/generate")} 
                className="hidden sm:flex rounded-full px-8 bg-white text-black hover:bg-white/90 h-11 md:h-14 text-[9px] md:text-[10px] font-bold tracking-[0.2em] uppercase transition-all active:scale-[0.98] shadow-lg"
              >
                Enter Studio
              </Button>
            )}
            {isGeneratePage && (
               <Button onClick={() => window.location.href = 'mailto:siddhunarzo@gmail.com'} className="hidden sm:flex rounded-full px-8 bg-white text-black hover:bg-white/90 h-11 md:h-14 text-[9px] md:text-[10px] font-bold tracking-[0.2em] uppercase transition-all active:scale-[0.98] shadow-lg">
                  Contact Command
               </Button>
            )}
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

      {/* MOBILE MENU */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-background/95 backdrop-blur-xl lg:hidden pt-32 px-6"
          >
            <div className="flex flex-col gap-8 pt-10">
              {navLinks.map((link) => (
                <Link 
                  key={link.name} 
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`text-2xl font-serif italic border-b border-white/5 pb-4 ${
                    location.pathname === link.path ? "text-accent" : "text-foreground"
                  }`}
                >
                  {link.name}
                </Link>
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
    </>
  );
}
