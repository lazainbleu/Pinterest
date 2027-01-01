
"use client";

import { motion } from "motion/react";
import { Check, Infinity } from "lucide-react";

const features = [
    "Full access to all Lightroom presets",
    "Unlimited photo editing",
    "Multiple creative editing styles",
    "Compatible with Lightroom Mobile & Desktop",
    "Instant digital download",
    "Lifetime access with one-time payment",
];

export default function Pricing() {
    return (
        <section id="pricing" className="w-full px-5 py-20 sm:py-24 lg:py-32">
            <div className="mx-auto max-w-6xl">
                <div className="mb-14 text-center sm:mb-16">
                    <span className="mb-4 block text-[11px] font-semibold uppercase tracking-[0.22em] text-[#777777]">
                        Pricing
                    </span>

                    <h2 className="text-balance text-3xl font-semibold tracking-[-0.045em] text-[#171717] sm:text-4xl md:text-5xl">
                        Everything you need.
                        <br />
                        <span className="text-[#999999]">
                            Yours for a lifetime.
                        </span>
                    </h2>

                    <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-[#777777] sm:text-base">
                        A complete collection of Lightroom presets.
                        One simple payment, endless creative possibilities.
                    </p>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.65, ease: "easeOut" }}
                    className="relative isolate mx-auto max-w-5xl overflow-hidden rounded-[28px] border border-[#292929] bg-[#171717] shadow-[0_24px_80px_rgba(0,0,0,0.12)] sm:rounded-[32px]"
                >
                    {/* Subtle contour background */}
                    <svg
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 -z-10 h-full w-full opacity-[0.10]"
                        viewBox="0 0 1000 700"
                        preserveAspectRatio="xMidYMid slice"
                        fill="none"
                    >
                        {Array.from({ length: 32 }).map((_, i) => (
                            <path
                                key={i}
                                d={`M ${-150 + i * 22} -100 C ${250 + i * 8} ${80 + i * 4}, ${500 + i * 10} ${-80 + i * 12}, 1150 ${100 + i * 19} S ${700 - i * 8} ${450 + i * 12}, 1150 ${850 + i * 10}`}
                                stroke="white"
                                strokeWidth="0.7"
                            />
                        ))}
                    </svg>

                    <div className="relative grid grid-cols-1 gap-10 p-7 sm:p-10 md:grid-cols-[0.95fr_1.05fr] md:gap-14 md:p-14 lg:gap-20 lg:p-16">
                        {/* Price */}
                        <div className="flex flex-col">
                            <div className="flex items-center gap-3">
                                <h3 className="text-lg font-semibold tracking-tight text-white sm:text-xl">
                                    Lifetime Access
                                </h3>

                                <span className="rounded-full border border-white/10 bg-white/[0.06] px-3 py-1 text-[10px] font-medium tracking-wide text-neutral-300">
                                    Best Value
                                </span>
                            </div>

                            <div className="mt-10">
                                <div className="flex items-baseline gap-2">
                                    <span className="text-7xl font-medium tracking-[-0.075em] text-white sm:text-8xl">
                                        $9
                                    </span>
                                </div>

                                <div className="mt-3 flex items-center gap-2 text-xs text-neutral-500 sm:text-sm">
                                    <span className="line-through">$29</span>
                                    <span>·</span>
                                    <span>One-time payment</span>
                                </div>
                            </div>

                            <p className="mt-8 max-w-sm text-sm leading-7 text-neutral-400">
                                Get the complete Lightroom presets collection
                                and create beautiful photos with your own style.
                            </p>

                            <a
                                href="/checkout"
                                className="mt-9 inline-flex min-h-[52px] w-full items-center justify-center rounded-full bg-white px-7 text-sm font-semibold text-[#171717] transition-all duration-300 hover:bg-[#e5e5e5] sm:w-fit"
                            >
                                Get Lifetime Access
                            </a>

                            <div className="mt-5 flex items-center gap-2 text-xs text-neutral-500">
                                <Infinity className="h-4 w-4" strokeWidth={1.5} />
                                <span>Pay once. Yours forever.</span>
                            </div>
                        </div>

                        {/* Features */}
                        <div className="border-t border-white/[0.09] pt-9 md:border-l md:border-t-0 md:pl-12 md:pt-0 lg:pl-16">
                            <h4 className="mb-8 text-sm font-medium text-white">
                                Inside the Collection
                            </h4>

                            <ul className="space-y-6">
                                {features.map((feature) => (
                                    <li
                                        key={feature}
                                        className="flex items-start gap-4 text-sm leading-relaxed text-neutral-300"
                                    >
                                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/[0.08]">
                                            <Check
                                                className="h-3 w-3 text-white"
                                                strokeWidth={2}
                                            />
                                        </span>

                                        {feature}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    <div className="border-t border-white/[0.08] px-7 py-5 text-center sm:px-10">
                        <p className="text-xs tracking-wide text-neutral-500">
                            No subscriptions. No recurring fees. Just one payment.
                        </p>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}