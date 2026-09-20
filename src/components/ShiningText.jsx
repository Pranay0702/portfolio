import { motion } from "framer-motion";

export default function ShiningText({ text, className = "" }) {
    return (
        <motion.span
            className={`bg-clip-text text-transparent ${className}`}
            style={{
                backgroundImage:
                    "linear-gradient(110deg, #5b6b62 40%, #2f9e6b 50%, #5b6b62 60%)",
                backgroundSize: "250% 100%",
            }}
            initial={{ backgroundPosition: "200% 0" }}
            animate={{ backgroundPosition: "-200% 0" }}
            transition={{ repeat: Infinity, duration: 2.5, ease: "linear" }}
        >
            {text}
        </motion.span>
    );
}