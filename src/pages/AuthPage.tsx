import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { Plane, Shield, Zap } from "lucide-react";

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

  const handleResend = () => {
    setCountdown(30);
  };

  const handleVerify = () => {
    if (otp.length === 6) {
      setIsVerified(true);
      setTimeout(() => {
        window.location.href = "/onboarding";
      }, 1200);
    }
  };

  return (
    <div className="min-h-screen gradient-hero flex items-center justify-center relative overflow-hidden">
      {/* Scan line effect */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-[0.03]">
        <div className="w-full h-px bg-primary animate-scan-line" />
      </div>

      {/* Radar grid */}
      <div className="absolute inset-0 radar-grid opacity-30" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-md px-6"
      >
        {/* Logo */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-center mb-10"
        >
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/30 flex items-center justify-center neon-shadow">
              <Plane className="w-6 h-6 text-primary" />
            </div>
            <h1 className="text-3xl font-bold font-display gradient-neon-text">Catch Flights</h1>
          </div>
          <p className="text-muted-foreground text-sm font-mono">AUTONOMOUS AI TRAVEL AGENCY</p>
        </motion.div>

        {/* Auth card */}
        <div className="glass-surface rounded-2xl p-8 border-glow">
          <AnimatePresence mode="wait">
            {!otpSent ? (
              <motion.div
                key="email"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="space-y-6"
              >
                <div>
                  <h2 className="text-xl font-semibold font-display text-foreground mb-1">Access Terminal</h2>
                  <p className="text-muted-foreground text-sm">Enter your email to initialize agent</p>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-mono text-muted-foreground uppercase tracking-wider">Email Address</label>
                  <input
                    ref={inputRef}
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="pilot@catchflights.ai"
                    className="w-full h-12 px-4 rounded-lg bg-secondary border border-border text-foreground placeholder:text-muted-foreground/50 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all"
                    onKeyDown={(e) => e.key === "Enter" && handleSendOtp()}
                  />
                </div>

                <Button variant="neon" className="w-full h-12 text-base" onClick={handleSendOtp}>
                  <Zap className="w-4 h-4 mr-2" />
                  Initialize Access
                </Button>

                <div className="flex items-center gap-2 text-xs text-muted-foreground justify-center">
                  <Shield className="w-3 h-3" />
                  <span className="font-mono">Passwordless • OTP Secured</span>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="otp"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="space-y-6"
              >
                <div>
                  <h2 className="text-xl font-semibold font-display text-foreground mb-1">Verify Identity</h2>
                  <p className="text-muted-foreground text-sm">
                    6-digit code sent to <span className="text-primary font-mono">{email}</span>
                  </p>
                </div>

                <div className="flex justify-center">
                  <InputOTP maxLength={6} value={otp} onChange={setOtp}>
                    <InputOTPGroup className="gap-2">
                      {[0, 1, 2, 3, 4, 5].map((i) => (
                        <InputOTPSlot
                          key={i}
                          index={i}
                          className="w-12 h-14 rounded-lg bg-secondary border-border text-foreground text-xl font-mono font-bold"
                        />
                      ))}
                    </InputOTPGroup>
                  </InputOTP>
                </div>

                <Button
                  variant="neon"
                  className="w-full h-12 text-base"
                  onClick={handleVerify}
                  disabled={otp.length !== 6}
                >
                  {isVerified ? (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="flex items-center gap-2"
                    >
                      ✓ Authenticated
                    </motion.span>
                  ) : (
                    "Verify & Launch"
                  )}
                </Button>

                <div className="text-center">
                  {countdown > 0 ? (
                    <p className="text-xs text-muted-foreground font-mono">
                      Resend in <span className="text-primary">{countdown}s</span>
                    </p>
                  ) : (
                    <button onClick={handleResend} className="text-xs text-primary font-mono hover:underline">
                      Resend Code
                    </button>
                  )}
                </div>

                <button
                  onClick={() => { setOtpSent(false); setOtp(""); }}
                  className="text-xs text-muted-foreground hover:text-foreground font-mono w-full text-center"
                >
                  ← Change email
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer tagline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="text-center text-xs text-muted-foreground/60 mt-8 font-mono"
        >
          Zero-touch travel • Agentic AI • 2026
        </motion.p>
      </motion.div>
    </div>
  );
};

export default AuthPage;
