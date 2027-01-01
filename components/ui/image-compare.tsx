
"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

type ImageCompareProps = {
    before: React.ReactNode;
    after: React.ReactNode;
    defaultPosition?: number;
    position?: number;
    onPositionChange?: (position: number) => void;
    orientation?: "horizontal" | "vertical";
    aspectRatio?: string;
    labels?: [string, string] | false;
    className?: string;
};

const clamp = (value: number) =>
    Math.min(100, Math.max(0, value));

export function ImageCompare({
    before,
    after,
    defaultPosition = 50,
    position,
    onPositionChange,
    orientation = "horizontal",
    aspectRatio = "16 / 9",
    labels = ["Before", "After"],
    className,
}: ImageCompareProps) {
    const [internalPosition, setInternalPosition] =
        React.useState(clamp(defaultPosition));

    const [dragging, setDragging] = React.useState(false);

    const rootRef = React.useRef<HTMLDivElement>(null);
    const frameRef = React.useRef<number | null>(null);

    const isControlled = position !== undefined;
    const isVertical = orientation === "vertical";
    const current = clamp(position ?? internalPosition);

    const updatePosition = React.useCallback(
        (next: number) => {
            const value = clamp(next);

            if (!isControlled) {
                setInternalPosition(value);
            }

            onPositionChange?.(value);
        },
        [isControlled, onPositionChange]
    );

    const getPosition = React.useCallback(
        (event: React.PointerEvent<HTMLDivElement>) => {
            const rect = rootRef.current?.getBoundingClientRect();

            if (!rect) return current;

            const value = isVertical
                ? ((event.clientY - rect.top) / rect.height) * 100
                : ((event.clientX - rect.left) / rect.width) * 100;

            return value;
        },
        [current, isVertical]
    );

    const handlePointerDown = (
        event: React.PointerEvent<HTMLDivElement>
    ) => {
        if (!event.isPrimary || event.button !== 0) return;

        event.currentTarget.setPointerCapture(event.pointerId);

        setDragging(true);
        updatePosition(getPosition(event));
    };

    const handlePointerMove = (
        event: React.PointerEvent<HTMLDivElement>
    ) => {
        if (!dragging) return;

        const next = getPosition(event);

        if (frameRef.current !== null) {
            cancelAnimationFrame(frameRef.current);
        }

        frameRef.current = requestAnimationFrame(() => {
            updatePosition(next);
            frameRef.current = null;
        });
    };

    const handlePointerUp = () => {
        if (frameRef.current !== null) {
            cancelAnimationFrame(frameRef.current);
            frameRef.current = null;
        }

        setDragging(false);
    };

    const handleKeyDown = (
        event: React.KeyboardEvent<HTMLDivElement>
    ) => {
        const step = event.shiftKey ? 10 : 1;

        const directions: Record<string, number> = isVertical
            ? {
                ArrowUp: -step,
                ArrowDown: step,
            }
            : {
                ArrowLeft: -step,
                ArrowRight: step,
            };

        if (event.key === "Home") {
            event.preventDefault();
            updatePosition(0);
            return;
        }

        if (event.key === "End") {
            event.preventDefault();
            updatePosition(100);
            return;
        }

        if (event.key in directions) {
            event.preventDefault();
            updatePosition(current + directions[event.key]);
        }
    };

    React.useEffect(() => {
        return () => {
            if (frameRef.current !== null) {
                cancelAnimationFrame(frameRef.current);
            }
        };
    }, []);

    const positionStyle = isVertical
        ? { top: `${current}%`, left: "50%" }
        : { left: `${current}%`, top: "50%" };

    return (
        <>
            <style>{`
        .image-compare {
          position: relative;
          width: 100%;
          overflow: hidden;
          isolation: isolate;
          border-radius: 12px;
          background: #171717;
          user-select: none;
          -webkit-user-select: none;
          touch-action: pan-y;
          cursor: ew-resize;
        }

        .image-compare[data-orientation="vertical"] {
          cursor: ns-resize;
          touch-action: pan-x;
        }

        .image-compare__layer {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
        }

        .image-compare__layer > img,
        .image-compare__layer > video {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          pointer-events: none;
          -webkit-user-drag: none;
        }

        .image-compare__before {
          z-index: 1;
          will-change: clip-path;
          transition: clip-path 180ms cubic-bezier(.2,.8,.2,1);
        }

        .image-compare[data-dragging="true"]
          .image-compare__before {
          transition: none;
        }

        .image-compare__label {
          position: absolute;
          z-index: 2;
          top: 12px;
          padding: 5px 9px;
          border-radius: 4px;
          background: rgba(20,20,20,.3);
          color: rgba(255,255,255,.9);
          font-size: 11px;
          font-weight: 400;
          letter-spacing: .12em;
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          pointer-events: none;
        }

        .image-compare__label--before {
          left: 12px;
        }

        .image-compare__label--after {
          right: 12px;
        }

        .image-compare__divider {
          position: absolute;
          z-index: 3;
          display: flex;
          align-items: center;
          justify-content: center;
          transform: translate(-50%, -50%);
          pointer-events: none;
        }

        .image-compare__line {
          position: absolute;
          background: rgba(255,255,255,.85);
          box-shadow: 0 0 3px rgba(0,0,0,.12);
        }

        .image-compare[data-orientation="horizontal"]
          .image-compare__line {
          width: 1px;
          height: 100cqh;
        }

        .image-compare[data-orientation="vertical"]
          .image-compare__line {
          width: 100cqw;
          height: 1px;
        }

        .image-compare__handle {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0;
          width: 32px;
          height: 32px;
          border: 1px solid rgba(255,255,255,.85);
          border-radius: 50%;
          background: rgba(255,255,255,.88);
          color: #292929;
          box-shadow: 0 1px 5px rgba(0,0,0,.12);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          cursor: grab;
          pointer-events: auto;
          transition:
            background 180ms ease,
            box-shadow 180ms ease;
        }

        .image-compare__handle:hover {
          background: #fff;
          box-shadow: 0 2px 8px rgba(0,0,0,.16);
        }

        .image-compare__handle:active {
          cursor: grabbing;
        }

        .image-compare__handle:focus-visible {
          outline: 2px solid rgba(255,255,255,.95);
          outline-offset: 3px;
        }

        .image-compare__handle svg {
          width: 12px;
          height: 12px;
          flex-shrink: 0;
          stroke-width: 1.8;
        }

        .image-compare[data-orientation="vertical"]
          .image-compare__handle {
          transform: rotate(90deg);
        }

        @media (prefers-reduced-motion: reduce) {
          .image-compare *,
          .image-compare *::before,
          .image-compare *::after {
            transition: none !important;
          }
        }
      `}</style>

            <div
                ref={rootRef}
                className={`image-compare ${className ?? ""}`}
                data-orientation={orientation}
                data-dragging={dragging}
                style={{
                    aspectRatio,
                    containerType: "size",
                }}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                onLostPointerCapture={handlePointerUp}
            >
                <div className="image-compare__layer">
                    {after}
                </div>

                <div
                    className="image-compare__layer image-compare__before"
                    style={{
                        clipPath: isVertical
                            ? `inset(0 0 ${100 - current}% 0)`
                            : `inset(0 ${100 - current}% 0 0)`,
                    }}
                >
                    {before}
                </div>

                {labels && (
                    <>
                        <span className="image-compare__label image-compare__label--before">
                            {labels[0]}
                        </span>

                        <span className="image-compare__label image-compare__label--after">
                            {labels[1]}
                        </span>
                    </>
                )}

                <div
                    className="image-compare__divider"
                    style={positionStyle}
                >
                    <div className="image-compare__line" />

                    <div
                        className="image-compare__handle"
                        role="slider"
                        tabIndex={0}
                        aria-label="Compare before and after images"
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-valuenow={current}
                        aria-orientation={orientation}
                        onKeyDown={handleKeyDown}
                    >
                        <ChevronLeft />
                        <ChevronRight />
                    </div>
                </div>
            </div>
        </>
    );
}

export default ImageCompare;