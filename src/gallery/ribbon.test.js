import { createRibbonMotion } from './ribbon';

function setup() {
  const gallery = document.createElement('section');
  gallery.innerHTML = '<div class="ribbon-track"><div class="ribbon-row"><div class="ribbon-copy"></div></div></div>'.repeat(2);
  document.body.appendChild(gallery);
  let visible = true, copyWidth = 1000, pending;
  gallery.getBoundingClientRect = () => visible ? { top: 100, bottom: 500 } : { top: -500, bottom: -100 };
  const tracks = [...gallery.querySelectorAll('.ribbon-track')];
  tracks.forEach(track => { track.querySelector('.ribbon-copy').getBoundingClientRect = () => ({ width: copyWidth }); });
  const win = new EventTarget();
  Object.assign(win, {
    scrollY: 0, innerHeight: 800,
    getComputedStyle: () => ({ columnGap: '12px' }),
    requestAnimationFrame: jest.fn(callback => { pending = callback; return 1; }),
    cancelAnimationFrame: jest.fn(() => { pending = null; }),
  });
  const engine = createRibbonMotion(gallery, win);
  const scroll = y => {
    win.scrollY = y;
    win.dispatchEvent(new Event('scroll'));
    const callback = pending;
    pending = null;
    callback?.();
  };
  return { engine, tracks, win, scroll, hide: () => { visible = false; }, show: () => { visible = true; }, resize: width => { copyWidth = width; win.dispatchEvent(new Event('resize')); } };
}

afterEach(() => { document.body.innerHTML = ''; });

test('page scrolling moves the rows in opposite directions and preserves a manual swipe offset', () => {
  const { engine, tracks, scroll } = setup();
  engine.setEnabled(true);
  const initial = tracks.map(track => track.scrollLeft);
  scroll(200);
  expect(tracks[0].scrollLeft).toBeLessThan(initial[0]);
  expect(tracks[1].scrollLeft).toBeGreaterThan(initial[1]);
  tracks[0].scrollLeft += 180;
  tracks[0].dispatchEvent(new Event('scroll'));
  const manuallySwiped = tracks[0].scrollLeft;
  scroll(300);
  expect(tracks[0].scrollLeft).toBeCloseTo(manuallySwiped - 15);
  engine.destroy();
});

test('long swipes wrap to an identical copy instead of reaching an empty edge', () => {
  const { engine, tracks } = setup();
  const cycle = tracks[0].scrollLeft;
  for (const position of [cycle * 0.4, cycle * 2.7]) {
    tracks[0].scrollLeft = position;
    tracks[0].dispatchEvent(new Event('scroll'));
    expect(tracks[0].scrollLeft % cycle).toBeCloseTo(position % cycle);
    expect(tracks[0].scrollLeft).toBeGreaterThanOrEqual(cycle / 2);
    expect(tracks[0].scrollLeft).toBeLessThan(cycle * 1.5);
  }
  engine.destroy();
});

test('turning motion off leaves manual scrolling available and resuming does not catch up old page movement', () => {
  const { engine, tracks, scroll } = setup();
  tracks[0].scrollLeft += 100;
  const manualPosition = tracks[0].scrollLeft;
  scroll(400);
  expect(tracks[0].scrollLeft).toBe(manualPosition);
  engine.setEnabled(true);
  scroll(420);
  expect(tracks[0].scrollLeft).toBeCloseTo(manualPosition - 3);
  engine.destroy();
});

test('offscreen scrolling is ignored and resizing preserves the selected position in the row', () => {
  const { engine, tracks, scroll, hide, show, resize } = setup();
  engine.setEnabled(true);
  const initial = tracks[0].scrollLeft;
  hide(); scroll(500);
  expect(tracks[0].scrollLeft).toBe(initial);
  show(); scroll(520);
  expect(tracks[0].scrollLeft).toBeCloseTo(initial - 3);
  const relativePosition = tracks[0].scrollLeft / 1012;
  resize(1200);
  expect(tracks[0].scrollLeft).toBeCloseTo(relativePosition * 1212);
  engine.destroy();
});

test('cleanup stops page and row scroll handlers', () => {
  const { engine, tracks, scroll } = setup();
  engine.setEnabled(true);
  engine.destroy();
  tracks[0].scrollLeft = 0;
  tracks[0].dispatchEvent(new Event('scroll'));
  scroll(200);
  expect(tracks[0].scrollLeft).toBe(0);
});

test('keyboard focus pauses its row and pointer interaction allows page-scroll movement again', () => {
  const { engine, tracks, win, scroll } = setup();
  engine.setEnabled(true);
  tracks[0].tabIndex = 0;
  tracks[0].focus();
  win.dispatchEvent(new KeyboardEvent('keydown', { key: 'Tab' }));
  const initial = tracks.map(track => track.scrollLeft);
  scroll(100);
  expect(tracks[0].scrollLeft).toBe(initial[0]);
  expect(tracks[1].scrollLeft).toBeGreaterThan(initial[1]);
  win.dispatchEvent(new Event('pointerdown'));
  scroll(200);
  expect(tracks[0].scrollLeft).toBeLessThan(initial[0]);
  engine.destroy();
});

test('slow page movement accumulates even when the browser rounds horizontal positions', () => {
  const { engine, tracks, scroll } = setup();
  let position = tracks[0].scrollLeft;
  const initial = position;
  Object.defineProperty(tracks[0], 'scrollLeft', { get: () => position, set: value => { position = Math.round(value); } });
  engine.setEnabled(true);
  for (let y = 1; y <= 20; y++) scroll(y);
  expect(tracks[0].scrollLeft).toBe(initial - 3);
  engine.destroy();
});
