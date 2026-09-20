import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

function Word({ children, range, progress }) {
    const opacity = useTransform(progress, range, [0.15, 1]);
    return (
        <motion.span style={{ opacity }} className="mr-[0.25em] inline-block">
            {children}
        </motion.span>
    );
}

export default function ScrollReveal({ text }) {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start 0.85", "end 0.5"],
    });

    const words = text.split(" ");

    return (
        <section className="py-24">
            <p
                ref={ref}
                className="mx-auto max-w-4xl px-6 font-display text-3xl font-bold leading-snug tracking-tight md:text-5xl"
            >
                {words.map((word, i) => {
                    const start = i / words.length;
                    const end = start + 1 / words.length;
                    return (
                        <Word key={i} range={[start, end]} progress={scrollYProgress}>
                            {word}
                        </Word>
                    );
                })}
            </p>
        </section>
    );
}