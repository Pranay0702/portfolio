import { useEffect, useRef, useSyncExternalStore } from "react";
import Machine from "./components/Machine";
import Portfolio from "./components/Portfolio";
import { machines } from "./data/machines";

// "#/snake" opens a game. Anything else is a place on the page, such as "#projects".
const readHash = () => window.location.hash;
const watchHash = (fn) => {
  window.addEventListener("hashchange", fn);
  return () => window.removeEventListener("hashchange", fn);
};
const jumpTo = (hash) =>
  document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "instant" });

export default function App() {
  const hash = useSyncExternalStore(watchHash, readHash);
  const machine = machines.find((m) => `#/${m.id}` === hash);
  const last = useRef(null);

  // On a fresh visit the browser looks for "#projects" before React has drawn it.
  useEffect(() => {
    const old = window.location.hash.match(/^#\/(about|projects|skills|contact)$/);
    if (old) window.location.replace(`#${old[1]}`); // links from the first arcade version
    if (!window.location.hash.startsWith("#/")) jumpTo(window.location.hash);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("locked", Boolean(machine));
    document.title = `${machine ? machine.name : "Pranay Shakya"} | ${machine ? "Pranay Shakya" : "Software Engineer"}`;
    if (machine) last.current = machine.id;
    else if (last.current) {
      // Step back to the cabinet you were using, unless you left for another section.
      if (hash.length > 2) jumpTo(hash);
      else document.getElementById(`cab-${last.current}`)?.focus({ preventScroll: true });
      last.current = null;
    }
  }, [machine, hash]);

  return (
    <>
      <Portfolio away={Boolean(machine)} />
      {machine && <Machine key={machine.id} machine={machine} />}
    </>
  );
}
