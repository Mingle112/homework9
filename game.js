/* The story text is in the HTML pages. This script only stages it. */
(() => {
  const stage = document.querySelector('.vn-stage');
  if (!stage) return;
  const lines = [...stage.querySelectorAll('.line')];
  if (!lines.length) return;
  const controls = stage.querySelector('.dialogue-controls');
  const next = controls.querySelector('.advance');
  const prev = controls.querySelector('.previous');
  const counter = controls.querySelector('.line-counter');
  const plate = stage.querySelector('.nameplate');
  const effect = stage.querySelector('.romance-effect');
  const words = effect.querySelector('.effect-words');
  const decisions = stage.querySelector('.decision');
  const ending = stage.querySelector('.ending-mark');
  const portraits = [...stage.querySelectorAll('.portrait')];
  const names = {matcha:'Matcha Prince Cookie', pistachio:'Pistachio Cream Cookie', mint:'Midnight Mint Cookie', narrator:'Sugar Cookie · You'};
  const effects = {doki:'DOKI DOKI!!', blush:'Kyaa… ♡', hearts:'DOKI ♡', sparkles:'✧ Destiny ✧'};
  let index = 0;
  function show(i) {
    index = Math.max(0, Math.min(lines.length - 1, i));
    const line = lines[index];
    lines.forEach((l,n) => l.hidden = n !== index);
    const speaker = line.dataset.speaker;
    const kind = line.dataset.effect;
    plate.textContent = names[speaker] || speaker;
    stage.dataset.speaker = speaker;
    stage.dataset.effect = kind || '';
    portraits.forEach(p => {
      p.classList.toggle('speaking', p.dataset.character === speaker);
      p.classList.toggle('blushing', kind === 'blush' && p.dataset.character === speaker);
    });
    effect.classList.remove('show');
    words.textContent = effects[kind] || '';
    if (kind) {
      void effect.offsetWidth;
      effect.classList.add('show');
    }
    counter.textContent = (index + 1) + ' / ' + lines.length;
    prev.disabled = index === 0;
    const finished = index === lines.length - 1;
    const focusWasNext = document.activeElement === next;
    next.hidden = finished;
    decisions.hidden = !finished;
    if (ending) ending.hidden = !finished;
    if (finished && focusWasNext) {
      const choice = decisions.querySelector('a');
      if (choice) choice.focus();
    }
  }
  stage.classList.add('interactive');
  controls.hidden = false;
  next.addEventListener('click', () => show(index + 1));
  prev.addEventListener('click', () => show(index - 1));
  document.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.repeat || /^(A|BUTTON|INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName)) return;
    if (event.key === 'ArrowRight' || event.key === ' ') {
      if (index < lines.length - 1) { event.preventDefault(); show(index + 1); }
    } else if (event.key === 'ArrowLeft') { event.preventDefault(); show(index - 1); }
  });
  show(0);
})();
