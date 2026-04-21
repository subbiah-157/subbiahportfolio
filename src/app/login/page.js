"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { toast, Toaster } from "react-hot-toast";
import { 
  FaEnvelope, 
  FaLock, 
  FaShieldAlt, 
  FaArrowRight, 
  FaPaperPlane,
  FaKey,
  FaHome,
  FaArrowLeft,
  FaClock,
  FaEye,
  FaEyeSlash
} from "react-icons/fa";
import "./Login.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [mode, setMode] = useState("password");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [timeLeft, setTimeLeft] = useState(120);
  const timerRef = useRef(null);
  const router = useRouter();

  useEffect(() => {
    if (otpSent && timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      clearInterval(timerRef.current);
    }

    return () => clearInterval(timerRef.current);
  }, [otpSent, timeLeft]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  // PASSWORD LOGIN
  const login = async () => {
    if (!email || !password) {
      toast.error("Please fill in all fields");
      return;
    }
    
    setIsLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email.trim().toLowerCase(),
          password,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        toast.success("Login successful!");
        router.push("/dashboard");
      } else {
        toast.error(data.error || "Login failed");
      }
    } catch (error) {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  // SEND OTP
  const sendOtp = async () => {
    if (!email) {
      toast.error("Please enter your email");
      return;
    }

    setIsLoading(true);

    try {
      const res = await fetch("/api/auth/send-otp", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email.trim().toLowerCase(),
        }),
      });

      const data = await res.json();

      if (res.ok) {
        toast.success("OTP sent to your email");
        setOtpSent(true);
        setTimeLeft(120); // Reset timer to 2 minutes
      } else {
        toast.error(data.error || "Failed to send OTP");
      }
    } catch (error) {
      toast.error("Failed to send OTP.");
    } finally {
      setIsLoading(false);
    }
  };

  // VERIFY OTP
  const verifyOtp = async () => {
    if (!otp) {
      toast.error("Please enter the OTP");
      return;
    }

    if (timeLeft === 0) {
      toast.error("OTP has expired. Please request a new one.");
      return;
    }

    setIsLoading(true);

    try {
      const res = await fetch("/api/auth/verify-otp", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email.trim().toLowerCase(),
          otp,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        toast.success("Verification successful!");
        router.push("/dashboard");
      } else {
        toast.error(data.error || "Verification failed");
      }
    } catch (error) {
      toast.error("Verification failed.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="login-container">
      <Toaster 
        position="top-center"
        toastOptions={{
          style: {
            background: '#1e293b',
            color: '#fff',
            borderRadius: '12px',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            backdropFilter: 'blur(10px)',
          },
        }}
      />
      
      {/* Home Button Corner */}
      <motion.button 
        className="home-back-btn"
        onClick={() => router.push("/")}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <FaHome />
      </motion.button>

      <div className="login-glow-1" />
      <div className="login-glow-2" />
      
      <motion.div 
        className="login-card"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="login-header">
          <motion.div 
            className="login-avatar"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
          >
            SM
          </motion.div>
          
          <motion.h2 
            className="login-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            Welcome <span className="highlight">Back</span>
          </motion.h2>
          <motion.p 
            className="login-desc"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            Sign in to manage your professional portfolio dashboard.
          </motion.p>
        </div>

        {!otpSent && (
          <div className="mode-toggle">
            <button 
              className={`toggle-btn ${mode === "password" ? "active" : ""}`}
              onClick={() => setMode("password")}
            >
              Password
            </button>
            <button 
              className={`toggle-btn ${mode === "otp" ? "active" : ""}`}
              onClick={() => setMode("otp")}
            >
              OTP Login
            </button>
          </div>
        )}

        <div className="login-form">
          <AnimatePresence mode="wait">
            {!otpSent ? (
              <motion.div
                key="step-1-email"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="form-group"
              >
                <div className="input-wrapper">
                  <FaEnvelope className="input-icon" />
                  <input
                    className="login-input"
                    type="email"
                    placeholder="Email Address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>

                {mode === "password" ? (
                  <div className="form-group" style={{ marginTop: '0' }}>
                    <div className="input-wrapper">
                      <FaLock className="input-icon" />
                      <input
                        className="login-input"
                        type={showPassword ? "text" : "password"}
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                      />
                      <button
                        type="button"
                        className="password-toggle-btn"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? <FaEyeSlash /> : <FaEye />}
                      </button>
                    </div>
                    <button 
                      className="login-button" 
                      onClick={login}
                      disabled={isLoading}
                    >
                      {isLoading ? "Signing in..." : "Login"}
                      {!isLoading && <FaArrowRight />}
                    </button>
                  </div>
                ) : (
                  <button 
                    className="login-button otp-send-btn" 
                    onClick={sendOtp}
                    disabled={isLoading}
                  >
                    {isLoading ? "Sending Code..." : "Send Verification Code"}
                    {!isLoading && <FaPaperPlane />}
                  </button>
                )}
              </motion.div>
            ) : (
              <motion.div
                key="step-2-otp"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="form-group"
              >
                <div className="input-wrapper" style={{ opacity: 0.6 }}>
                  <FaEnvelope className="input-icon" />
                  <input
                    className="login-input"
                    type="email"
                    value={email}
                    disabled
                  />
                  <button 
                    onClick={() => { setOtpSent(false); setOtp(""); }}
                    style={{ position: 'absolute', right: '12px', background: 'none', border: 'none', color: '#818cf8', cursor: 'pointer', fontSize: '13px' }}
                  >
                    Edit
                  </button>
                </div>

                <div className="input-wrapper">
                  <FaShieldAlt className="input-icon" />
                  <input
                    className="login-input"
                    type="text"
                    placeholder="Enter 6-digit OTP"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    autoFocus
                  />
                  {timeLeft > 0 && (
                    <div style={{ position: 'absolute', right: '16px', color: timeLeft < 30 ? '#ef4444' : '#64748b', fontSize: '12px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <FaClock size={10} />
                      {formatTime(timeLeft)}
                    </div>
                  )}
                </div>

                <button 
                  className="login-button" 
                  onClick={verifyOtp}
                  disabled={isLoading || timeLeft === 0}
                  style={{ opacity: timeLeft === 0 ? 0.6 : 1 }}
                >
                  {timeLeft === 0 ? "OTP Expired" : (isLoading ? "Verifying..." : "Verify & Login")}
                  {!isLoading && timeLeft > 0 && <FaKey />}
                </button>

                {timeLeft === 0 && (
                  <button 
                    className="toggle-btn"
                    onClick={sendOtp}
                    disabled={isLoading}
                    style={{ color: '#818cf8', marginTop: '4px', textDecoration: 'underline' }}
                  >
                    Resend Verification Code
                  </button>
                )}

                <button 
                  className="toggle-btn"
                  onClick={() => { setOtpSent(false); setOtp(""); }}
                  style={{ marginTop: '8px', fontSize: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
                >
                  <FaArrowLeft /> Back to start
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}