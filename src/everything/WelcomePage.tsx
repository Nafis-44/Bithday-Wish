
"use client";

import { motion } from "motion/react";
import { Heart, Sparkles, ArrowRight } from "lucide-react";

type WelcomePageProps = {
  onContinue: () => void;
};

export default function WelcomePage({ onContinue }: WelcomePageProps) {
  return (
    <main className="cinematic-bg relative flex min-h-screen items-center justify-center overflow-hidden px-5 py-12">

      <div className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-rose-700/10 blur-[120px]" />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="romantic-border relative z-10 w-full max-w-3xl rounded-3xl bg-black/40 px-7 py-14 text-center backdrop-blur-xl sm:px-14"
      >
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="mb-8 flex justify-center"
        >
          <Heart
            size={48}
            fill="currentColor"
            className="text-rose-400 drop-shadow-[0_0_20px_rgba(244,63,94,0.5)]"
          />
        </motion.div>

        <div className="mb-5 flex items-center justify-center gap-2 text-xs uppercase tracking-[0.4em] text-rose-300">
          <Sparkles size={15} />
          A World Made For You
          <Sparkles size={15} />
        </div>

        <h1 className="glow-text mb-8 font-serif text-4xl leading-tight text-white sm:text-6xl">
          Hey, My Love!
          <span className="mt-3 block italic text-rose-300">
            ❤️
          </span>
        </h1>

        <div className="mx-auto max-w-xl space-y-5 text-sm leading-8 text-rose-100/70 sm:text-base">
          <p>
            I don't know if words will ever be enough to express
            how special you are to me.
          </p>

          <p>
            But today, I wanted to create something a little different.
            A tiny world filled with words, wishes, and feelings
            that remind me of you.
          </p>

          <p>
            So take your time, smile a little, and enjoy every moment.
          </p>
        </div>

        <motion.button
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          onClick={onContinue}
          className="mx-auto mt-10 flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-rose-700 to-rose-500 px-8 py-4 text-sm font-semibold tracking-wide text-white shadow-lg shadow-rose-900/30 transition hover:shadow-rose-500/30"
        >
          Let's Explore Our Little World
          <ArrowRight size={18} />
        </motion.button>

        <p className="mt-8 text-xs tracking-widest text-rose-100/30">
          MADE WITH LOVE, JUST FOR YOU
        </p>
      </motion.div>
    </main>
  );
}
