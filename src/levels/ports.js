// Level 2: ports as doors, shown as plain rows. Toggling a row open lets the fake scan find it.

import { el } from '../lib/dom.js';

const DOORS = [
  { port: 25565, name: 'game server', risk: 'Friends can join. So can strangers, and they\'ll try every default password.' },
  { port: 80, name: 'little website', risk: 'Anyone can load it. That includes bots poking at login pages all day.' },
  { port: 22, name: 'remote login', risk: 'This one\'s juicy. If the password\'s weak, someone can just walk in.' },
  { port: 554, name: 'security camera', risk: 'Cameras are famous for bad default passwords. And people forget this door exists.' },
  { port: 3389, name: 'remote desktop', risk: 'Your whole desktop, if they guess right. Keep this one shut, seriously.' },
];

export function mountPorts(root) {
  const open = new Set();
  const row = el('div', { class: 'door-list' });
  const log = el('div', { class: 'log', hidden: true, 'aria-live': 'polite' });
  const msg = el('p', { class: 'status' }, 'Click a door row to open or shut it, then run the scan.');

  const cards = DOORS.map((d) => {
    const card = el('button', { class: 'door-row', 'aria-pressed': 'false', onclick: () => toggle(d) },
      el('span', { class: 'door-port' }, String(d.port)),
      el('span', { class: 'door-name' }, d.name),
      el('span', { class: 'door-state' }, 'shut'));
    return { d, card };
  });

  function toggle(d) {
    open.has(d.port) ? open.delete(d.port) : open.add(d.port);
    draw();
  }

  function draw() {
    for (const { d, card } of cards) {
      const isOpen = open.has(d.port);
      card.classList.toggle('open', isOpen);
      card.setAttribute('aria-pressed', isOpen ? 'true' : 'false');
      card.lastChild.textContent = isOpen ? 'open' : 'shut';
    }
  }

  function scan() {
    log.hidden = false;
    log.replaceChildren(el('div', {}, 'knocking on doors at 203.0.113.7 ...'));
    for (const d of DOORS) {
      const isOpen = open.has(d.port);
      log.append(el('div', { class: isOpen ? 'bad' : 'ok' },
        d.port + ' (' + d.name + '): ' + (isOpen ? 'answered. ' + d.risk : 'no answer, good')));
    }
    msg.textContent = open.size === 0
      ? 'Nothing answered. Boring for the scanner, perfect for you.'
      : open.size + ' open door(s). A scan can\'t break in alone, but now everyone knows where to push.';
  }

  row.append(...cards.map((c) => c.card));
  root.append(row, el('button', { onclick: scan }, 'Scan my fake house'), msg, log);
}
