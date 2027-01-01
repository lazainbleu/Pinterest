
"use client";

import { motion, useReducedMotion } from "motion/react";
import { Star } from "lucide-react";

type TestimonialItem = {
    id: number;
    name: string;
    role: string;
    company: string;
    quote: string;
    initials: string;
    gradient: string;
};

const testimonials: TestimonialItem[] = [
    {
        id: 1,
        name: "Olivia Parker",
        role: "Content Creator",
        company: "Lifestyle",
        quote: "Honestly didn't expect this much for $9. So many presets and they actually look good on my photos.",
        initials: "OP",
        gradient: "from-[#7C351C] via-[#32180F] to-[#100A08]",
    },
    {
        id: 2,
        name: "Daniel Brooks",
        role: "Photographer",
        company: "Freelance",
        quote: "Been using these for my travel photos. The colors look great and editing takes so much less time now.",
        initials: "DB",
        gradient: "from-[#253F62] via-[#172438] to-[#090D15]",
    },
    {
        id: 3,
        name: "Emma Wilson",
        role: "Content Creator",
        company: "Personal Blog",
        quote: "Love how many different styles are included. I can use them for pretty much any kind of photo.",
        initials: "EW",
        gradient: "from-[#59405F] via-[#302039] to-[#100B15]",
    },
    {
        id: 4,
        name: "Lucas Bennett",
        role: "Travel Blogger",
        company: "Freelance",
        quote: "The presets give my photos a much more consistent look. Definitely worth it for the price.",
        initials: "LB",
        gradient: "from-[#36533D] via-[#1D3024] to-[#0A100C]",
    },
    {
        id: 5,
        name: "Sophia Mitchell",
        role: "Lifestyle Creator",
        company: "Instagram",
        quote: "Everything is so easy to use. I just apply a preset and make a few small adjustments. That's it.",
        initials: "SM",
        gradient: "from-[#71404A] via-[#3A2029] to-[#120A0D]",
    },
    {
        id: 6,
        name: "Ethan Carter",
        role: "Photographer",
        company: "Freelance",
        quote: "I was looking for something affordable with different editing styles. This bundle has everything I need.",
        initials: "EC",
        gradient: "from-[#65502B] via-[#332818] to-[#100D08]",
    },
    {
        id: 7,
        name: "Mia Thompson",
        role: "Small Business Owner",
        company: "Online Store",
        quote: "My product photos look so much better now. Really happy with how simple everything is.",
        initials: "MT",
        gradient: "from-[#36545A] via-[#1C3035] to-[#090F11]",
    },
    {
        id: 8,
        name: "Ryan Cooper",
        role: "Travel Creator",
        company: "Freelance",
        quote: "Such a good deal. Getting all these presets for just $9 is honestly hard to beat.",
        initials: "RC",
        gradient: "from-[#594039] via-[#30231F] to-[#100B09]",
    },
    {
        id: 9,
        name: "Isabella Reed",
        role: "Digital Creator",
        company: "Lifestyle",
        quote: "I love having different looks to choose from without spending ages editing every single photo.",
        initials: "IR",
        gradient: "from-[#46466B] via-[#25243D] to-[#0C0C14]",
    },
    {
        id: 10,
        name: "Noah Anderson",
        role: "Photographer",
        company: "Freelance",
        quote: "Great variety, easy to apply, and the results are really nice. Definitely a purchase I don't regret.",
        initials: "NA",
        gradient: "from-[#4F5935] via-[#29301C] to-[#0D1009]",
    },
];

const columns = [
    {
        items: testimonials.slice(0, 4),
        duration: 36,
        reverse: false,
    },
    {
        items: testimonials.slice(4, 7),
        duration: 42,
        reverse: true,
    },
    {
        items: testimonials.slice(7, 10),
        duration: 39,
        reverse: false,
    },
];

function TestimonialCard({ item }: { item: TestimonialItem }) {
    return (
        <article className="group rounded-2xl border border-[var(--color-hairline)] bg-[var(--color-surface)] p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_30px_-15px_rgba(23,23,23,0.18)] lg:p-6">

            {/* Rating */}
            <div
                className="mb-4 flex gap-1"
                aria-label="5 out of 5 stars"
            >
                {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                        key={i}
                        size={13}
                        aria-hidden="true"
                        className="fill-[#F5B301] text-[#F5B301]"
                    />
                ))}
            </div>

            {/* Quote */}
            <p className="text-sm leading-[1.75] text-[var(--color-body)]">
                &ldquo;{item.quote}&rdquo;
            </p>

            {/* Profile */}
            <div className="mt-5 flex items-center gap-3 border-t border-[var(--color-hairline)] pt-4">
                <div
                    aria-label={`${item.name} initials`}
                    className={`flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${item.gradient} text-xs font-semibold tracking-wide text-white shadow-sm ring-1 ring-white/10`}
                >
                    {item.initials}
                </div>

                <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-[var(--color-ink)]">
                        {item.name}
                    </p>

                    <p className="truncate text-xs text-[var(--color-muted)]">
                        {item.role} · {item.company}
                    </p>
                </div>
            </div>
        </article>
    );
}

function ScrollingColumn({
    items,
    duration,
    reverse,
    reducedMotion,
}: {
    items: TestimonialItem[];
    duration: number;
    reverse: boolean;
    reducedMotion: boolean;
}) {
    return (
        <div className="relative h-full overflow-hidden">
            <motion.div
                initial={false}
                animate={
                    reducedMotion
                        ? { y: 0 }
                        : {
                            y: reverse
                                ? ["-50%", "0%"]
                                : ["0%", "-50%"],
                        }
                }
                transition={
                    reducedMotion
                        ? { duration: 0 }
                        : {
                            duration,
                            ease: "linear",
                            repeat: Infinity,
                        }
                }
                className="flex flex-col gap-4 will-change-transform lg:gap-5"
            >
                {[0, 1].map((copy) => (
                    <div
                        key={copy}
                        className="flex flex-col gap-4 pb-4 lg:gap-5 lg:pb-5"
                        aria-hidden={copy === 1}
                    >
                        {items.map((item) => (
                            <TestimonialCard
                                key={`${copy}-${item.id}`}
                                item={item}
                            />
                        ))}
                    </div>
                ))}
            </motion.div>
        </div>
    );
}

export default function Testimonial() {
    const reducedMotion = useReducedMotion();

    return (
        <section
            id="testimonials"
            className="overflow-hidden bg-[var(--color-canvas)] px-[var(--gutter-mobile)] py-16 sm:px-[var(--gutter-tablet)] sm:py-20 lg:px-[var(--gutter-desktop)] lg:py-24"
        >
            <div className="mx-auto max-w-6xl">

                {/* Header */}
                <header className="mb-10 text-center sm:mb-12 lg:mb-14">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[var(--color-muted)]">
                        Testimonials
                    </span>

                    <h2 className="mt-3 text-3xl font-semibold tracking-[-0.05em] text-[var(--color-ink)] sm:text-4xl lg:text-[42px]">
                        Loved by creators.
                    </h2>

                    <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-[var(--color-body)]">
                        Better edits, less time, and more creative freedom.
                    </p>
                </header>

                {/* Scrolling Testimonials */}
                <div
                    className="relative mx-auto grid h-[400px] max-w-4xl grid-cols-1 gap-4 overflow-hidden sm:h-[480px] sm:grid-cols-2 sm:gap-5 lg:h-[540px] lg:max-w-6xl lg:grid-cols-3 lg:gap-5"
                    style={{
                        maskImage:
                            "linear-gradient(to bottom, transparent, black 12%, black 88%, transparent)",
                        WebkitMaskImage:
                            "linear-gradient(to bottom, transparent, black 12%, black 88%, transparent)",
                    }}
                >
                    {columns.map((column, index) => (
                        <div
                            key={index}
                            className={
                                index === 0
                                    ? "h-full"
                                    : index === 1
                                        ? "hidden h-full sm:block"
                                        : "hidden h-full lg:block"
                            }
                        >
                            <ScrollingColumn
                                {...column}
                                reducedMotion={!!reducedMotion}
                            />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}