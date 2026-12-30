// GridOverlay: atalho (⌘G / Ctrl+G por padrão) que mostra as colunas do grid.
// Cada coluna cresce com scaleY 0 → 1 em 1.5s, com 30ms de atraso por coluna.

// GridOverlay: atalho (⌘G / Ctrl+G por padrão) que mostra as colunas do grid.
// Cada coluna cresce com scaleY 0 → 1 em 1.5s, com 30ms de atraso por coluna.
function createGridOverlay(el, { columns = 12, shortcut = "g" } = {}) {
  let on = false;
  let hideTimer = 0;
  let raf = 0;
  const hideAfter = 1500 + 30 * columns;
  // visibility só some depois da transição de saída terminar.
  const set = (next) => {
    if (next === on) return;
    on = next;
    clearTimeout(hideTimer);
    cancelAnimationFrame(raf);
    if (on) {
      el.style.visibility = "visible";
      raf = requestAnimationFrame(() => el.classList.add("is-on"));
    } else {
      el.classList.remove("is-on");
      hideTimer = window.setTimeout(() => (el.style.visibility = "hidden"), hideAfter);
    }
  };
  window.addEventListener("keydown", (e) => {
    if (shortcut && (e.metaKey || e.ctrlKey) && e.key.toLowerCase() === shortcut) {
      e.preventDefault();
      set(!on);
    }
  });
  return {
    show: () => set(true),
    hide: () => set(false),
    toggle: () => set(!on),
    get isOn() {
      return on;
    },
  };
}
const grid = createGridOverlay(document.querySelector(".grid-overlay"));
document.querySelector(".toggle").addEventListener("click", () => grid.toggle());
// Tecla R: repete a animação da demonstração.
const onReplay = (fn) =>
  window.addEventListener("keydown", (e) => {
    if (e.key.toLowerCase() === "r") fn();
  });
const wait = (ms) => new Promise((r) => window.setTimeout(r, ms));
onReplay(async () => {
  grid.show();
  await wait(2600);
  grid.hide();
});