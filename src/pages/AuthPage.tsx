import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { Plane, Mail } from "lucide-react";

const AuthPage = () => {
  const [email, setEmail] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState("");
  const [countdown, setCountdown] = useState(0);
  const [isVerified, setIsVerified] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (countdown > 0) {
      const t = setTimeout(() => setCountdown(c => c - 1), 1000);
      return () => clearTimeout(t);
    }
  }, [countdown]);

  const handleSendOtp = () => {
    if (!email) return;
    setOtpSent(true);
    setCountdown(30);
  };

  const handleVerify = () => {
    if (otp.length === 6) {
      setIsVerified(true);
      setTimeout(() => { window.location.href = "/onboarding"; }, 1200);
    }
  };

  const handleGoogleSignIn = () => {
    // Mock: redirect to onboarding
    window.location.href = "/onboarding";
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-sm"
      >
        {/* Logo */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-3 mb-3">
            <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center">
              <Plane className="w-7 h-7 text-primary" />
            </div>
          </div>
          <h1 className="text-3xl font-extrabold text-foreground">Catch a Flight</h1>
          <p className="text-muted-foreground mt-1">Agency operator console</p>
        </div>

        {/* Auth card */}
        <div className="bg-card rounded-2xl p-8 shadow-lg border border-border">
          <AnimatePresence mode="wait">
            {!otpSent ? (
              <motion.div key="email" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-5">
                <div>
                  <h2 className="text-xl font-bold text-foreground mb-1">Welcome back</h2>
                  <p className="text-muted-foreground text-sm">Sign in to supervise your AI fleet</p>
                </div>

                {/* Google Sign-In */}
                <Button
                  variant="outline"
                  className="w-full h-12 text-base gap-3"
                  onClick={handleGoogleSignIn}
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"/>
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                  Continue with Google
                </Button>

                <div className="flex items-center gap-3">
                  <div className="flex-1 h-px bg-border" />
                  <span className="text-xs text-muted-foreground">or</span>
                  <div className="flex-1 h-px bg-border" />
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-foreground">Email address</label>
                  <input
                    ref={inputRef}
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full h-12 px-4 rounded-xl bg-secondary border border-border text-foreground placeholder:text-muted-foreground/50 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all"
                    onKeyDown={(e) => e.key === "Enter" && handleSendOtp()}
                  />
                </div>

                <Button className="w-full" onClick={handleSendOtp}>
                  <Mail className="w-5 h-5" />
                  Send Login Code
                </Button>
              </motion.div>
            ) : (
              <motion.div key="otp" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-5">
                <div>
                  <h2 className="text-xl font-bold text-foreground mb-1">Check your email</h2>
                  <p className="text-muted-foreground text-sm">
                    We sent a 6-digit code to <span className="font-semibold text-primary">{email}</span>
                  </p>
                </div>

                <div className="flex justify-center">
                  <InputOTP maxLength={6} value={otp} onChange={setOtp}>
                    <InputOTPGroup className="gap-2">
                      {[0, 1, 2, 3, 4, 5].map((i) => (
                        <InputOTPSlot key={i} index={i} className="w-12 h-14 rounded-xl bg-secondary border-border text-foreground text-xl font-bold" />
                      ))}
                    </InputOTPGroup>
                  </InputOTP>
                </div>

                <Button className="w-full" onClick={handleVerify} disabled={otp.length !== 6}>
                  {isVerified ? "✓ Signed in!" : "Verify Code"}
                </Button>

                <div className="text-center">
                  {countdown > 0 ? (
                    <p className="text-sm text-muted-foreground">Resend in {countdown}s</p>
                  ) : (
                    <button onClick={() => setCountdown(30)} className="text-sm text-primary font-semibold hover:underline">Resend Code</button>
                  )}
                </div>

                <button onClick={() => { setOtpSent(false); setOtp(""); }} className="text-sm text-muted-foreground hover:text-foreground w-full text-center">
                  ← Use a different email
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
};

export default AuthPage;
