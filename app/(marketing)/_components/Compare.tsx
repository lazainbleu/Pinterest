
"use client";

import Image from "next/image";
import ImageCompare from "@/components/ui/image-compare";

const COMPARISONS = [
    {
        id: "travel",
        number: "01",
        category: "TRAVEL",
        title: "Chasing the light.",
        description:
            "Bring warmth, depth, and cinematic tones to every destination.",
        before: "/images/compare/travel-before.jpg",
        after: "/images/compare/travel-after.jpg",
    },
    {
        id: "portrait",
        number: "02",
        category: "PORTRAITS",
        title: "Made of moments.",
        description:
            "Create soft skin tones and natural colors without losing detail.",
        before: "/compare/compare-before1.png",
        after: "/compare/compare-after1.png",
    },
    {
        id: "interior",
        number: "03",
        category: "EVERYDAY",
        title: "Find your atmosphere.",
        description:
            "Give everyday scenes a refined, consistent visual identity.",
        before: "/images/compare/interior-before.jpg",
        after: "/images/compare/interior-after.jpg",
    },
] as const;

type Comparison = (typeof COMPARISONS)[number];

const IMAGE_SIZES =
    "(max-width: 639px) calc(100vw - 40px), (max-width: 1023px) calc((100vw - 96px) / 2), (max-width: 1279px) calc((100vw - 144px) / 3), 360px";

function CompareCard({ item }: { item: Comparison }) {
    return (
        <article className="group min-w-0">
            <div className="mb-3 flex items-center justify-between">
                <span className="text-[9px] font-medium tracking-[0.18em] text-neutral-500 sm:text-[10px]">
                    {item.category}
                </span>

                <span className="text-[9px] tabular-nums tracking-wider text-neutral-400 sm:text-[10px]">
                    {item.number} / 03
                </span>
            </div>

            <div className="relative w-full overflow-hidden rounded-lg bg-[#eae9e5] sm:rounded-xl">
                <ImageCompare
                    before={
                        <Image
                            src={item.before}
                            alt={`${item.category} before editing`}
                            fill
                            sizes={IMAGE_SIZES}
                            className="object-cover"
                            draggable={false}
                            priority={item.id === "travel"}
                        />
                    }
                    after={
                        <Image
                            src={item.after}
                            alt={`${item.category} after editing`}
                            fill
                            sizes={IMAGE_SIZES}
                            className="object-cover"
                            draggable={false}
                        />
                    }
                    defaultPosition={50}
                    aspectRatio="3 / 4"
                    orientation="horizontal"
                    labels={["BEFORE", "AFTER"]}
                    className="h-full w-full rounded-lg sm:rounded-xl"
                />
            </div>

            <div className="mt-4 space-y-2 sm:mt-5">
                <h3 className="font-serif text-[clamp(1.25rem,2vw,1.65rem)] leading-[1.2] tracking-tight text-[#1a1b18]">
                    {item.title}
                </h3>

                <p className="max-w-sm text-[12px] leading-[1.75] text-neutral-500 sm:text-[13px]">
                    {item.description}
                </p>
            </div>
        </article>
    );
}

export default function Compare() {
    return (
        <section
            id="comparison"
            className="relative w-full overflow-hidden bg-[#f7f6f3] px-5 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20 xl:py-24"
        >
            <div className="mx-auto w-full max-w-[1240px]">
                <header className="mx-auto mb-9 max-w-[560px] text-center sm:mb-12 lg:mb-14">
                    <span className="text-[9px] font-medium tracking-[0.2em] text-[#315d50] sm:text-[10px] sm:tracking-[0.22em]">
                        THE DIFFERENCE IS IN THE DETAILS
                    </span>

                    <h2 className="mx-auto mt-4 max-w-[480px] font-serif text-[clamp(1.9rem,4.2vw,3.25rem)] leading-[1.12] tracking-[-0.035em] text-[#1a1b18]">
                        One click.
                        <br />
                        A whole new feeling.
                    </h2>

                    <p className="mx-auto mt-4 max-w-[390px] text-[12px] leading-[1.8] text-neutral-500 sm:mt-5 sm:text-[13px] lg:text-sm">
                        Explore the transformation. Drag each slider to discover
                        how a consistent color palette changes the way your
                        moments feel.
                    </p>
                </header>

                <div className="grid grid-cols-1 gap-x-8 gap-y-9 sm:grid-cols-2 sm:gap-y-11 lg:grid-cols-3 lg:gap-x-7 lg:gap-y-12">
                    {COMPARISONS.map((item) => (
                        <CompareCard key={item.id} item={item} />
                    ))}
                </div>

                <p className="mt-9 text-center text-[9px] font-medium tracking-[0.14em] text-neutral-400 sm:mt-12 sm:text-[10px] sm:tracking-[0.16em]">
                    DRAG THE DIVIDER TO COMPARE BEFORE & AFTER
                </p>
            </div>
        </section>
    );
}