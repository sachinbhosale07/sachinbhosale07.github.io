// Add page-scroll movement to the browser's own horizontal scrolling. Keeping
// both in scrollLeft preserves touch momentum and the visitor's manual offset.
export function createRibbonMotion(gallery, win = window) {
  const tracks = [...gallery.querySelectorAll('.ribbon-track')];
  const cycles = [];
  const remainders = [];
  let enabled = false, lastY = win.scrollY, frame = 0, keyboardNavigation = false;

  function normalize(position, cycle) {
    if (!cycle || (position >= cycle / 2 && position < cycle * 1.5)) return position;
    return cycle / 2 + (((position - cycle / 2) % cycle) + cycle) % cycle;
  }
  function wrap(track, cycle) {
    const position = normalize(track.scrollLeft, cycle);
    if (position !== track.scrollLeft) track.scrollLeft = position;
  }

  function measure() {
    tracks.forEach((track, index) => {
      const row = track.querySelector('.ribbon-row');
      const copy = row.querySelector('.ribbon-copy');
      const cycle = copy.getBoundingClientRect().width + (parseFloat(win.getComputedStyle(row).columnGap) || 0);
      const position = cycles[index] ? track.scrollLeft / cycles[index] : 1;
      cycles[index] = cycle;
      track.scrollLeft = normalize(position * cycle, cycle);
      remainders[index] = 0;
    });
    lastY = win.scrollY;
  }

  function update() {
    frame = 0;
    const delta = win.scrollY - lastY;
    lastY = win.scrollY;
    const bounds = gallery.getBoundingClientRect();
    if (!enabled || !delta || bounds.bottom <= 0 || bounds.top >= win.innerHeight) return;
    tracks.forEach((track, index) => {
      // Keep the row still while someone reads or navigates it with a keyboard.
      if (keyboardNavigation && track.contains(gallery.ownerDocument.activeElement)) return;
      const position = normalize(track.scrollLeft + delta * (index % 2 ? 0.15 : -0.15) + remainders[index], cycles[index]);
      track.scrollLeft = position;
      // Some browsers round scrollLeft. Retain fractions so slow scrolling
      // still produces the same movement as larger scroll gestures.
      remainders[index] = position - track.scrollLeft;
    });
  }

  function scroll() {
    if (!frame) frame = win.requestAnimationFrame(update);
  }
  function onKey() { keyboardNavigation = true; }
  function onPointer() { keyboardNavigation = false; }
  const rowScrolls = tracks.map((track, index) => {
    const listener = () => wrap(track, cycles[index]);
    track.addEventListener('scroll', listener, { passive: true });
    return listener;
  });
  measure();
  win.addEventListener('scroll', scroll, { passive: true });
  win.addEventListener('resize', measure);
  win.addEventListener('keydown', onKey);
  win.addEventListener('pointerdown', onPointer, { passive: true });

  return {
    setEnabled(value) { enabled = value; lastY = win.scrollY; },
    destroy() {
      win.cancelAnimationFrame(frame);
      win.removeEventListener('scroll', scroll);
      win.removeEventListener('resize', measure);
      win.removeEventListener('keydown', onKey);
      win.removeEventListener('pointerdown', onPointer);
      tracks.forEach((track, index) => track.removeEventListener('scroll', rowScrolls[index]));
    },
  };
}
