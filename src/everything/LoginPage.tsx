
"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Heart, Lock, Sparkles } from "lucide-react";

type LoginPageProps = {
  onUnlock: () => void;
};

export default function LoginPage({ onUnlock }: LoginPageProps) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const SECRET_PASSWORD = "forever";

  const handleUnlock = () => {
    if (password.trim() === SECRET_PASSWORD) {
      setError("");
      onUnlock();
    } else {
      setError(
        "Oops! That's not the right password. Try again, my love. ❤️"
      );
    }
  };

  return (
    <main className="cinematic-bg relative flex min-h-screen items-center justify-center overflow-hidden px-5 py-10">

      {/* Background Glow */}
      <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-rose-900/10 blur-[120px]" />

      {/* Floating Hearts */}
      {Array.from({ length: 12 }).map((_, index) => (
        <motion.div
          key={index}
          className="absolute text-rose-400/30"
          initial={{
            y: "110vh",
            x: `${(index * 37) % 100}vw`,
            opacity: 0,
          }}
          animate={{
            y: "-10vh",
            opacity: [0, 0.7, 0],
          }}
          transition={{
            duration: 8 + (index % 5),
            repeat: Infinity,
            delay: index * 0.7,
            ease: "linear",
          }}
        >
          <Heart
            size={14 + (index % 3) * 8}
            fill="currentColor"
          />
        </motion.div>
      ))}

      {/* Login Card */}
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1 }}
        className="romantic-border relative z-10 w-full max-w-md rounded-3xl bg-black/40 px-7 py-12 text-center backdrop-blur-xl sm:px-10"
      >
        {/* Heart Icon */}
        <motion.div
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="mx-auto mb-7 flex h-16 w-16 items-center justify-center rounded-full border border-rose-400/30 bg-rose-500/10"
        >
          <Heart
            size={30}
            className="text-rose-400"
            fill="currentColor"
          />
        </motion.div>

        {/* Subtitle */}
        <div className="mb-3 flex items-center justify-center gap-2 text-xs uppercase tracking-[0.35em] text-rose-300">
          <Sparkles size={14} />
          A Special Surprise
          <Sparkles size={14} />
        </div>

        {/* Main Heading */}
        <h1 className="glow-text mb-5 font-serif text-4xl leading-tight text-white sm:text-5xl">
          A Little World
          <span className="mt-2 block italic text-rose-300">
            For You
          </span>
        </h1>

        {/* Description */}
        <p className="mx-auto mb-9 max-w-sm text-sm leading-7 text-rose-100/60">
          Somewhere between a thousand ordinary moments,
          you became someone extraordinary to me.
        </p>

        {/* Password Input */}
        <div className="mb-4 flex items-center gap-3 rounded-xl border border-rose-300/20 bg-white/[0.04] px-4 py-1 focus-within:border-rose-400/70">
          <Lock
            size={18}
            className="shrink-0 text-rose-300"
          />

          <input
            type="password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setError("");
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                handleUnlock();
              }
            }}
            placeholder="Enter Your Secret Password..."
            className="w-full bg-transparent py-4 text-sm text-white outline-none placeholder:text-rose-100/30"
          />
        </div>

        {/* Error Message */}
        {error && (
          <p className="mb-4 text-sm text-rose-400">
            {error}
          </p>
        )}

        {/* Unlock Button */}
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={handleUnlock}
          className="flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-rose-700 to-rose-500 px-5 py-4 text-sm font-semibold tracking-wide text-white shadow-lg shadow-rose-900/30 transition hover:shadow-rose-500/30"
        >
          Unlock My Surprise
          <Heart size={17} fill="currentColor" />
        </motion.button>

        {/* Footer */}
        <p className="mt-8 text-xs tracking-wide text-rose-100/35">
          This little universe has been waiting for you. ❤️
        </p>
      </motion.div>
    </main>
  );
}
