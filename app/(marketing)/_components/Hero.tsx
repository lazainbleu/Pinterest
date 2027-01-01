
"use client";

import WorkWallHero, {
  type WallWork,
} from "@/components/ui/work-wall-hero";

import { TestimonialBadge } from "@/components/ui/testimonial-badge";

const WORKS: WallWork[] = [
  {
    src: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=88",
    w: 432,
    h: 768,
    title: "Coastal tones",
  },
  {
    src: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=900&q=88",
    w: 640,
    h: 635,
    title: "Mountain light",
  },
  {
    src: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=88",
    w: 432,
    h: 768,
    title: "Warm everyday",
  },
  {
    src: "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?auto=format&fit=crop&w=900&q=88",
    w: 640,
    h: 635,
    title: "Soft greenery",
  },
  {
    src: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=900&q=88",
    w: 432,
    h: 768,
    title: "Clean interiors",
  },
  {
    src: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=900&q=88",
    w: 640,
    h: 635,
    title: "Golden travel",
  },
  {
    src: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=900&q=88",
    w: 432,
    h: 768,
    title: "Forest detail",
  },
  {
    src: "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=900&q=88",
    w: 640,
    h: 635,
    title: "Natural portrait",
  },
  {
    src: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=900&q=88",
    w: 432,
    h: 768,
    title: "Desert palette",
  },
  {
    src: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=900&q=88",
    w: 432,
    h: 768,
    title: "Fresh flowers",
  },
  {
    src: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=900&q=88",
    w: 432,
    h: 768,
    title: "Early light",
  },
];

const PROMPTS = [
  "Find a warmer everyday look…",
  "Make travel photos feel cinematic…",
  "Create a clean, consistent feed…",
];

const CHECKOUT_URL =
  "https://buy.polar.sh/polar_cl_MBRLKkbwJIEsf7xSdO1rIntopLBGykrJLGUV63PIylh";

export default function Hero() {
  return (
    <WorkWallHero
      brand="LAZAIN BLEU"
      title={["One look.", "Every kind of light."]}
      body="Five polished Lightroom presets for feed-ready travel, portraits, interiors, and everyday moments."
      prompts={PROMPTS}
      ctaHref={CHECKOUT_URL}
      works={WORKS}
      background="#f7f6f3"
      ink="#1a1b18"
      accent="#315d50"
      drift={1.8}
      height="100svh"
      bottomContent={
        <TestimonialBadge
          count="150+"
          label="creators"
        />
      }
    />
  );
}