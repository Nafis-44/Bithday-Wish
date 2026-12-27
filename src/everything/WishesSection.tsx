
"use client";

import { motion } from "motion/react";
import {
  Heart,
  Sparkles,
  Star,
  Flower2,
  Sun,
  Moon,
} from "lucide-react";

const wishes = [
  {
    number: "01",
    text: "May your eyes always sparkle with happiness.",
    icon: Sparkles,
    meaning: "তোমার চোখ সবসময় আনন্দে ঝলমল করুক।",
  },
  {
    number: "02",
    text: "May every little dream in your heart find its way to reality.",
    icon: Star,
    meaning: "তোমার মনের প্রতিটি ছোট স্বপ্ন বাস্তবে পূর্ণতা পাক।",
  },
  {
    number: "03",
    text: "May you always find reasons to smile, even on the hardest days.",
    icon: Sun,
    meaning: "সবচেয়ে কঠিন দিনগুলোতেও তুমি হাসার কারণ খুঁজে পাও।",
  },
  {
    number: "04",
    text: "May life treat your beautiful heart with kindness.",
    icon: Flower2,
    meaning: "জীবন তোমার সুন্দর মনটির প্রতি সবসময় সদয় হোক।",
  },
  {
    number: "05",
    text: "And whenever you doubt yourself, remember how special you truly are.",
    icon: Moon,
    meaning: "কখনো নিজেকে নিয়ে সন্দেহ হলে মনে রেখো, তুমি কতটা বিশেষ।",
  },
];

export default function WishesSection() {
  return (
    <section className="cinematic-bg relative overflow-hidden px-5 py-24 sm:py-32">
      {/* Background Glow */}
      <div className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-rose-700/10 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-5xl">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center"
        >
          <div className="mb-5 flex items-center justify-center gap-2 text-xs uppercase tracking-[0.35em] text-rose-300">
            <Heart size={15} fill="currentColor" />
            A Thousand Wishes
            <Heart size={15} fill="currentColor" />
          </div>

          <h2 className="glow-text font-serif text-4xl text-white sm:text-6xl">
            A Thousand Wishes
            <span className="mt-3 block italic text-rose-300">
              For You
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-rose-100/50 sm:text-base">
            If I could make a thousand wishes for you,
            these would be among the first.
          </p>
        </motion.div>

        {/* Wishes List */}
        <div className="space-y-5">
          {wishes.map((wish, index) => {
            const Icon = wish.icon;

            return (
              <motion.div
                key={wish.number}
                initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.12,
                }}
                whileHover={{ scale: 1.02 }}
                className="romantic-border group flex items-start gap-5 rounded-2xl bg-gradient-to-r from-[#1c0b13]/90 to-[#10070d]/90 p-6 transition duration-300 hover:border-rose-400/50 sm:items-center sm:p-8"
              >
                {/* Number */}
                <span className="pt-1 font-serif text-xl text-rose-400/50 sm:text-2xl">
                  {wish.number}
                </span>

                {/* Icon */}
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-rose-400/20 bg-rose-500/10 transition duration-300 group-hover:bg-rose-500/20">
                  <Icon
                    size={22}
                    className="text-rose-300"
                  />
                </div>

                {/* Wish Text */}
                <div className="flex-1">
                  <p className="font-serif text-lg leading-7 text-white sm:text-xl">
                    {wish.text}
                  </p>

                  <p className="mt-2 text-xs leading-6 text-rose-200/50 sm:text-sm">
                    {wish.meaning}
                  </p>
                </div>

                <Heart
                  size={18}
                  className="mt-1 shrink-0 text-rose-400/30 transition group-hover:text-rose-400"
                />
              </motion.div>
            );
          })}
        </div>

        {/* Ending Message */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mt-16 text-center"
        >
          <Heart
            size={28}
            fill="currentColor"
            className="mx-auto mb-6 text-rose-400"
          />

          <p className="font-serif text-xl italic leading-9 text-rose-200/90 sm:text-2xl">
            You deserve all the beautiful things life has to offer.
          </p>

          <p className="mt-4 text-xs tracking-widest text-rose-100/40">
            WITH ALL MY HEART ❤️
          </p>
        </motion.div>
      </div>
    </section>
  );
}
