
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

const letter = `To The One Who Has Become My Happiest Feeling ❤️

My Love,

If I could put everything I feel for you into words, I would still probably fall short. Some emotions are simply too beautiful and too deep to be explained. But today, on your special day, I want to give my feelings a voice.

I never imagined that someone could become this important to me. Somewhere between our conversations, your smile, your little habits, and all those ordinary moments, you slowly became someone my heart started looking for in everything.

There were times when I wasn't sure what place I had in your heart. I had so many feelings, so many things I wanted to say, and so many little hopes that I kept quietly inside me. I waited, I wondered, and sometimes I found myself wishing that one day you would feel the same way I did.

And then came a moment that meant more to me than you might ever realize.

When you assured me that you love me too, something inside me felt peaceful. It wasn't just happiness. It was the feeling of finally knowing that the person who had become so special to my heart feels something special for me too.

I don't think you will ever fully understand how much that means to me.

You have no idea how beautiful it feels to know that my feelings are not just mine anymore. That somewhere in this big world, there is someone whose heart has a place for me too.

I don't expect our journey to be perfect. We will have beautiful days, difficult days, silly arguments, endless conversations, and moments when we might not understand each other immediately. But I hope we always choose to communicate, understand, forgive, and hold on to the love that brought us together.

I want to celebrate your happiest moments, listen to you on your hardest days, support your dreams, respect your opinions, and appreciate even the smallest things about you.

I want to know the little things that make you happy. I want to hear about your dreams, your fears, your random thoughts, and all the stories you might never tell anyone else.

And most importantly, I want you to feel safe being yourself around me. You never have to pretend, hide your emotions, or be someone you are not.

I cannot promise that I will always have the perfect words or that I will never make mistakes. But I can promise to keep learning how to love you better, to respect your feelings, to be honest with you, and to never take your presence for granted.

I don't know exactly what the future has written for us. But I know what I wish for.

I wish for more birthdays together, more memories to look back on, more reasons to smile, more late-night conversations, and countless little moments that slowly become our favourite memories.

And if I ever get to look back on this chapter of my life years from now, I hope I will find countless beautiful memories with you in them.

On your birthday, I wish you a life full of happiness, peace, success, and everything your beautiful heart dreams of. May you never lose that smile that makes my ordinary days feel extraordinary.

Thank you for coming into my life. Thank you for making my feelings feel understood. And thank you for giving me a reason to believe that sometimes, the things our hearts quietly wish for really do find their way to us.

If there is one thing I want you to remember, it is this:

You are not just someone I love. You are someone I want to keep choosing, appreciating, understanding, and making beautiful memories with.

Happy Birthday, My Love. ❤️

May this be the beginning of countless beautiful chapters for us.

With all the love my heart can hold,

Yours, with a heart full of happiness. ❤️`;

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
          whileInView={{ opacity: 1, y: 0 }}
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
