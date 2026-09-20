export default function Section({ id, label, title, children }) {
  return (
    <section id={id} className="scroll-mt-20 py-20">
      <div className="mx-auto max-w-6xl px-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-brand-600">
          {label}
        </p>
        <h2 className="mt-2 font-display text-3xl font-bold tracking-tight md:text-4xl">
          {title}
        </h2>
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}