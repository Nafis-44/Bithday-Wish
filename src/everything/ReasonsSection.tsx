
"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Heart, Sparkles, Smile, Star, Flower2, Gift } from "lucide-react";

const reasons = [
  {
    title: "Your Beautiful Smile",
    message:
      "If happiness had a face, I think it would look a little like your smile.",
    meaning:
      "যদি সুখের কোনো মুখ থাকত, আমার মনে হয় সেটি দেখতে অনেকটা তোমার হাসির মতো হতো।",
    icon: Smile,
  },
  {
    title: "Your Little Things",
    message:
      "It's the smallest things about you that make you so incredibly special.",
    meaning:
      "তোমার ছোট ছোট বিষয়গুলোই তোমাকে আমার কাছে এতটা বিশেষ করে তুলেছে।",
    icon: Sparkles,
  },
  {
    title: "Your Presence",
    message:
      "You don't have to do anything extraordinary. Sometimes, just being you is enough.",
    meaning:
      "তোমাকে অসাধারণ কিছু করতে হবে না। কখনো কখনো শুধু তোমার নিজের মতো থাকাটাই যথেষ্ট।",
    icon: Flower2,
  },
  {
    title: "Simply You",
    message:
      "Among all the people in this world, there is something about you that feels wonderfully unique.",
    meaning:
      "এই পৃথিবীর এত মানুষের মাঝে তোমার মধ্যে এমন কিছু আছে, যা তোমাকে অসাধারণভাবে আলাদা করে তোলে।",
    icon: Star,
  },
];

export default function ReasonsSection() {
  const [flippedCards, setFlippedCards] = useState<number[]>([]);

  const toggleCard = (index: number) => {
    setFlippedCards((previous) =>
      previous.includes(index)
        ? previous.filter((item) => item !== index)
        : [...previous, index]
    );
  };

  return (
    <section
      id="reasons-section"
      className="cinematic-bg relative overflow-hidden px-5 py-24 sm:py-32"
    >
      {/* Background Glow */}
      <div className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-rose-700/10 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-6xl">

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
            A Few Little Reasons
            <Heart size={15} fill="currentColor" />
          </div>

          <h2 className="glow-text font-serif text-4xl text-white sm:text-6xl">
            Reasons Why
            <span className="mt-3 block italic text-rose-300">
              You're So Special
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-rose-100/50 sm:text-base">
            There are countless reasons why you mean so much to me.
            Here are just a few of them.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            const isFlipped = flippedCards.includes(index);

            return (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.15,
                }}
                className="h-72 cursor-pointer"
                style={{ perspective: 1000 }}
                onClick={() => toggleCard(index)}
              >
                <motion.div
                  animate={{ rotateY: isFlipped ? 180 : 0 }}
                  transition={{ duration: 0.7 }}
                  className="relative h-full w-full"
                  style={{
                    transformStyle: "preserve-3d",
                  }}
                >

                  {/* Front Side */}
                  <div
                    className="romantic-border absolute inset-0 flex flex-col items-center justify-center rounded-3xl bg-gradient-to-br from-[#200b14] to-[#10070d] p-6 text-center"
                    style={{
                      backfaceVisibility: "hidden",
                    }}
                  >
                    <div className="mb-7 flex h-16 w-16 items-center justify-center rounded-full border border-rose-400/30 bg-rose-500/10">
                      <Icon
                        size={30}
                        className="text-rose-300"
                      />
                    </div>

                    <h3 className="font-serif text-2xl text-white">
                      {reason.title}
                    </h3>

                    <p className="mt-5 text-xs tracking-widest text-rose-300/60">
                      TAP TO DISCOVER ❤️
                    </p>
                  </div>

                  {/* Back Side */}
                  <div
                    className="romantic-border absolute inset-0 flex flex-col items-center justify-center rounded-3xl bg-gradient-to-br from-[#4b1427] to-[#1b0811] p-6 text-center"
                    style={{
                      backfaceVisibility: "hidden",
                      transform: "rotateY(180deg)",
                    }}
                  >
                    <Heart
                      size={27}
                      fill="currentColor"
                      className="mb-5 text-rose-300"
                    />

                    <p className="font-serif text-lg leading-7 text-white">
                      {reason.message}
                    </p>

                    <p className="mt-5 text-xs leading-6 text-rose-200/60">
                      {reason.meaning}
                    </p>

                    <p className="mt-4 text-xs tracking-widest text-rose-200/50">
                      TAP TO GO BACK
                    </p>
                  </div>

                </motion.div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Message */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mt-16 text-center"
        >
          <Gift
            size={25}
            className="mx-auto mb-5 text-rose-300"
          />

          <p className="font-serif text-xl italic text-rose-200/80 sm:text-2xl">
            And these are only a few of the reasons I adore you.
          </p>
        </motion.div>

      </div>
    </section>
  );
}
