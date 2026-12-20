// Level 3: flood sim. A home pipe is small, so junk traffic crowds out the game.

import { el } from '../lib/dom.js';

const PIPE = 100; // pretend home connection, megabits per second
const GAME = 5; // what the game actually needs

export function mountFlood(root) {
  const slider = el('input', { type: 'range', min: '0', max: '300', value: '0', 'aria-label': 'Junk traffic' });
  const you = el('div', { class: 'you' });
  const junk = el('div', { class: 'junk' });
  const msg = el('p', { class: 'status', 'aria-live': 'polite' });
  const readout = el('p', { class: 'muted small' });

  function draw() {
    const flood = Number(slider.value);
    const total = GAME + flood;
    // Your share of the pipe shrinks once the total is bigger than the pipe.
    const yourShare = Math.min(GAME, (PIPE * GAME) / Math.max(total, PIPE));
    you.style.width = (yourShare / PIPE) * 100 + '%';
    junk.style.width = Math.min(100 - (yourShare / PIPE) * 100, (flood / PIPE) * 100) + '%';
    const ping = flood < 50 ? 24 : flood < 95 ? 90 : flood < 150 ? 480 : 999;
    readout.textContent =
      'Your pipe: ' + PIPE + ' Mbps. Game needs ' + GAME + '. Junk coming in: ' + flood + ' Mbps.';
    msg.textContent =
      flood === 0 ? 'No flood. Ping is 24ms and life\'s good. Drag the slider.'
      : flood < 50 ? 'A bit of junk, but the pipe can cope. Ping ' + ping + 'ms.'
      : flood < 95 ? 'Pipe\'s nearly full. Ping ' + ping + 'ms and you\'re rubber banding.'
      : flood < 150 ? 'Pipe\'s full. Your game packets are queueing behind junk. Ping ' + ping + 'ms.'
      : 'Totally flooded. Ping ' + ping + 'ms, then disconnected. Your PC\'s fine though, the pipe\'s just full.';
  }

  slider.addEventListener('input', draw);
  draw();
  const sliderEnds = el('div', { class: 'slider-ends' },
    el('span', {}, '0 Mbps'),
    el('span', {}, '300 Mbps'),
  );
  root.append(
    el('label', {}, 'Junk traffic aimed at your house:'),
    slider,
    sliderEnds,
    el('div', { class: 'pipe', 'aria-hidden': 'true' }, you, junk),
    el('p', { class: 'sim-label' }, 'Green = your game. Red = junk. The bar is your home pipe.'),
    readout,
    msg,
    el('button', { class: 'btn-secondary', onclick: () => { slider.value = '0'; draw(); } }, 'Restart router (new IP, flood misses)'),
  );
}
