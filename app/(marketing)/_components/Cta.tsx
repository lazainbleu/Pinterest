
"use client";

import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Check } from "lucide-react";

const features = [
    "All Lightroom presets included",
    "Compatible with Mobile & Desktop",
    "Instant digital download",
    "Lifetime access",
];

export default function Cta() {
    const reducedMotion = useReducedMotion();

    return (
        <section className="w-full px-[var(--gutter-mobile)] md:px-[var(--gutter-desktop)]">
            <div
                className="relative mx-auto max-w-[1000px] overflow-hidden rounded-[24px]"
                style={{
                    background: "var(--color-ink)",
                    color: "var(--color-canvas)",
                }}
            >
                {/* Circular SVG */}
                <motion.svg
                    aria-hidden="true"
                    viewBox="0 0 900 700"
                    className="pointer-events-none absolute -right-48 -top-72 w-[700px] opacity-[0.13]"
                    animate={reducedMotion ? undefined : { rotate: 360 }}
                    transition={{
                        duration: 100,
                        repeat: Infinity,
                        ease: "linear",
                    }}
                    fill="none"
                >
                    {Array.from({ length: 20 }).map((_, i) => (
                        <circle
                            key={i}
                            cx="450"
                            cy="350"
                            r={100 + i * 24}
                            stroke="var(--color-canvas)"
                            strokeWidth="0.8"
                        />
                    ))}
                </motion.svg>

                <div className="relative grid gap-9 px-7 py-9 md:grid-cols-2 md:gap-12 md:px-12 md:py-12">
                    {/* Main CTA */}
                    <div className="flex flex-col items-start justify-center">
                        <span className="mb-5 text-[10px] tracking-[0.15em] text-white/50">
                            THE LIGHTROOM COLLECTION
                        </span>

                        <h2 className="max-w-md text-3xl font-medium leading-[1.1] tracking-tight md:text-4xl">
                            Your photos.
                            <br />
                            Your signature style.
                        </h2>

                        <p className="mt-4 max-w-sm text-[13px] leading-6 text-white/55">
                            Discover the perfect look for every photo with our curated
                            Lightroom presets collection.
                        </p>

                        <a
                            href="#pricing"
                            className="group mt-6 inline-flex items-center gap-4 rounded-full px-5 py-3.5 text-xs font-medium transition-transform hover:scale-[1.03]"
                            style={{
                                background: "var(--color-canvas)",
                                color: "var(--color-ink)",
                            }}
                        >
                            Explore Collection
                            <ArrowUpRight
                                size={15}
                                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                            />
                        </a>
                    </div>

                    {/* Features */}
                    <div className="flex flex-col justify-center border-t border-white/10 pt-8 md:border-l md:border-t-0 md:pl-10 md:pt-0">
                        <h3 className="mb-6 text-xs font-medium">
                            Inside the Collection
                        </h3>

                        <ul className="space-y-5">
                            {features.map((feature) => (
                                <li
                                    key={feature}
                                    className="flex items-center gap-3 text-[13px] text-white/75"
                                >
                                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/10">
                                        <Check size={11} />
                                    </span>
                                    {feature}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
}