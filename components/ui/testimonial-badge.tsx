
"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";

const DEFAULT_AVATARS = [
    "https://i.pravatar.cc/80?img=12",
    "https://i.pravatar.cc/80?img=32",
    "https://i.pravatar.cc/80?img=11",
    "https://i.pravatar.cc/80?img=47",
];

interface TestimonialBadgeProps {
    count?: string;
    label?: string;
    avatars?: string[];
    className?: string;
}

export function TestimonialBadge({
    count = "60K+",
    label = "creators",
    avatars = DEFAULT_AVATARS,
    className = "",
}: TestimonialBadgeProps) {
    const shouldReduceMotion = useReducedMotion();

    const badgeVariants = {
        hidden: {
            opacity: 0,
            y: 12,
            scale: 0.97,
        },
        visible: {
            opacity: 1,
            y: 0,
            scale: 1,
            transition: {
                duration: 0.7,
                delay: 2.9,
                ease: [0.22, 1, 0.36, 1] as const,
            },
        },
    };

    const avatarVariants = {
        hidden: {
            opacity: 0,
            scale: 0.7,
            y: 4,
        },
        visible: {
            opacity: 1,
            scale: 1,
            y: 0,
            transition: {
                duration: 0.4,
                ease: [0.22, 1, 0.36, 1] as const,
            },
        },
    };

    return (
        <motion.div
            variants={badgeVariants}
            initial={shouldReduceMotion ? false : "hidden"}
            animate="visible"
            className={[
                "inline-flex max-w-full items-center gap-2",
                "rounded-full border border-black/[0.08]",
                "bg-white/90 py-1 pl-1 pr-3",
                "shadow-sm backdrop-blur-md",
                className,
            ].join(" ")}
        >
            <motion.div
                className="flex shrink-0 -space-x-1.5"
                initial={shouldReduceMotion ? false : "hidden"}
                animate="visible"
                transition={{
                    delayChildren: 3.1,
                    staggerChildren: 0.08,
                }}
            >
                {avatars.slice(0, 5).map((avatar, index) => (
                    <motion.div
                        key={`${avatar}-${index}`}
                        variants={avatarVariants}
                    >
                        <Image
                            src={avatar}
                            alt={`Creator ${index + 1}`}
                            width={24}
                            height={24}
                            sizes="24px"
                            className="size-5 rounded-full object-cover ring-2 ring-white sm:size-6"
                        />
                    </motion.div>
                ))}
            </motion.div>

            <p className="whitespace-nowrap text-[10px] leading-none text-neutral-600 sm:text-xs">
                Trusted by{" "}
                <span className="font-semibold text-neutral-950">
                    {count}
                </span>{" "}
                {label}.
            </p>
        </motion.div>
    );
}

export default TestimonialBadge;