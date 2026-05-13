import { motion } from "framer-motion";
import { ArrowLeft, Ghost } from "lucide-react";
import { useNavigate } from "react-router";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background text-foreground font-sans flex flex-col items-center justify-center p-6 selection:bg-accent/30 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/5 blur-[120px] rounded-full" />
      </div>

      <div className="relative z-10 text-center space-y-12">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="flex justify-center"
        >
          <div className="h-24 w-24 bg-accent/10 border border-accent/20 rounded-full flex items-center justify-center text-accent animate-bounce">
            <Ghost className="h-10 w-10" />
          </div>
        </motion.div>

        <div className="space-y-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mono text-[10px] text-accent font-bold tracking-[0.4em] uppercase"
          >
            // 404_VECTOR_NOT_FOUND
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-7xl md:text-9xl font-serif italic tracking-tighter"
          >
            Lost <br /> <span className="not-italic text-accent">Protocol.</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-muted-foreground max-w-md mx-auto leading-relaxed"
          >
            The narrative vector you are seeking has been de-indexed or moved to a different sector of the social graph.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="pt-6"
        >
          <Button 
            onClick={() => navigate("/")} 
            size="lg" 
            className="rounded-none px-12 h-16 bg-foreground text-background hover:bg-accent hover:text-accent-foreground mono text-[10px] font-bold tracking-[0.3em] uppercase transition-all"
          >
            <ArrowLeft className="mr-3 h-4 w-4" /> Return to Core
          </Button>
        </motion.div>
      </div>

      <div className="absolute bottom-8 mono text-[8px] text-muted-foreground/30 uppercase tracking-[0.5em]">
        PC_SYSTEM_ERROR // SECTOR_UNKNOWN
      </div>
    </div>
  );
}
