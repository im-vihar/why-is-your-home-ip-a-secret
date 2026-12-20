// Level 4: myth claims, one at a time. Call each one real or rubbish,
// get the truth, then move on. No cards here on purpose. See the
// guardrail note at the top of style.css.

import { el } from '../lib/dom.js';

const MYTHS = [
  { claim: '"I have your IP, I know your exact house."', real: false, truth: 'Nope. City level at best, and often the wrong city. Only the provider can match it to a customer.' },
  { claim: '"I can hack your PC just from your IP."', real: false, truth: 'Nope. They\'d need an open port with something dodgy behind it. Or you clicking something dumb.' },
  { claim: '"I can see your passwords and files."', real: false, truth: 'Nope. An IP is an address, not a key. It doesn\'t show anything on your devices.' },
  { claim: '"I can kick you offline."', real: true, truth: 'Sadly yes, if they flood your connection hard enough. It\'s temporary though, and nothing gets stolen.' },
  { claim: '"I know your real name now."', real: false, truth: 'Nope. The lookup shows the provider\'s name, not yours. Unless you told them yourself.' },
  { claim: '"I can track you forever."', real: false, truth: 'Nope. Most home IPs change when the router reconnects. Restart it and the old address is useless.' },
];

export function mountMyths(root) {
  let idx = 0;
  let score = 0;

  const progress = el('p', { class: 'muted small' });
  const claimEl = el('p', { class: 'myth-claim' });
  const choicesEl = el('div', { class: 'myth-choices' });
  const feedbackEl = el('div', { 'aria-live': 'polite' });

  function render() {
    const m = MYTHS[idx];
    progress.textContent = 'question ' + (idx + 1) + ' of ' + MYTHS.length;
    claimEl.textContent = m.claim;
    feedbackEl.replaceChildren();
    choicesEl.replaceChildren(
      el('button', { onclick: () => answer(true) }, 'Real'),
      el('button', { onclick: () => answer(false) }, 'Rubbish'),
    );
  }

  function answer(saidReal) {
    const m = MYTHS[idx];
    const right = saidReal === m.real;
    if (right) score++;
    for (const btn of choicesEl.querySelectorAll('button')) btn.disabled = true;

    const last = idx === MYTHS.length - 1;
    feedbackEl.replaceChildren(
      el('p', { class: 'myth-verdict ' + (right ? 'ok' : 'bad') },
        (right ? 'Right. ' : 'Not quite. ') + (m.real ? 'Real, sadly.' : 'Rubbish.')),
      el('p', { class: 'myth-truth' }, m.truth),
      el('button', {
        onclick: () => {
          if (last) finish();
          else { idx++; render(); }
        },
      }, last ? 'So.. how\'d you do' : 'Next'),
    );
  }

  function finish() {
    progress.textContent = '';
    claimEl.textContent = 'You got ' + score + ' of ' + MYTHS.length + '.';
    choicesEl.replaceChildren();
    feedbackEl.replaceChildren(
      el('p', { class: 'myth-truth' },
        'That\'s the lot. One real threat, five bluffs. People love bluffing.'),
      el('button', {
        class: 'btn-secondary',
        onclick: () => { idx = 0; score = 0; render(); },
      }, 'Run it back'),
    );
  }

  root.append(progress, claimEl, choicesEl, feedbackEl);
  render();
}
