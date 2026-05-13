import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";

import { useAuth } from "@/hooks/use-auth";
import { ArrowRight, Loader2, Mail, UserX, Zap } from "lucide-react";
import { Suspense, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router";
import { AuroraScene } from "@/components/AuroraScene";

interface AuthProps {
  redirectAfterAuth?: string;
}

function Auth({ redirectAfterAuth }: AuthProps = {}) {
  const { isLoading: authLoading, isAuthenticated, signIn } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState<"signIn" | { email: string }>("signIn");
  const [otp, setOtp] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!authLoading && isAuthenticated) {
      const redirect = redirectAfterAuth || "/";
      navigate(redirect);
    }
  }, [authLoading, isAuthenticated, navigate, redirectAfterAuth]);
  const handleEmailSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsLoading(true);
    setError(null);
    try {
      const formData = new FormData(event.currentTarget);
      await signIn("email-otp", formData);
      setStep({ email: formData.get("email") as string });
      setIsLoading(false);
    } catch (error) {
      console.error("Email sign-in error:", error);
      setError(
        error instanceof Error
          ? error.message
          : "Failed to send verification code. Please try again.",
      );
      setIsLoading(false);
    }
  };

  const handleOtpSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsLoading(true);
    setError(null);
    try {
      const formData = new FormData(event.currentTarget);
      await signIn("email-otp", formData);

      console.log("signed in");

      const redirect = redirectAfterAuth || "/";
      navigate(redirect);
    } catch (error) {
      console.error("OTP verification error:", error);

      setError("The verification code you entered is incorrect.");
      setIsLoading(false);

      setOtp("");
    }
  };

  const handleGuestLogin = async () => {
    setIsLoading(true);
    setError(null);
    try {
      console.log("Attempting anonymous sign in...");
      await signIn("anonymous");
      console.log("Anonymous sign in successful");
      const redirect = redirectAfterAuth || "/";
      navigate(redirect);
    } catch (error) {
      console.error("Guest login error:", error);
      console.error("Error details:", JSON.stringify(error, null, 2));
      setError(`Failed to sign in as guest: ${error instanceof Error ? error.message : 'Unknown error'}`);
      setIsLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col font-sans bg-background overflow-hidden">
      <AuroraScene className="fixed inset-0 -z-10" />
      
      {/* Auth Content */}
      <div className="flex-1 flex items-center justify-center p-6">
        <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="w-full max-w-[420px]"
        >
        <div className="glass-card overflow-hidden shadow-2xl shadow-primary/10">
          {step === "signIn" ? (
            <>
              <CardHeader className="text-center pt-10 pb-6">
              <div className="flex justify-center mb-6">
                    <button 
                        onClick={() => navigate("/")}
                        className="relative h-14 w-14 overflow-hidden rounded-2xl bg-primary/20 flex items-center justify-center hover:scale-110 transition-transform group"
                    >
                         <img src="/assets/postw.png" alt="PostCraft" className="h-10 w-10 object-contain" />
                         <div className="absolute inset-0 bg-primary/10 group-hover:animate-pulse" />
                    </button>
                  </div>
                <CardTitle className="text-3xl font-black tracking-tight text-foreground">Protocol Access</CardTitle>
                <CardDescription className="text-muted-foreground mt-2 font-medium">
                  Enter your terminal address to synchronize
                </CardDescription>
              </CardHeader>
              <form onSubmit={handleEmailSubmit}>
                <CardContent className="px-8 pb-10">
                  <div className="space-y-6">
                    <div className="relative flex items-center gap-3">
                        <div className="relative flex-1">
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-primary" />
                        <Input
                            name="email"
                            placeholder="operator@network.xyz"
                            type="email"
                            className="h-14 pl-12 bg-background/50 border-border/50 focus:border-primary/50 rounded-xl"
                            disabled={isLoading}
                            required
                        />
                        </div>
                        <Button
                        type="submit"
                        className="h-14 w-14 shrink-0 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/20"
                        disabled={isLoading}
                        >
                        {isLoading ? (
                            <Loader2 className="h-6 w-6 animate-spin" />
                        ) : (
                            <ArrowRight className="h-6 w-6" />
                        )}
                        </Button>
                    </div>

                    {error && (
                        <div className="flex items-center gap-2 p-4 rounded-xl bg-destructive/10 border border-destructive/20 text-destructive text-sm font-bold animate-in fade-in slide-in-from-top-2">
                             <UserX className="h-4 w-4" />
                             {error}
                        </div>
                    )}
                    
                    <div className="pt-4">
                        <div className="relative">
                        <div className="absolute inset-0 flex items-center">
                            <span className="w-full border-t border-border/50" />
                        </div>
                        <div className="relative flex justify-center text-[10px] font-black uppercase tracking-widest">
                            <span className="bg-card px-4 text-muted-foreground">
                            Alternative Flow
                            </span>
                        </div>
                        </div>
                        
                        <Button
                        type="button"
                        variant="outline"
                        className="w-full h-14 mt-6 rounded-xl border-border/50 font-bold uppercase tracking-widest text-xs hover:bg-primary/10 hover:text-primary transition-all group"
                        onClick={handleGuestLogin}
                        disabled={isLoading}
                        >
                        <UserX className="mr-3 h-5 w-5 group-hover:rotate-12 transition-transform" />
                        Continue as Guest
                        </Button>
                    </div>
                  </div>
                </CardContent>
              </form>
            </>
          ) : (
            <>
              <CardHeader className="text-center pt-10 pb-6">
                <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2 text-[10px] font-black uppercase tracking-widest text-primary mx-auto mb-4">
                    <Zap className="h-3 w-3 fill-primary animate-pulse" />
                    Verification Required
                </div>
                <CardTitle className="text-3xl font-black tracking-tight text-foreground">Synchronizing...</CardTitle>
                <CardDescription className="text-muted-foreground mt-2 font-medium">
                  Authorization code sent to <br />
                  <span className="text-primary font-bold">{step.email}</span>
                </CardDescription>
              </CardHeader>
              <form onSubmit={handleOtpSubmit}>
                <CardContent className="px-8 pb-4">
                  <input type="hidden" name="email" value={step.email} />
                  <input type="hidden" name="code" value={otp} />

                  <div className="flex justify-center my-6">
                    <InputOTP
                      value={otp}
                      onChange={setOtp}
                      maxLength={6}
                      disabled={isLoading}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" && otp.length === 6 && !isLoading) {
                          const form = (e.target as HTMLElement).closest("form");
                          if (form) {
                            form.requestSubmit();
                          }
                        }
                      }}
                    >
                      <InputOTPGroup className="gap-2">
                        {Array.from({ length: 6 }).map((_, index) => (
                          <InputOTPSlot key={index} index={index} className="h-14 w-12 rounded-xl bg-background/50 border-border/50 text-xl font-bold" />
                        ))}
                      </InputOTPGroup>
                    </InputOTP>
                  </div>
                  {error && (
                    <p className="p-3 rounded-lg bg-destructive/10 text-destructive text-xs font-bold text-center">
                      {error}
                    </p>
                  )}
                  <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground text-center mt-8">
                    Missing code?{" "}
                    <Button
                      variant="link"
                      className="p-0 h-auto text-primary font-black hover:text-primary/80 transition-colors uppercase tracking-widest text-[10px]"
                      onClick={() => setStep("signIn")}
                    >
                      Retry Session
                    </Button>
                  </p>
                </CardContent>
                <CardFooter className="flex-col gap-4 px-8 pb-10 pt-4">
                  <Button
                    type="submit"
                    className="w-full h-14 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground font-black uppercase tracking-widest text-sm shadow-lg shadow-primary/20"
                    disabled={isLoading || otp.length !== 6}
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="mr-3 h-5 w-5 animate-spin" />
                        Verifying...
                      </>
                    ) : (
                      <>
                        Authorize Session
                        <ArrowRight className="ml-3 h-5 w-5" />
                      </>
                    )}
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={() => setStep("signIn")}
                    disabled={isLoading}
                    className="w-full h-12 rounded-xl text-[10px] font-black uppercase tracking-widest text-muted-foreground hover:text-foreground"
                  >
                    Reset Terminal Address
                  </Button>
                </CardFooter>
              </form>
            </>
          )}

          <div className="py-6 px-8 text-[10px] font-black uppercase tracking-[0.2em] text-center text-muted-foreground/50 bg-background/50 border-t border-border/10">
            Protocol Secured by{" "}
            <a
              href="https://vly.ai"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:text-primary/80 transition-colors"
            >
              VLY.AI
            </a>
          </div>
        </div>
        </motion.div>
      </div>
    </div>
  );
}

export default function AuthPage(props: AuthProps) {
  return (
    <Suspense>
      <Auth {...props} />
    </Suspense>
  );
}

