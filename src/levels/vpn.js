// Level 5: VPN toggle. What the game server sees changes, your house stays out of it.

import { el } from '../lib/dom.js';

const HOME = '203.0.113.7';
const VPN = '198.51.100.50';

export function mountVpn(root) {
  const toggle = el('input', { type: 'checkbox', id: 'vpn-on' });
  const chain = el('div', { class: 'chain', 'aria-live': 'polite' });
  const msg = el('p', { class: 'status' });

  function stop(title, sub, cls = '') {
    return el('span', { class: 'chain-stop ' + cls },
      el('b', {}, title), el('span', { class: 'chain-sub' }, ' (' + sub + ')'));
  }

  function draw() {
    const on = toggle.checked;
    chain.replaceChildren(
      stop('You', 'home IP ' + HOME),
      el('span', { class: 'chain-arrow' }, '->'),
      ...(on ? [stop('VPN server', VPN, 'vpn'), el('span', { class: 'chain-arrow' }, '->')] : []),
      stop('Game server', 'sees ' + (on ? VPN : HOME)),
    );
    msg.textContent = on
      ? 'VPN on. The lobby only ever sees ' + VPN + '. Flood that and you just switch servers. Your house never notices.'
      : 'VPN off. The game server sees your actual home IP, ' + HOME + '. So does anyone who can peek at the lobby.';
  }

  toggle.addEventListener('change', draw);
  draw();
  root.append(el('label', {}, toggle, ' Turn the VPN on'), chain, msg);
}
