'use strict';

const entrance = document.querySelector('#portfolio-entrance');
const replay = document.querySelector('[data-replay-entrance]');

if (entrance && replay && typeof entrance.showModal === 'function') {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const skipEntrance = entrance.querySelector('[data-enter-portfolio]');
  const sessionKey = 'haroon-portfolio-entrance-seen';
  let timers = [];
  let returnFocus = null;

  function finishEntrance() {
    for (const timer of timers) window.clearTimeout(timer);
    timers = [];
    if (entrance.open) entrance.close();
    entrance.classList.remove('is-opening', 'is-leaving');
    document.documentElement.classList.remove('entrance-running');
    if (returnFocus?.isConnected) returnFocus.focus({ preventScroll: true });
    returnFocus = null;
  }

  function startEntrance(opener = null) {
    if (reduceMotion.matches || entrance.open) return;

    returnFocus = opener;
    entrance.showModal();
    document.documentElement.classList.add('entrance-running');
    skipEntrance.focus({ preventScroll: true });
    timers = [
      window.setTimeout(() => entrance.classList.add('is-opening'), 240),
      window.setTimeout(() => entrance.classList.add('is-leaving'), 2050),
      window.setTimeout(finishEntrance, 2450),
    ];
  }

  replay.hidden = false;
  replay.addEventListener('click', () => startEntrance(replay));
  skipEntrance.addEventListener('click', finishEntrance);
  entrance.addEventListener('cancel', event => {
    event.preventDefault();
    finishEntrance();
  });
  reduceMotion.addEventListener('change', event => {
    if (event.matches) finishEntrance();
  });
  window.addEventListener('pagehide', finishEntrance);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && entrance.open) finishEntrance();
  });

  if (!location.hash && !reduceMotion.matches && !document.hidden) {
    let alreadySeen = false;
    try {
      alreadySeen = sessionStorage.getItem(sessionKey) === '1';
      if (!alreadySeen) sessionStorage.setItem(sessionKey, '1');
    } catch {
      // The animation still works if session storage is unavailable.
    }
    if (!alreadySeen) startEntrance();
  }
}
