
"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Heart,
  Mail,
  Sparkles,
  Feather,
  LockKeyhole,
} from "lucide-react";

const letter = `To Someone Who Means More Than Words Can Say ❤️

My Love,

I don't know if I will ever find the perfect words to explain what you mean to me. Maybe some feelings are simply too deep to fit into sentences. But today, I want to try.

You know, I never planned to feel this way about you. Somewhere along the way, your little things became important to me. Your smile, your presence, your words, even the smallest moments involving you started meaning more than you could ever imagine.

I know your heart has its own story. There are memories, feelings, and someone who once meant a lot to you. I understand that some emotions don't disappear just because time passes. And I would never want you to feel that you have to forget someone or your past just to make room for me.

But there is something I wish you knew.

I like you. Not because I expect something in return, but simply because my heart found something beautiful in you.

Sometimes, I wonder if you will ever understand how much happiness a little conversation with you can bring me. How a simple message from you can make an ordinary day feel special. And how, without even trying, you have become someone I genuinely care about.

I won't pretend that I never feel a little sad. Sometimes, I do. Not because I blame you, but because feelings are not always easy to carry when you don't know where you stand in someone's heart.

Still, I don't want my feelings to become a burden on you. I don't want you to feel pressured, confused, or responsible for my emotions.

I just want to be someone whose presence brings you peace. Someone you can talk to without hesitation, someone who listens, understands, respects your feelings, and wishes nothing but beautiful things for you.

I don't know what tomorrow holds for us. I don't know whether our story will become something beautiful or remain a collection of unspoken feelings.

But one thing I know for sure:

You are someone I am genuinely happy to have met.

If life ever gives us a chance to create something beautiful together, I would love to make every moment worth remembering. And if things turn out differently, I will still be grateful that my heart got to feel something this sincere.

On your birthday, I don't wish to become the reason behind every smile on your face. I just hope life gives you countless reasons to smile, even on the days when I am not around.

May your dreams come true. May your heart find peace. May you always be surrounded by kindness, happiness, and people who truly value you.

And if you ever wonder whether someone silently wishes the best for you, remember that somewhere, there is a heart that genuinely does.

Happy Birthday, My Love.

With feelings I could never fully put into words,

Someone who simply wishes to see you happy. ❤️`;

export default function LoveLetter() {
  const [isOpen, setIsOpen] = useState(false);
  const [displayedText, setDisplayedText] = useState("");

  useEffect(() => {
    if (!isOpen) return;

    let position = 0;

    const typingInterval = setInterval(() => {
      position += 3;
      setDisplayedText(letter.slice(0, position));

      if (position >= letter.length) {
        clearInterval(typingInterval);
      }
    }, 25);

    return () => clearInterval(typingInterval);
  }, [isOpen]);

  return (
    <section className="cinematic-bg relative min-h-screen overflow-hidden px-5 py-24 sm:py-32">
      {/* Background Glow */}
      <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-rose-700/10 blur-[130px]" />

      <div className="relative z-10 mx-auto max-w-4xl">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="mb-16 text-center"
        >
          <div className="mb-5 flex items-center justify-center gap-2 text-xs uppercase tracking-[0.35em] text-rose-300">
            <Feather size={16} />
            A Few Words From My Heart
            <Feather size={16} />
          </div>

          <h2 className="glow-text font-serif text-4xl text-white sm:text-6xl">
            The Final Letter
            <span className="mt-3 block italic text-rose-300">
              From My Heart
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-rose-100/50 sm:text-base">
            Some feelings are too precious to be spoken.
            So I decided to write them instead.
          </p>
        </motion.div>

        {/* Envelope */}
        {!isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            className="flex flex-col items-center"
          >
            <motion.button
              type="button"
              onClick={() => setIsOpen(true)}
              whileHover={{ scale: 1.06, y: -8 }}
              whileTap={{ scale: 0.95 }}
              className="group relative flex h-52 w-72 items-center justify-center rounded-2xl border border-rose-300/30 bg-gradient-to-br from-[#641c35] via-[#351020] to-[#180911] shadow-[0_20px_80px_rgba(225,29,72,0.2)] outline-none sm:h-64 sm:w-96"
            >
              {/* Envelope Flap */}
              <div className="absolute inset-x-0 top-0 h-0 border-x-[144px] border-t-[100px] border-x-transparent border-t-rose-400/20 sm:border-x-[192px] sm:border-t-[125px]" />

              {/* Envelope Heart */}
              <motion.div
                animate={{ scale: [1, 1.15, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full border border-rose-200/30 bg-rose-950/70 shadow-lg"
              >
                <Heart
                  size={32}
                  fill="currentColor"
                  className="text-rose-300"
                />
              </motion.div>

              {/* Envelope Label */}
              <div className="absolute bottom-5 left-0 right-0 text-center">
                <p className="font-serif text-sm italic tracking-widest text-rose-100/80">
                  A Letter For You
                </p>
              </div>
            </motion.button>

            <motion.div
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="mt-9 flex items-center gap-2 text-xs tracking-[0.3em] text-rose-300"
            >
              <Mail size={15} />
              OPEN YOUR LETTER
              <Heart size={14} />
            </motion.div>

            <p className="mt-5 text-xs text-rose-100/35">
              A little something written just for you.
            </p>
          </motion.div>
        )}

        {/* Opened Letter */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1 }}
              className="romantic-border mx-auto overflow-hidden rounded-3xl bg-gradient-to-br from-[#1e0b14] to-[#10070d] shadow-[0_20px_80px_rgba(0,0,0,0.4)]"
            >
              {/* Letter Top */}
              <div className="border-b border-rose-300/15 px-6 py-8 text-center sm:px-12">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.4, type: "spring" }}
                  className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-rose-300/30 bg-rose-500/10"
                >
                  <Heart
                    size={27}
                    fill="currentColor"
                    className="text-rose-300"
                  />
                </motion.div>

                <p className="flex items-center justify-center gap-2 text-xs uppercase tracking-[0.3em] text-rose-300">
                  <Sparkles size={14} />
                  Written With Love
                  <Sparkles size={14} />
                </p>

                <h3 className="mt-4 font-serif text-2xl italic text-white sm:text-3xl">
                  A Letter From My Heart
                </h3>
              </div>

              {/* Letter Body */}
              <div className="px-6 py-9 sm:px-12 sm:py-12">
                <div className="min-h-[300px] whitespace-pre-wrap font-serif text-sm leading-8 text-rose-100/80 sm:text-base sm:leading-9">
                  {displayedText}
                  {displayedText.length < letter.length && (
                    <motion.span
                      animate={{ opacity: [1, 0, 1] }}
                      transition={{ duration: 0.8, repeat: Infinity }}
                      className="ml-1 inline-block text-rose-300"
                    >
                      |
                    </motion.span>
                  )}
                </div>

                {displayedText.length === letter.length && (
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1 }}
                    className="mt-12 border-t border-rose-300/20 pt-8 text-center"
                  >
                    <Heart
                      size={25}
                      fill="currentColor"
                      className="mx-auto mb-5 text-rose-400"
                    />

                    <p className="font-serif text-xl italic text-rose-300">
                      Some feelings are forever written in the heart. ❤️
                    </p>

                    <p className="mt-5 text-xs tracking-[0.25em] text-rose-100/35">
                      END OF MY LITTLE LETTER
                    </p>
                  </motion.div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mt-16 text-center"
        >
          <LockKeyhole
            size={19}
            className="mx-auto mb-4 text-rose-300/50"
          />
          <p className="font-serif text-sm italic text-rose-100/40">
            A little piece of my heart, written only for you.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
