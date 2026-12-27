
"use client";

import BirthdayCelebration from "@/everything/BirthdayCelebration";
import LoginPage from "@/everything/LoginPage";
import LoveLetter from "@/everything/LoveLetter";
import MysteryGift from "@/everything/MysteryGift";
import ReasonsSection from "@/everything/ReasonsSection";
import WelcomePage from "@/everything/WelcomePage";
import WishesSection from "@/everything/WishesSection";
import { useState } from "react";


export default function Home() {
  const [isUnlocked, setIsUnlocked] = useState(false);

  return (
    <>
      {!isUnlocked ? (
        <LoginPage onUnlock={() => setIsUnlocked(true)} />
      ) : (
        <>
          <WelcomePage
            onContinue={() => {
              document
                .getElementById("reasons-section")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
          />

          <ReasonsSection />

          <WishesSection />

          <MysteryGift />

          <BirthdayCelebration />

          <LoveLetter />
        </>
      )}
    </>
  );
}
