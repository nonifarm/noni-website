// noni.farm
(() => {
  // Menu: close after choosing, on Escape, or on a click outside.
  const menu = document.querySelector('.menu');
  if (menu) {
    menu.addEventListener('click', e => { if (e.target.closest('a')) menu.open = false; });
    document.addEventListener('click', e => { if (!menu.contains(e.target)) menu.open = false; });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && menu.open) { menu.open = false; menu.querySelector('summary').focus(); }
    });
  }
  // Assistant example: each chip shows its own question and reply.
  const demo = document.querySelector('[data-demo]');
  if (demo) {
    const talk = demo.querySelector('.talk'), q = demo.querySelector('[data-q]'), a = demo.querySelector('[data-a]');
    const chips = [...demo.querySelectorAll('button')];
    chips.forEach(chip => chip.addEventListener('click', () => {
      chips.forEach(c => c.setAttribute('aria-pressed', String(c === chip)));
      q.textContent = chip.textContent;
      a.textContent = chip.dataset.reply;
      talk.classList.remove('new');
      void talk.offsetWidth;
      talk.classList.add('new');
    }));
  }
})();
