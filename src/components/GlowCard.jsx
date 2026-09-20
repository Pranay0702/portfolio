import { useEffect, useRef } from "react";

const glowColorMap = {
    brand: { base: 150, spread: 40 }, // stays in the green range
    blue: { base: 220, spread: 200 },
    purple: { base: 280, spread: 300 },
    green: { base: 120, spread: 200 },
    red: { base: 0, spread: 200 },
    orange: { base: 30, spread: 200 },
};

export default function GlowCard({
    children,
    className = "",
    glowColor = "brand",
}) {
    const cardRef = useRef(null);

    useEffect(() => {
        const syncPointer = (e) => {
            const { clientX: x, clientY: y } = e;
            const el = cardRef.current;
            if (!el) return;
            el.style.setProperty("--x", x.toFixed(2));
            el.style.setProperty("--xp", (x / window.innerWidth).toFixed(2));
            el.style.setProperty("--y", y.toFixed(2));
            el.style.setProperty("--yp", (y / window.innerHeight).toFixed(2));
        };

        document.addEventListener("pointermove", syncPointer);
        return () => document.removeEventListener("pointermove", syncPointer);
    }, []);

    const { base, spread } = glowColorMap[glowColor];

    const style = {
        "--base": base,
        "--spread": spread,
        "--radius": "24",
        "--border": "2",
        "--backdrop": "hsl(150 30% 97% / 0.8)",
        "--backup-border": "hsl(150 30% 88%)",
        "--size": "220",
        "--outer": "1",
        "--bg-spot-opacity": "0.18",
        "--border-size": "calc(var(--border, 2) * 1px)",
        "--spotlight-size": "calc(var(--size, 150) * 1px)",
        "--hue": "calc(var(--base) + (var(--xp, 0) * var(--spread, 0)))",
        backgroundImage: `radial-gradient(
      var(--spotlight-size) var(--spotlight-size) at
      calc(var(--x, 0) * 1px)
      calc(var(--y, 0) * 1px),
      hsl(var(--hue, 210) calc(var(--saturation, 100) * 1%) calc(var(--lightness, 70) * 1%) / var(--bg-spot-opacity, 0.1)), transparent
    )`,
        backgroundColor: "var(--backdrop, transparent)",
        backgroundSize:
            "calc(100% + (2 * var(--border-size))) calc(100% + (2 * var(--border-size)))",
        backgroundPosition: "50% 50%",
        backgroundAttachment: "fixed",
        border: "var(--border-size) solid var(--backup-border)",
        position: "relative",
    };

    return (
        <div
            ref={cardRef}
            data-glow
            style={style}
            className={`relative flex flex-col rounded-3xl shadow-[0_1rem_2rem_-1.25rem_rgba(16,35,26,0.35)] ${className}`}
        >
            <div data-glow></div>
            {children}
        </div>
    );
}