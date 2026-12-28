import { useEffect, useRef, useSyncExternalStore } from "react";
import Hall from "./components/Hall";
import Machine from "./components/Machine";
import { machines } from "./data/machines";

// "#/snake" opens a machine. Anything else is the hall, so "#know-me" still scrolls.
const readHash = () => window.location.hash;
const watchHash = (fn) => {
  window.addEventListener("hashchange", fn);
  return () => window.removeEventListener("hashchange", fn);
};

export default function App() {
  const hash = useSyncExternalStore(watchHash, readHash);
  const machine = machines.find((m) => `#/${m.id}` === hash);
  const last = useRef(null);

  // On a fresh visit the browser looks for "#know-me" before React has drawn it.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id && !id.startsWith("/")) document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("locked", Boolean(machine));
    document.title = machine
      ? `${machine.label ?? machine.name} | Pranay Shakya`
      : "Pranay Shakya | Software Engineer";
    if (machine) last.current = machine.id;
    else if (last.current) {
      // Step back to the cabinet you were just using.
      document.getElementById(`cab-${last.current}`)?.focus({ preventScroll: true });
      last.current = null;
    }
  }, [machine]);

  return (
    <>
      <Hall away={Boolean(machine)} />
      {machine && <Machine key={machine.id} machine={machine} />}
    </>
  );
}
