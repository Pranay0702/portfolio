// One small bus so the keyboard and the on-screen joystick drive machines the same way.
// Names: left, right, up, down, a, pause
const listeners = new Set();

export function onControl(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

const emit = (name, down) => listeners.forEach((fn) => fn(name, down));
export const press = (name) => emit(name, true);
export const release = (name) => emit(name, false);
