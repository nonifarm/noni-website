// noni.farm
(() => {
  // Menus are native popovers: opening, Escape and a click outside need no script.
  document.querySelectorAll('.pop').forEach(pop => {
    if (!pop.hidePopover) return;
    pop.addEventListener('click', e => {
      const a = e.target.closest('a');
      if (!a) return;
      if (a.hasAttribute('aria-current')) e.preventDefault();
      pop.hidePopover();
    });
    // Close when the keyboard moves on to the page behind.
    pop.addEventListener('focusout', e => {
      const to = e.relatedTarget;
      if (to && !pop.contains(to) && to.getAttribute('popovertarget') !== pop.id) pop.hidePopover();
    });
    // The two menus belong to different widths.
    matchMedia('(max-width:833px)').addEventListener('change', () => pop.hidePopover());
  });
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
