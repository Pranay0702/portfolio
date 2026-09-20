import { motion } from "framer-motion";
import ShiningText from "./ShiningText";

const stack = ["Java", "Spring Boot", "React", "Node.js", "PostgreSQL", "MongoDB"];

const coneTransition = { delay: 0.3, duration: 0.8, ease: "easeInOut" };

export default function Hero() {
  return (
    <section className="relative z-0 flex min-h-[85vh] w-full flex-col items-center justify-center overflow-hidden bg-white">
      {/* Lamp effect background */}
      <div className="absolute top-0 isolate z-0 flex w-screen flex-1 items-start justify-center">
        <div className="absolute top-0 z-50 h-48 w-screen bg-transparent opacity-10 backdrop-blur-md" />

        {/* Main glow */}
        <div className="absolute inset-auto z-50 h-36 w-[28rem] translate-y-[30%] rounded-full bg-brand-400/50 opacity-80 blur-3xl" />

        {/* Lamp */}
        <motion.div
          initial={{ width: "8rem" }}
          whileInView={{ width: "16rem" }}
          viewport={{ once: true }}
          transition={coneTransition}
          className="absolute top-0 z-30 h-36 -translate-y-[20%] rounded-full bg-brand-400/50 blur-2xl"
        />

        {/* Top line */}
        <motion.div
          initial={{ width: "15rem" }}
          whileInView={{ width: "30rem" }}
          viewport={{ once: true }}
          transition={coneTransition}
          className="absolute inset-auto z-50 h-0.5 translate-y-[10%] bg-brand-400/70"
        />

        {/* Left cone */}
        <motion.div
          initial={{ opacity: 0.5, width: "15rem" }}
          whileInView={{ opacity: 1, width: "30rem" }}
          viewport={{ once: true }}
          transition={coneTransition}
          style={{
            backgroundImage:
              "conic-gradient(from 70deg at center top, rgba(95,191,138,0.6), transparent, transparent)",
          }}
          className="absolute inset-auto right-1/2 h-56 w-[30rem] overflow-visible"
        >
          <div className="absolute bottom-0 left-0 z-20 h-40 w-full bg-white [mask-image:linear-gradient(to_top,white,transparent)]" />
          <div className="absolute bottom-0 left-0 z-20 h-full w-40 bg-white [mask-image:linear-gradient(to_right,white,transparent)]" />
        </motion.div>

        {/* Right cone */}
        <motion.div
          initial={{ opacity: 0.5, width: "15rem" }}
          whileInView={{ opacity: 1, width: "30rem" }}
          viewport={{ once: true }}
          transition={coneTransition}
          style={{
            backgroundImage:
              "conic-gradient(from 290deg at center top, transparent, transparent, rgba(95,191,138,0.6))",
          }}
          className="absolute inset-auto left-1/2 h-56 w-[30rem]"
        >
          <div className="absolute bottom-0 right-0 z-20 h-full w-40 bg-white [mask-image:linear-gradient(to_left,white,transparent)]" />
          <div className="absolute bottom-0 right-0 z-20 h-40 w-full bg-white [mask-image:linear-gradient(to_top,white,transparent)]" />
        </motion.div>
      </div>

      {/* Content */}
      <motion.div
        initial={{ y: 100, opacity: 0.5 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ ease: "easeInOut", delay: 0.3, duration: 0.8 }}
        className="relative z-50 flex w-full max-w-4xl flex-1 -translate-y-10 flex-col items-center justify-center px-6 py-20 text-center"
      >
        <span className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white/70 px-4 py-1.5 text-xs font-medium backdrop-blur">
          <span className="h-2 w-2 rounded-full bg-brand-500" />
          <ShiningText text="Open to collaborate on great projects" />
        </span>

        <h1 className="mt-6 font-display text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">
          Hi, I'm Pranay.
          <br />
          I build <span className="text-brand-500">full-stack</span> apps.
        </h1>

        <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
          Software engineer from Kathmandu, Nepal. I work with Java, Spring
          Boot and the MERN stack to turn ideas into clean, reliable products.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <a
            href="#projects"
            className="rounded-full bg-brand-500 px-7 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-600"
          >
            View projects
          </a>
          <a
            href="#contact"
            className="rounded-full border border-brand-200 bg-white px-7 py-3 text-sm font-semibold transition-colors hover:border-brand-400 hover:text-brand-600"
          >
            Contact me
          </a>
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {stack.map((tech) => (
            <span
              key={tech}
              className="rounded-md bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700"
            >
              {tech}
            </span>
          ))}
        </div>
      </motion.div>
    </section>
  );
}