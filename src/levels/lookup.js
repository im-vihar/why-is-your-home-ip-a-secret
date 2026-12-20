// Level 1: fake IP lookup. All addresses are from the example range, all results made up.

import { el } from '../lib/dom.js';

const PEOPLE = [
  { ip: '203.0.113.7', who: 'You, at home', city: 'Perth area, probably', isp: 'Some Aussie ISP', note: 'Could be you. Could be someone 20 suburbs away. The lookup doesn\'t know.' },
  { ip: '198.51.100.23', who: 'A random in your lobby', city: 'Sydney area, maybe', isp: 'A big telco', note: 'That pin people screenshot? It\'s just the middle of a big circle. Not a house.' },
  { ip: '192.0.2.99', who: 'Someone on school wifi', city: 'Melbourne area, ish', isp: 'A school network', note: 'Whole schools can share one public IP. Good luck finding one kid from that.' },
];

export function mountLookup(root) {
  const out = el('div', { class: 'lookup-cols', 'aria-live': 'polite' });
  const msg = el('p', { class: 'status' }, 'Pick an address to look up. They\'re all fake, by the way.');

  function show(p) {
    // A dumb little map: a big circle for "somewhere in here" and a tiny dot for a house.
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 300 180');
    svg.setAttribute('class', 'netmap');
    svg.innerHTML =
      '<circle cx="150" cy="90" r="70" fill="var(--tile)" stroke="var(--accent)" stroke-width="2" stroke-dasharray="6 5"/>' +
      '<circle cx="185" cy="115" r="4" fill="var(--accent)"/>' +
      '<text x="150" y="30" text-anchor="middle" class="n-label">lookup says: somewhere in here</text>' +
      '<text x="185" y="140" text-anchor="middle" class="n-sub">actual house (lookup has no idea)</text>';
    out.replaceChildren(
      el('div', { class: 'lookup-facts' },
        el('p', { class: 'lookup-who' }, el('b', {}, p.ip), ' - ' + p.who),
        el('p', { class: 'fact-row' }, el('span', { class: 'fact-label' }, 'Rough area'), el('span', {}, p.city)),
        el('p', { class: 'fact-row' }, el('span', { class: 'fact-label' }, 'Provider'), el('span', {}, p.isp)),
        el('p', { class: 'fact-row' }, el('span', { class: 'fact-label' }, 'Exact address'), el('b', {}, 'not shown, because it doesn\'t know')),
        el('p', { class: 'muted small' }, p.note),
      ),
      el('div', { class: 'lookup-map' }, svg),
    );
    msg.textContent = 'That\'s about as good as it gets. Area and provider, no street.';
  }

  root.append(
    el('div', {}, PEOPLE.map((p) => el('button', { onclick: () => show(p) }, 'Look up ' + p.ip))),
    msg,
    out,
  );
}
