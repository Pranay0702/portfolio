export default function Footer() {
  return (
    <footer className="border-t border-brand-100 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-6 text-sm text-muted md:flex-row">
        <p>© {new Date().getFullYear()} Pranay Shakya. All rights reserved.</p>
        <p>Built with React & Tailwind CSS</p>
      </div>
    </footer>
  );
}