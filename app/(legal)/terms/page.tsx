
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

export default function TermsPage() {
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
                Terms of Service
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
                    Product License
                </h2>
                <p className="text-base leading-7 text-[var(--color-body)]">
                    Your purchase grants you a license to use, modify, and resell work created with LAZAIN BLEU presets, provided it remains under the LAZAIN BLEU license. Original preset files may not be redistributed or resold as standalone products.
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
                    All payments are securely processed by Polar. Product access is provided after successful payment.
                </p>
            </motion.section>

            <motion.section
                variants={itemVariants}
                className="mb-8"
            >
                <h2 className="mb-3 text-lg font-medium tracking-[-0.015em] text-[var(--color-ink)]">
                    Refunds
                </h2>
                <p className="text-base leading-7 text-[var(--color-body)]">
                    Due to the digital nature of our products, all sales are generally final, subject to applicable consumer protection laws. For purchase or download issues, contact{" "}
                    <motion.a
                        href="mailto:lazainbleu@gmail.com"
                        className="underline"
                        whileHover={{ opacity: 0.6 }}
                        transition={{ duration: 0.25, ease: "easeOut" }}
                    >
                        lazainbleu@gmail.com
                    </motion.a>.
                </p>
            </motion.section>

            <motion.section
                variants={itemVariants}
                className="mb-8"
            >
                <h2 className="mb-3 text-lg font-medium tracking-[-0.015em] text-[var(--color-ink)]">
                    Compatibility
                </h2>
                <p className="text-base leading-7 text-[var(--color-body)]">
                    Our presets are designed for compatible versions of Adobe Lightroom Mobile and Desktop. Results may vary depending on your device, software version, and original photo.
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
                    Questions? Email{" "}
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