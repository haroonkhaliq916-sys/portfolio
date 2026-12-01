'use strict';

const filters = document.querySelector('[data-filters]');
if (filters) {
  const buttons = Array.from(filters.querySelectorAll('button[data-filter]'));
  const cards = Array.from(document.querySelectorAll('[data-category]'));
  const status = filters.querySelector('[role="status"]');

  filters.hidden = false;
  for (const button of buttons) {
    button.addEventListener('click', () => {
      const selected = button.dataset.filter;
      let shown = 0;

      for (const card of cards) {
        card.hidden = selected !== 'all' && selected !== card.dataset.category;
        if (!card.hidden) shown += 1;
      }

      for (const option of buttons) {
        option.setAttribute('aria-pressed', String(option === button));
      }
      status.textContent = `${shown} ${shown === 1 ? 'project' : 'projects'} shown`;
    });
  }
}

const copy = document.querySelector('[data-copy-email]');
if (copy && navigator.clipboard) {
  const status = document.getElementById('copy-status');

  copy.hidden = false;
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(copy.dataset.copyEmail);
      status.textContent = 'Email address copied.';
    } catch {
      status.textContent = 'Select the email address to copy it.';
    }
  });
}

const films = document.querySelectorAll('video');
for (const film of films) {
  film.addEventListener('play', () => {
    for (const other of films) {
      if (other !== film && !other.paused) other.pause();
    }
  });
}

const print = document.querySelector('[data-print]');
if (print) {
  print.hidden = false;
  print.addEventListener('click', () => window.print());
}
