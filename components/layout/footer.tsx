
"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";

const socialLinks = [
    { label: "Threads", href: "https://www.threads.com/@iamzeiyn" },
    { label: "Instagram", href: "https://www.instagram.com/iamzeiyn" },
    { label: "Pinterest", href: "https://www.pinterest.com/lazainbleu" },
];

const legalLinks = [
    { label: "Terms of Service", href: "/terms" },
    { label: "Privacy Policy", href: "/privacy" },
];

function subscribe() {
    return () => { };
}

function getYear() {
    return new Date().getFullYear();
}

function getServerYear() {
    return 2026;
}

export default function Footer() {
    const year = useSyncExternalStore(
        subscribe,
        getYear,
        getServerYear
    );

    return (
        <footer className="w-full bg-[var(--color-canvas)] text-[var(--color-ink)]">
            <div className="mx-auto flex max-w-7xl flex-col items-center px-5 py-7 sm:px-6 sm:py-8 md:px-10">

                {/* Social Links */}
                <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2">
                    {socialLinks.map((social, index) => (
                        <div
                            key={social.label}
                            className="flex items-center gap-3"
                        >
                            <Link
                                href={social.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-[12px] font-normal tracking-[0.01em] text-[var(--color-muted)] transition-colors duration-200 hover:text-[var(--color-ink)] sm:text-[13px]"
                            >
                                {social.label}
                            </Link>

                            {index !== socialLinks.length - 1 && (
                                <span
                                    aria-hidden="true"
                                    className="text-[10px] text-[var(--color-hairline)]"
                                >
                                    |
                                </span>
                            )}
                        </div>
                    ))}
                </div>

                {/* Legal Links */}
                <div className="mt-4 flex items-center justify-center gap-3">
                    {legalLinks.map((link, index) => (
                        <div
                            key={link.label}
                            className="flex items-center gap-3"
                        >
                            <Link
                                href={link.href}
                                className="text-[12px] font-normal tracking-[0.01em] text-[var(--color-muted)] transition-colors duration-200 hover:text-[var(--color-ink)] sm:text-[13px]"
                            >
                                {link.label}
                            </Link>

                            {index !== legalLinks.length - 1 && (
                                <span
                                    aria-hidden="true"
                                    className="text-[10px] text-[var(--color-hairline)]"
                                >
                                    |
                                </span>
                            )}
                        </div>
                    ))}
                </div>

                {/* Copyright */}
                <p className="mt-4 text-center text-[11px] font-normal tracking-[0.01em] text-[var(--color-muted)] sm:text-xs">
                    © {year} Lazain Bleu. All rights reserved.
                </p>

            </div>
        </footer>
    );
}