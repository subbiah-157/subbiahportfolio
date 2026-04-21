// Singleton pattern for OTP store to persist during Next.js hot reloads (dev mode)
const otpStore = global.otpStore || new Map();

if (process.env.NODE_ENV !== "production") {
  global.otpStore = otpStore;
}

export default otpStore;