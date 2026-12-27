
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Gift, Heart, Sparkles, Stars } from "lucide-react";

export default function MysteryGift() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className="cinematic-bg relative flex min-h-screen items-center justify-center overflow-hidden px-5 py-24">
      {/* Background Glow */}
      <div className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-rose-700/15 blur-[120px]" />

      <div className="relative z-10 mx-auto w-full max-w-3xl text-center">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="mb-5 flex items-center justify-center gap-2 text-xs uppercase tracking-[0.35em] text-rose-300">
            <Sparkles size={15} />
            A Little Secret
            <Sparkles size={15} />
          </div>

          <h2 className="glow-text font-serif text-4xl text-white sm:text-6xl">
            A Mystery
            <span className="mt-3 block italic text-rose-300">
              Gift For You
            </span>
          </h2>

          <p className="mt-6 text-sm leading-7 text-rose-100/60 sm:text-base">
            There's something special waiting inside.
            Are you curious to discover it?
          </p>
        </motion.div>

        {/* Gift Box */}
        <motion.button
          type="button"
          onClick={() => setIsOpen(true)}
          disabled={isOpen}
          whileHover={!isOpen ? { scale: 1.08, y: -8 } : {}}
          whileTap={!isOpen ? { scale: 0.95 } : {}}
          className="mx-auto mt-14 flex flex-col items-center outline-none"
          aria-label="Open your mystery gift"
        >
          <motion.div
            animate={
              isOpen
                ? { scale: 0.8, opacity: 0, y: 30 }
                : { y: [0, -12, 0] }
            }
            transition={
              isOpen
                ? { duration: 0.5 }
                : { duration: 2, repeat: Infinity }
            }
            className="relative flex h-44 w-44 items-center justify-center rounded-3xl border border-rose-300/30 bg-gradient-to-br from-rose-700 to-[#3b0b1d] shadow-[0_0_60px_rgba(225,29,72,0.25)] sm:h-52 sm:w-52"
          >
            {/* Ribbon Vertical */}
            <div className="absolute inset-y-0 left-1/2 w-7 -translate-x-1/2 bg-gradient-to-r from-amber-300 via-yellow-100 to-amber-400" />

            {/* Ribbon Horizontal */}
            <div className="absolute left-0 top-1/2 h-7 w-full -translate-y-1/2 bg-gradient-to-b from-amber-300 via-yellow-100 to-amber-400" />

            {/* Gift Icon */}
            <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full bg-rose-950/80">
              <Gift size={35} className="text-amber-200" />
            </div>

            {/* Gift Bow */}
            <div className="absolute -top-5 left-1/2 z-20 flex -translate-x-1/2 gap-1">
              <div className="h-9 w-9 rounded-full border-[6px] border-amber-300" />
              <div className="h-9 w-9 rounded-full border-[6px] border-amber-300" />
            </div>
          </motion.div>

          {!isOpen && (
            <p className="mt-9 text-xs font-semibold tracking-[0.3em] text-rose-300">
              TAP TO OPEN YOUR GIFT ❤️
            </p>
          )}
        </motion.button>

        {/* Gift Surprise */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
              className="romantic-border mx-auto mt-10 max-w-2xl rounded-3xl bg-gradient-to-br from-[#260d19] to-[#10070d] p-7 text-center sm:p-12"
            >
              <motion.div
                initial={{ scale: 0, rotate: -30 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.3, type: "spring" }}
                className="mb-7 flex justify-center"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-full border border-rose-400/30 bg-rose-500/10">
                  <Heart
                    size={30}
                    fill="currentColor"
                    className="text-rose-300"
                  />
                </div>
              </motion.div>

              <div className="mb-4 flex items-center justify-center gap-2 text-xs uppercase tracking-[0.3em] text-rose-300">
                <Stars size={15} />
                A Promise From My Heart
                <Stars size={15} />
              </div>

              <h3 className="glow-text mb-6 font-serif text-3xl italic text-white sm:text-4xl">
                A Little Promise
              </h3>

              <p className="mb-6 font-serif text-lg italic leading-8 text-rose-200 sm:text-xl">
                Not a gift you can hold, but a promise you can feel.
              </p>

              <p className="mx-auto max-w-lg text-sm leading-8 text-rose-100/70 sm:text-base">
                I promise to respect your dreams, appreciate your little
                moments, listen when you need someone, and never take
                your presence for granted.
              </p>

              <p className="mt-7 font-serif text-lg italic text-rose-300">
                Always with honesty and care. ❤️
              </p>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="mt-8 flex justify-center"
              >
                <Heart
                  size={20}
                  fill="currentColor"
                  className="text-rose-400"
                />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
