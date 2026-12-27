
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import confetti from "canvas-confetti";
import { Cake, Heart, Sparkles, PartyPopper } from "lucide-react";

export default function BirthdayCelebration() {
  const [celebrated, setCelebrated] = useState(false);

  const handleCelebration = () => {
    setCelebrated(true);

    confetti({
      particleCount: 180,
      spread: 100,
      origin: { y: 0.6 },
      colors: ["#fb7185", "#fbbf24", "#ffffff", "#e879f9"],
    });

    setTimeout(() => {
      confetti({
        particleCount: 100,
        spread: 120,
        origin: { y: 0.5 },
      });
    }, 400);
  };

  return (
    <section className="cinematic-bg relative flex min-h-screen items-center justify-center overflow-hidden px-5 py-24">
      {/* Background Glow */}
      <div className="absolute left-1/2 top-1/2 h-[450px] w-[450px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-rose-700/15 blur-[130px]" />

      <div className="relative z-10 mx-auto w-full max-w-4xl text-center">

        {/* Small Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-7 flex items-center justify-center gap-2 text-xs uppercase tracking-[0.35em] text-rose-300"
        >
          <Sparkles size={15} />
          Today Is All About You
          <Sparkles size={15} />
        </motion.div>

        {/* Main Heading */}
        <motion.h2
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="glow-text font-serif text-5xl leading-tight text-white sm:text-7xl"
        >
          Happy Birthday
          <span className="mt-3 block italic text-rose-300">
            My Love!
          </span>
        </motion.h2>

        {/* Birthday Cake */}
        <motion.div
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="relative mx-auto my-14 flex h-64 w-64 items-center justify-center"
        >
          <div className="absolute inset-0 rounded-full bg-rose-500/10 blur-3xl" />

          <div className="relative flex flex-col items-center">
            {/* Candle */}
            <div className="relative z-20 mb-[-2px] h-12 w-3 rounded-t-full bg-gradient-to-r from-rose-200 to-rose-400">
              <motion.div
                animate={{
                  scale: [1, 1.2, 0.9, 1.1, 1],
                  opacity: [1, 0.8, 1],
                }}
                transition={{ duration: 0.8, repeat: Infinity }}
                className="absolute -top-7 left-1/2 h-7 w-5 -translate-x-1/2 rounded-full bg-gradient-to-t from-orange-500 to-yellow-200 blur-[1px]"
              />
            </div>

            {/* Cake Top */}
            <div className="relative z-10 h-16 w-44 rounded-t-2xl border-b-4 border-rose-300/40 bg-gradient-to-b from-rose-300 to-rose-500 shadow-[0_0_30px_rgba(244,63,94,0.25)]">
              <div className="absolute -bottom-2 left-0 flex w-full justify-around">
                {[1, 2, 3, 4, 5].map((item) => (
                  <div
                    key={item}
                    className="h-5 w-5 rounded-b-full bg-rose-200"
                  />
                ))}
              </div>
            </div>

            {/* Cake Bottom */}
            <div className="h-20 w-52 rounded-b-2xl border-t-4 border-amber-100/30 bg-gradient-to-b from-[#9f3151] to-[#5b1630] shadow-[0_15px_35px_rgba(0,0,0,0.4)]">
              <div className="flex h-full items-center justify-center">
                <Heart
                  size={30}
                  fill="currentColor"
                  className="text-rose-200"
                />
              </div>
            </div>

            {/* Cake Plate */}
            <div className="h-3 w-60 rounded-full bg-gradient-to-b from-gray-200 to-gray-500 shadow-lg" />
          </div>
        </motion.div>

        {/* Birthday Message */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="romantic-border mx-auto max-w-2xl rounded-3xl bg-black/30 p-7 backdrop-blur-xl sm:p-10"
        >
          <Cake
            size={28}
            className="mx-auto mb-5 text-rose-300"
          />

          <p className="font-serif text-xl leading-9 text-white sm:text-2xl">
            May this beautiful day mark the beginning of another
            wonderful chapter filled with happiness, laughter,
            and endless love.
          </p>

          <p className="mt-6 text-sm leading-7 text-rose-200/60">
            You deserve a lifetime of beautiful moments.
            Keep smiling, keep shining, and never stop being you.
          </p>

          <p className="mt-6 font-serif text-lg italic text-rose-300">
            Happy Birthday, My Favorite Person! ❤️
          </p>
        </motion.div>

        {/* Celebration Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleCelebration}
          className="mx-auto mt-10 flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-rose-700 to-rose-500 px-9 py-4 text-sm font-semibold tracking-wide text-white shadow-lg shadow-rose-900/30 transition hover:shadow-rose-500/30"
        >
          <PartyPopper size={19} />
          {celebrated ? "Let's Celebrate Again!" : "Celebrate This Day!"}
          <Heart size={17} fill="currentColor" />
        </motion.button>

        <AnimatePresence>
          {celebrated && (
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-7 font-serif text-xl italic text-rose-300"
            >
              Today, the whole world celebrates you! ✨
            </motion.p>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
