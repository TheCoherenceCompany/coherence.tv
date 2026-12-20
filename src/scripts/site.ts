/* Behaviour the old React app kept in state, as plain DOM code. The pages are complete HTML
   without it: this only adds the nav border on scroll, the tab and track selection, and the
   "Start a conversation" form steps. No framework ships to the browser. */

// Nav: a border once the page has scrolled (was React state `scrolled`).
const nav = document.querySelector('#root .nav');
if (nav) {
  const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 8);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

// Placeholder links (the footer "Newsletter" has no address yet): do not jump to the top.
document.addEventListener('click', (e) => {
  const a = (e.target as Element | null)?.closest('a[href="#"]');
  if (a) e.preventDefault();
});

// Journey track: clicking a step marks it.
document.querySelectorAll<HTMLElement>('[data-journey]').forEach((track) => {
  const steps = [...track.querySelectorAll<HTMLElement>('.journey-step')];
  steps.forEach((step) => step.addEventListener('click', () => {
    steps.forEach((s) => s.classList.toggle('void', s === step));
  }));
});

// Persona selector: tabs switch the panel; the panel fades in again, as when React re-mounted it.
document.querySelectorAll<HTMLElement>('[data-persona]').forEach((root) => {
  const tabs = [...root.querySelectorAll<HTMLElement>('.persona-tab')];
  const panels = [...root.querySelectorAll<HTMLElement>('.persona-panel')];
  tabs.forEach((tab, i) => tab.addEventListener('click', () => {
    tabs.forEach((t, j) => {
      t.classList.toggle('active', j === i);
      t.setAttribute('aria-selected', String(j === i));
    });
    panels.forEach((p, j) => {
      p.hidden = j !== i;
      if (j === i) { p.style.animation = 'none'; void p.offsetWidth; p.style.animation = ''; }
    });
  }));
});

// Start a conversation: choose a path, then "send" shows the thank-you note.
const startPaths = document.querySelector<HTMLElement>('[data-start-paths]');
if (startPaths) {
  const input = document.querySelector<HTMLInputElement>('[data-start-pathway]');
  const cards = [...startPaths.querySelectorAll<HTMLElement>('.routing-card')];
  cards.forEach((card) => card.addEventListener('click', () => {
    cards.forEach((c) => {
      const on = c === card;
      c.classList.toggle('active', on);
      c.style.border = on ? '1px solid var(--teal-500)' : '';
      c.style.background = on ? 'var(--teal-050)' : '';
      c.querySelector<HTMLElement>('[data-off]')!.hidden = on;
      c.querySelector<HTMLElement>('[data-on]')!.hidden = !on;
    });
    if (input) input.value = card.dataset.path ?? '';
  }));
  const form = document.querySelector<HTMLFormElement>('[data-start-form]');
  const done = document.querySelector<HTMLElement>('[data-start-done]');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    form.hidden = true;
    if (done) done.hidden = false;
  });
}
