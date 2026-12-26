
"use client"

import { motion, type Variants } from "motion/react"

const containerVariants: Variants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.12,
            delayChildren: 0.15,
        },
    },
}

const itemVariants: Variants = {
    hidden: {
        opacity: 0,
        y: 18,
        filter: "blur(4px)",
    },
    visible: {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        transition: {
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1],
        },
    },
}

export default function PrivacyPage() {
    return (
        <motion.div
            data-legal="true"
            className="mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-20 text-[var(--color-ink)]"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
        >
            <motion.h1
                variants={itemVariants}
                className="mb-3 text-4xl font-normal leading-tight tracking-[-0.025em] text-[var(--color-ink)]"
            >
                Privacy Policy
            </motion.h1>

            <motion.p
                variants={itemVariants}
                className="mb-10 text-sm text-[var(--color-muted)]"
            >
                Last updated: December 26, 2026
            </motion.p>

            <motion.section
                variants={itemVariants}
                className="mb-8"
            >
                <h2 className="mb-3 text-lg font-medium tracking-[-0.015em] text-[var(--color-ink)]">
                    Information We Collect
                </h2>
                <p className="text-base leading-7 text-[var(--color-body)]">
                    We collect your email and order information to deliver your Lightroom presets and provide customer support.
                </p>
            </motion.section>

            <motion.section
                variants={itemVariants}
                className="mb-8"
            >
                <h2 className="mb-3 text-lg font-medium tracking-[-0.015em] text-[var(--color-ink)]">
                    Payments
                </h2>
                <p className="text-base leading-7 text-[var(--color-body)]">
                    Payments are securely processed by Polar. We do not store your payment card details.
                </p>
            </motion.section>

            <motion.section
                variants={itemVariants}
                className="mb-8"
            >
                <h2 className="mb-3 text-lg font-medium tracking-[-0.015em] text-[var(--color-ink)]">
                    How We Use Your Information
                </h2>
                <p className="text-base leading-7 text-[var(--color-body)]">
                    Your information is used to process orders, deliver digital products, and respond to support requests. We do not sell your personal information.
                </p>
            </motion.section>

            <motion.section
                variants={itemVariants}
                className="mb-8"
            >
                <h2 className="mb-3 text-lg font-medium tracking-[-0.015em] text-[var(--color-ink)]">
                    Contact
                </h2>
                <p className="text-base leading-7 text-[var(--color-body)]">
                    For privacy questions or data deletion requests, contact us at{" "}
                    <motion.a
                        href="mailto:lazainbleu@gmail.com"
                        className="underline"
                        whileHover={{ opacity: 0.6 }}
                        transition={{ duration: 0.25, ease: "easeOut" }}
                    >
                        lazainbleu@gmail.com
                    </motion.a>
                </p>
            </motion.section>
        </motion.div>
    )
}