/**
 * Page interactions: draw-in on scroll, process line, project dialogs, services accordion,
 * skill tabs, sectors toggle, copy email.
 * Everything is server-rendered; without this script all content stays open and readable.
 */

const $$ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) =>
  Array.from(root.querySelectorAll<T>(sel));

/* ---------- dialogs ---------- */
function openDialog(d: HTMLDialogElement | null) {
  if (!d || d.open) return;
  d.showModal();
}

$$('[data-open-dialog]').forEach((el) =>
  el.addEventListener('click', () => openDialog(document.getElementById(el.dataset.openDialog!) as HTMLDialogElement)),
);

$$<HTMLDialogElement>('dialog').forEach((d) => {
  $$('[data-close]', d).forEach((b) => b.addEventListener('click', () => d.close()));
  // close on a click on the backdrop (outside the dialog box)
  d.addEventListener('click', (e) => {
    if (e.target !== d) return;
    const r = d.getBoundingClientRect();
    const inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
    if (!inside) d.close();
  });
});

/* ---------- services accordion: one group open at a time ---------- */
$$('[data-accordion]').forEach((acc) => {
  const buttons = $$<HTMLButtonElement>('.acc__btn', acc);
  const panelOf = (b: HTMLButtonElement) => document.getElementById(b.getAttribute('aria-controls')!)!;
  const setOpen = (target: HTMLButtonElement | null) =>
    buttons.forEach((b) => {
      const open = b === target;
      b.setAttribute('aria-expanded', String(open));
      panelOf(b).hidden = !open;
    });
  setOpen(buttons[0] ?? null);
  buttons.forEach((b) =>
    b.addEventListener('click', () => setOpen(b.getAttribute('aria-expanded') === 'true' ? null : b)),
  );
});

/* ---------- skill tabs (WAI-ARIA tabs pattern with arrow keys) ---------- */
$$('[data-tabs]').forEach((root) => {
  const tabs = $$<HTMLButtonElement>('[role="tab"]', root);
  const panels = tabs.map((t) => document.getElementById(t.getAttribute('aria-controls')!)!);
  const select = (i: number, focus = false) => {
    tabs.forEach((t, j) => {
      const on = i === j;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      panels[j]!.hidden = !on;
    });
    if (focus) tabs[i]!.focus();
    // replay the chip animation for the newly shown panel
    $$('.chip', panels[i]!).forEach((c) => {
      c.style.animation = 'none';
      void c.offsetWidth;
      c.style.animation = '';
    });
  };
  select(0);
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => select(i));
    t.addEventListener('keydown', (e) => {
      const n = tabs.length;
      const to =
        e.key === 'ArrowRight' ? (i + 1) % n
        : e.key === 'ArrowLeft' ? (i - 1 + n) % n
        : e.key === 'Home' ? 0
        : e.key === 'End' ? n - 1
        : -1;
      if (to < 0) return;
      e.preventDefault();
      select(to, true);
    });
  });
});

/* ---------- sectors: show 6, toggle the rest ---------- */
$$<HTMLButtonElement>('[data-sectors-toggle]').forEach((btn) => {
  const list = document.getElementById(btn.getAttribute('aria-controls')!)!;
  const extras = $$('[data-extra]', list);
  const set = (all: boolean) => {
    extras.forEach((s) => (s.hidden = !all));
    btn.setAttribute('aria-expanded', String(all));
    btn.textContent = all ? btn.dataset.less! : btn.dataset.more!;
  };
  set(false);
  btn.addEventListener('click', () => set(btn.getAttribute('aria-expanded') !== 'true'));
});

/* ---------- draw-in: lines and logos come to life as they scroll into view ---------- */
function reveal(el: Element) {
  el.classList.add('in-view');
  el.querySelectorAll('.logo--view').forEach((l) => l.classList.add('logo--draw'));
}
const drawables = $$('[data-draw]');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        reveal(entry.target);
        io.unobserve(entry.target);
      }
    },
    { threshold: 0.35 },
  );
  drawables.forEach((el) => io.observe(el));
} else {
  drawables.forEach(reveal);
}

/* ---------- process line: a bracket from the first step to the last, measured to fit ---------- */
$$('[data-steps]').forEach((wrap) => {
  const svg = wrap.querySelector<SVGSVGElement>('.steps__line');
  const path = svg?.querySelector('path');
  const list = wrap.querySelector('ol');
  if (!svg || !path || !list) return;
  const OUT = 12; // how far the line sits outside the cards
  const R = 18; // corner radius, echoing the logo's bracket
  const layout = () => {
    const cards = Array.from(list.children);
    if (!cards.length) return;
    const box = list.getBoundingClientRect();
    const first = cards[0]!.getBoundingClientRect();
    const last = cards[cards.length - 1]!.getBoundingClientRect();
    const w = box.width + OUT * 2;
    const h = box.height + OUT * 2;
    svg.setAttribute('width', String(w));
    svg.setAttribute('height', String(h));
    svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
    const top = 1.5;
    const right = w - 1.5;
    const bottom = h - 1.5;
    const startX = first.left - box.left + OUT + 10;
    const endX = last.left - box.left + OUT + 10;
    path.setAttribute(
      'd',
      `M${startX},${top} H${right - R} A${R},${R} 0 0 1 ${right},${top + R} V${bottom - R} A${R},${R} 0 0 1 ${right - R},${bottom} H${endX}`,
    );
  };
  layout();
  new ResizeObserver(layout).observe(list);
});

/* ---------- copy email (for browsers with no email app set up) ---------- */
$$<HTMLButtonElement>('[data-copy]').forEach((btn) => {
  const label = btn.querySelector('[data-copy-label]');
  const status = btn.parentElement?.querySelector('[data-copy-status]');
  let timer: number | undefined;
  btn.addEventListener('click', async () => {
    const text = btn.dataset.copy!;
    let ok = false;
    try {
      await navigator.clipboard.writeText(text);
      ok = true;
    } catch {
      const ta = Object.assign(document.createElement('textarea'), { value: text, readOnly: true });
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.append(ta);
      ta.select();
      ok = document.execCommand('copy');
      ta.remove();
    }
    if (label) label.textContent = ok ? 'Copied' : 'Copy failed';
    if (status) status.textContent = ok ? `${text} copied to clipboard` : `Couldn't copy. The address is ${text}`;
    window.clearTimeout(timer);
    timer = window.setTimeout(() => {
      if (label) label.textContent = 'Copy';
    }, 2200);
  });
});
