// localStorage can throw (private mode, blocked cookies), so never let it break the page.
export function load(key, fallback) {
  try {
    const raw = localStorage.getItem(`arcade:${key}`);
    return raw === null ? fallback : JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function save(key, value) {
  try {
    localStorage.setItem(`arcade:${key}`, JSON.stringify(value));
  } catch {
    // Not saved. The site still works for this visit.
  }
}

export const getBest = (id) => load(`best:${id}`, 0);
export const setBest = (id, score) => save(`best:${id}`, score);
