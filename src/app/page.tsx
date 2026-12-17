import { Hero } from "@/components/home/Hero";
import { Coaching } from "@/components/home/Coaching";
import { Experience } from "@/components/home/Experience";
import { NextUp } from "@/components/home/NextUp";
import { Social } from "@/components/home/Social";
import { WideImage } from "@/components/home/WideImage";
import { getContent } from "@/sanity/content";

export default async function HomePage() {
  const { home } = await getContent();

  return (
    <>
      <Hero />
      {/* Optional sections: switched on and off in Sanity (Home page). */}
      {home.showExperience && <Experience />}
      {home.wideImage.show && <WideImage image={home.wideImage.image} label="Full-width action photograph" />}
      <Coaching />
      {home.nextUp.show && <NextUp />}
      <Social tone="light" />
    </>
  );
}
