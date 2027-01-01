
"use client";

import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";

const FAQ_ITEMS = [
    {
        question: "What are Lightroom presets?",
        answer:
            "Lightroom presets are ready-to-use editing settings that instantly transform your photos with a consistent look and aesthetic. Simply apply a preset to your photo and get beautiful results in seconds.",
    },
    {
        question: "How do I receive my presets after purchasing?",
        answer:
            "Once your payment is confirmed, you will receive a download link with your purchased presets. You can download them instantly and start editing your photos right away.",
    },
    {
        question: "Are the presets compatible with mobile and desktop?",
        answer:
            "Yes! Our presets are designed for Adobe Lightroom Mobile and Lightroom Desktop. Each product includes information about its compatibility and installation instructions.",
    },
    {
        question: "How do I install and use the presets?",
        answer:
            "Installing presets is easy. Simply download the files, import them into Lightroom, and apply your favorite preset to any photo. We also provide installation guidance to help you get started.",
    },
] as const;

export default function Faq() {
    const [activeIndex, setActiveIndex] = useState<number | null>(null);
    const id = useId();

    return (
        <section
            aria-labelledby={`${id}-heading`}
            className="w-full px-5 py-12 sm:px-8 sm:py-16 lg:py-20"
        >
            <div className="mx-auto w-full max-w-2xl">
                <header className="mb-6 sm:mb-8">
                    <h2
                        id={`${id}-heading`}
                        className="text-[clamp(1.375rem,3vw,1.75rem)] font-semibold leading-tight tracking-tight text-[var(--color-ink)]"
                    >
                        Frequently Asked Questions
                    </h2>

                    <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)] sm:text-base">
                        Everything you need to know before getting started.
                    </p>
                </header>

                <div className="border-t border-[var(--color-hairline)]">
                    {FAQ_ITEMS.map((item, index) => {
                        const isOpen = activeIndex === index;
                        const answerId = `${id}-answer-${index}`;

                        return (
                            <article
                                key={item.question}
                                className="border-b border-[var(--color-hairline)]"
                            >
                                <button
                                    type="button"
                                    aria-expanded={isOpen}
                                    aria-controls={answerId}
                                    onClick={() =>
                                        setActiveIndex(isOpen ? null : index)
                                    }
                                    className="flex min-h-14 w-full items-center justify-between gap-4 py-4 text-left sm:gap-6 sm:py-5"
                                >
                                    <span className="min-w-0 flex-1 text-sm font-medium leading-relaxed text-[var(--color-ink)] sm:text-base">
                                        {item.question}
                                    </span>

                                    <ChevronDown
                                        aria-hidden="true"
                                        size={18}
                                        strokeWidth={1.8}
                                        className={`size-[18px] shrink-0 text-[var(--color-muted)] transition-transform duration-200 motion-reduce:transition-none ${isOpen ? "rotate-180" : ""
                                            }`}
                                    />
                                </button>

                                <div
                                    id={answerId}
                                    aria-hidden={!isOpen}
                                    className={`grid transition-[grid-template-rows,opacity] duration-200 ease-in-out motion-reduce:transition-none ${isOpen
                                        ? "grid-rows-[1fr] opacity-100"
                                        : "grid-rows-[0fr] opacity-0"
                                        }`}
                                >
                                    <div className="min-h-0 overflow-hidden">
                                        <p className="max-w-xl pb-5 pr-6 text-sm leading-6 text-[var(--color-body)] sm:pr-10 sm:text-base">
                                            {item.answer}
                                        </p>
                                    </div>
                                </div>
                            </article>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}