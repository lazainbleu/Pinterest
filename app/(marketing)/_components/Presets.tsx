
"use client";

import { CoverflowCarousel } from "@/components/ui/coverflow-carousel";

const PRESETS = [
    {
        src: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=900&auto=format&fit=crop&q=85",
        alt: "Golden Hour",
        title: "Golden Hour",
        subtitle: "Warm & Cinematic",
    },
    {
        src: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=900&auto=format&fit=crop&q=85",
        alt: "Ocean Blue",
        title: "Ocean Blue",
        subtitle: "Cool & Serene",
    },
    {
        src: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=900&auto=format&fit=crop&q=85",
        alt: "Soft Portrait",
        title: "Soft Portrait",
        subtitle: "Soft & Natural",
    },
    {
        src: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=900&auto=format&fit=crop&q=85",
        alt: "Nordic Escape",
        title: "Nordic Escape",
        subtitle: "Minimal & Earthy",
    },
    {
        src: "https://images.unsplash.com/photo-1472120435266-53107fd0c44a?w=900&auto=format&fit=crop&q=85",
        alt: "Sunset Film",
        title: "Sunset Film",
        subtitle: "Moody & Nostalgic",
    },
    {
        src: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=900&auto=format&fit=crop&q=85",
        alt: "Earth Tones",
        title: "Earth Tones",
        subtitle: "Organic & Timeless",
    },
    {
        src: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=900&auto=format&fit=crop&q=85",
        alt: "Summer Diary",
        title: "Summer Diary",
        subtitle: "Bright & Dreamy",
    },
    {
        src: "https://images.unsplash.com/photo-1439066615861-d1af74d74000?w=900&auto=format&fit=crop&q=85",
        alt: "Still Water",
        title: "Still Water",
        subtitle: "Calm & Minimal",
    },
    {
        src: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=900&auto=format&fit=crop&q=85",
        alt: "Understory",
        title: "Understory",
        subtitle: "Deep & Atmospheric",
    },
];

export default function Presets() {
    return (
        <section
            id="presets"
            className="bg-[var(--color-canvas)] py-20 md:py-28"
        >
            <div className="mx-auto max-w-[var(--content-max)] px-5 md:px-8 lg:px-12">

                <div className="mb-12 text-center">
                    <h2 className="text-3xl font-semibold tracking-tight text-[var(--color-ink)] md:text-5xl">
                        Discover Your Style
                    </h2>

                    <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[var(--color-muted)] md:text-base">
                        Find your perfect preset and create a look that reflects your
                        unique perspective.
                    </p>
                </div>

                <CoverflowCarousel
                    slides={PRESETS}
                    rotate={44}
                    depth={0.6}
                    perspective={3}
                    falloff={0.56}
                    fade={0.1}
                    cardWidth="clamp(148px, 22vw, 260px)"
                    gap={0.05}
                    loop
                    showCaption={true}
                    showPagination={false}
                    showNavigation={false}
                    label="Lightroom Presets Collection"
                />

            </div>
        </section>
    );
}