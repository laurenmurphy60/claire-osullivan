import { Hero } from "@/components/home/Hero";
import { Coaching } from "@/components/home/Coaching";
import { NextUp } from "@/components/home/NextUp";
import { Social } from "@/components/home/Social";

export default function HomePage() {
  return (
    <>
      <Hero />
      {/* Hidden for now: "On the field" (Experience) and the wide photo. To restore, re-import
          Experience and WideImage and add <Experience /> and <WideImage {...images.homeWide} /> here. */}
      <Coaching />
      <NextUp />
      <Social />
    </>
  );
}
