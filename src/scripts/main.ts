// The few interactions of the page: the typed words of the hero, the menu
// on small screens, the section of the menu in view, the project filter.

const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// typed words, as on the original home page
const typed = document.querySelector<HTMLElement>(".typed");
if (typed && !reduced) {
  const words: string[] = JSON.parse(typed.dataset.words ?? "[]");
  let w = 0;
  let n = words[0]?.length ?? 0;
  let deleting = true;
  const tick = () => {
    const word = words[w];
    if (deleting) {
      n--;
      if (n <= 0) {
        deleting = false;
        w = (w + 1) % words.length;
      }
    } else {
      n++;
    }
    typed.textContent = words[w].slice(0, Math.max(n, 0));
    let delay = deleting ? 28 : 55;
    if (!deleting && n >= words[w].length) {
      deleting = true;
      delay = 2200;
    }
    if (deleting && n === word.length) delay = 2200;
    setTimeout(tick, delay);
  };
  setTimeout(tick, 2500);
}

// menu on small screens
const sidebar = document.getElementById("sidebar");
const button = document.querySelector<HTMLButtonElement>(".menu-button");
const scrim = document.querySelector<HTMLElement>(".scrim");
const setMenu = (open: boolean) => {
  sidebar?.classList.toggle("open", open);
  button?.setAttribute("aria-expanded", String(open));
  if (scrim) scrim.hidden = !open;
};
button?.addEventListener("click", () => setMenu(!sidebar?.classList.contains("open")));
scrim?.addEventListener("click", () => setMenu(false));
document.addEventListener("keydown", (e) => e.key === "Escape" && setMenu(false));
sidebar?.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));

// the section in view, highlighted in the menu
const links = new Map<string, HTMLElement>();
document.querySelectorAll<HTMLElement>("[data-nav]").forEach((a) => links.set(a.dataset.nav!, a));
const ids = [...links.keys()];
const select = (id: string) => links.forEach((a, key) => a.toggleAttribute("aria-current", key === id));

// a click selects its entry at once, and the scroll it starts does not
// change it (the last sections are too short to reach the middle of the
// window)
let clicked = "";
let clickTimer = 0;
links.forEach((a, id) =>
  a.addEventListener("click", () => {
    clicked = id;
    select(id);
    clearTimeout(clickTimer);
    clickTimer = window.setTimeout(() => (clicked = ""), 1200);
  }),
);

const update = () => {
  if (clicked) return;
  const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
  if (atBottom) return select(ids[ids.length - 1]);
  // the last section whose top is above 40% of the window
  const line = window.innerHeight * 0.4;
  let current = ids[0];
  for (const id of ids) {
    const section = document.getElementById(id);
    if (section && section.getBoundingClientRect().top <= line) current = id;
  }
  select(current);
};
let ticking = false;
window.addEventListener(
  "scroll",
  () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      update();
    });
  },
  { passive: true },
);
window.addEventListener("scrollend", () => {
  clicked = "";
  update();
});
update();

// project filter
const filters = document.querySelectorAll<HTMLButtonElement>("[data-filter]");
const cards = document.querySelectorAll<HTMLElement>(".projects [data-field]");
filters.forEach((f) =>
  f.addEventListener("click", () => {
    filters.forEach((b) => b.setAttribute("aria-pressed", String(b === f)));
    cards.forEach((c) => (c.hidden = f.dataset.filter !== "All" && c.dataset.field !== f.dataset.filter));
  }),
);
