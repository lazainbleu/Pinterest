
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X, ArrowUpRight } from "lucide-react";

const navLinks = [
    { label: "Home", href: "/" },
    { label: "Presets", href: "#presets" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
];

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4 sm:pt-5">
            <nav className="relative flex w-full max-w-[820px] items-center justify-between rounded-full border border-[var(--color-hairline)] bg-[var(--color-surface)]/85 px-4 py-2 shadow-[0_4px_24px_rgba(23,23,23,0.04)] backdrop-blur-2xl sm:px-5">

                {/* Logo */}
                <Link
                    href="/"
                    onClick={() => setIsOpen(false)}
                    className="relative z-20 flex shrink-0 items-center"
                >
                    <Image
                        src="/logo-nobg.svg"
                        alt="Logo"
                        width={100}
                        height={32}
                        priority
                        className="h-7 w-auto object-contain"
                    />
                </Link>

                {/* Desktop Navigation */}
                <div className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-0.5 md:flex">
                    {navLinks.map((link) => (
                        <Link
                            key={link.label}
                            href={link.href}
                            className="rounded-full px-3 py-2 text-[12px] font-medium text-[var(--color-muted)] transition-colors duration-200 hover:bg-[var(--color-surface-soft)] hover:text-[var(--color-ink)]"
                        >
                            {link.label}
                        </Link>
                    ))}
                </div>

                {/* Desktop CTA */}
                <Link
                    href="#presets"
                    className="hidden shrink-0 items-center gap-1.5 rounded-full bg-[var(--color-button-ink)] px-4 py-2 text-[11px] font-medium !text-white transition-opacity hover:opacity-80 md:flex"
                >
                    <span className="!text-white">Explore Collection</span>
                    <ArrowUpRight size={13} className="!text-white" />
                </Link>

                {/* Mobile Toggle */}
                <button
                    type="button"
                    aria-label={isOpen ? "Close navigation" : "Open navigation"}
                    aria-expanded={isOpen}
                    aria-controls="mobile-navigation"
                    onClick={() => setIsOpen((prev) => !prev)}
                    className="relative z-20 flex size-8 shrink-0 items-center justify-center rounded-full bg-[var(--color-surface-soft)] text-[var(--color-ink)] transition-colors hover:opacity-70 md:hidden"
                >
                    <AnimatePresence mode="wait" initial={false}>
                        <motion.span
                            key={isOpen ? "close" : "menu"}
                            initial={{ opacity: 0, rotate: -45, scale: 0.7 }}
                            animate={{ opacity: 1, rotate: 0, scale: 1 }}
                            exit={{ opacity: 0, rotate: 45, scale: 0.7 }}
                            transition={{ duration: 0.18 }}
                            className="flex"
                        >
                            {isOpen ? <X size={17} /> : <Menu size={17} />}
                        </motion.span>
                    </AnimatePresence>
                </button>

                {/* Mobile Navigation */}
                <AnimatePresence>
                    {isOpen && (
                        <motion.div
                            id="mobile-navigation"
                            initial={{ opacity: 0, y: -8, scale: 0.97 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -8, scale: 0.97 }}
                            transition={{
                                duration: 0.22,
                                ease: [0.22, 1, 0.36, 1],
                            }}
                            className="absolute inset-x-0 top-[calc(100%+8px)] overflow-hidden rounded-[24px] border border-[var(--color-hairline)] bg-[var(--color-surface)]/95 p-2.5 shadow-[0_15px_40px_rgba(23,23,23,0.08)] backdrop-blur-2xl md:hidden"
                        >
                            <div className="flex flex-col gap-0.5">
                                {navLinks.map((link, index) => (
                                    <motion.div
                                        key={link.label}
                                        initial={{ opacity: 0, x: -8 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{
                                            delay: index * 0.045,
                                            duration: 0.2,
                                        }}
                                    >
                                        <Link
                                            href={link.href}
                                            onClick={() => setIsOpen(false)}
                                            className="flex items-center justify-between rounded-xl px-3.5 py-3 text-[13px] font-medium text-[var(--color-body)] transition-colors hover:bg-[var(--color-surface-soft)] hover:text-[var(--color-ink)]"
                                        >
                                            {link.label}
                                            <ArrowUpRight
                                                size={14}
                                                className="text-[var(--color-muted)]"
                                            />
                                        </Link>
                                    </motion.div>
                                ))}

                                <div className="my-1.5 h-px bg-[var(--color-hairline)]" />

                                {/* Mobile CTA */}
                                <Link
                                    href="#presets"
                                    onClick={() => setIsOpen(false)}
                                    className="flex items-center justify-center gap-1.5 rounded-full bg-[var(--color-button-ink)] px-4 py-3 text-[12px] font-medium !text-white transition-opacity hover:opacity-80"
                                >
                                    <span className="!text-white">
                                        Explore Collection
                                    </span>
                                    <ArrowUpRight size={13} className="!text-white" />
                                </Link>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </nav>
        </header>
    );
}