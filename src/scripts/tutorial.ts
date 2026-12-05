const lesson = document.querySelector<HTMLElement>('[data-course]');
if (lesson) {
  const steps = [...lesson.querySelectorAll<HTMLElement>('[data-step]')];
  const links = [...lesson.querySelectorAll<HTMLAnchorElement>('[data-step-link]')];
  const completion = lesson.querySelector<HTMLElement>('.completion')!;
  const returnLinks = [...document.querySelectorAll<HTMLAnchorElement>('[data-guide-return]')];
  const extraPractice = lesson.querySelector<HTMLElement>('[data-free-practice]');
  const counter = lesson.querySelector<HTMLElement>('.step-counter')!;
  // Reset saved indices for courses whose step structure has changed.
  const progressVersion = lesson.dataset.course === 'templates' ? 'v5' : ['layout', 'basics', 'speech', 'tags', 'templates'].includes(lesson.dataset.course!) ? 'v4' : 'v3';
  const key = `viwelta-playground-step:${progressVersion}:${lesson.dataset.course}`;
  let index = 0;
  try {
    const saved = Number(localStorage.getItem(key));
    if (Number.isInteger(saved) && saved >= 0 && saved <= steps.length) index = saved;
  } catch {}
  const entryURL = new URL(location.href);
  const freshStart = entryURL.searchParams.get('start') === '1';
  const hashStep = /^#step-([1-9]\d*)$/.exec(location.hash);
  if (freshStart) {
    index = 0;
    entryURL.searchParams.delete('start');
    entryURL.hash = '';
    history.replaceState(null, '', entryURL.pathname + entryURL.search);
    // This entry starts at the page introduction, not at a lesson anchor.
    window.scrollTo(0, 0);
    window.addEventListener('pageshow', () => window.scrollTo(0, 0), {once: true});
  } else if (hashStep && Number(hashStep[1]) <= steps.length) {
    const requested = Number(hashStep[1]) - 1;
    // Favorites retain the course progress independently of a saved reading URL.
    index = lesson.dataset.course === 'favorites' ? Math.max(index, requested) : requested;
    if (index !== requested) {
      entryURL.hash = index < steps.length ? `step-${index+1}` : '';
      history.replaceState(null, '', entryURL.pathname + entryURL.search + entryURL.hash);
    }
  }
  const dock = lesson.querySelector<HTMLElement>('[data-practice-dock]');
  function measureDock() {
    if (dock) lesson!.style.setProperty('--practice-offset', `${dock.getBoundingClientRect().height + 36}px`);
  }
  measureDock();
  if (dock && typeof ResizeObserver !== 'undefined') new ResizeObserver(measureDock).observe(dock);
  window.addEventListener('resize', measureDock);
  function render(focus = false) {
    steps.forEach((step, i) => { step.hidden = i !== index; });
    links.forEach((link,i) => {
      if (i === index) link.setAttribute('aria-current','step');
      else link.removeAttribute('aria-current');
    });
    completion.hidden = index !== steps.length;
    const current = index === steps.length ? completion : steps[index];
    returnLinks.forEach(link => link.setAttribute('href', `#${current.id}`));
    if (extraPractice) extraPractice.hidden = index !== steps.length;
    counter.textContent = index === steps.length ? (lesson!.dataset.lang === 'ja' ? '完了' : 'Complete') : `${index+1} / ${steps.length}`;
    try { localStorage.setItem(key, String(index)); } catch {}
    if (focus) {
      const current = index === steps.length ? completion : steps[index];
      current.focus({preventScroll:true});
      current.scrollIntoView?.({block:'start', behavior:'instant'});
    }
  }
  function change(next: number) {
    index = Math.max(0,Math.min(steps.length,next));
    history.replaceState(null,'',`${location.pathname}${location.search}${index < steps.length ? `#step-${index+1}` : ''}`);
    render(true);
  }
  lesson.querySelectorAll<HTMLElement>('[data-controls]').forEach(el=>el.hidden=false);
  lesson.querySelectorAll('[data-next]').forEach(el=>el.addEventListener('click',()=>change(index+1)));
  lesson.querySelectorAll('[data-back]').forEach(el=>el.addEventListener('click',()=>change(index-1)));
  lesson.querySelector('[data-restart]')?.addEventListener('click',()=>change(0));
  links.forEach((link,i)=>link.addEventListener('click',event=>{event.preventDefault(); change(i);}));
  lesson.querySelectorAll<HTMLAnchorElement>('.practice-target-link, [data-content-return]').forEach(link => {
    link.addEventListener('click', event => {
      const target = document.getElementById(link.hash.slice(1));
      if (!target) return;
      event.preventDefault();
      // Content links always align their target at the top, even on repeated taps.
      if (link.hasAttribute('data-content-return')) target.focus({preventScroll: true});
      target.scrollIntoView({block: 'start', behavior: 'instant'});
    });
  });
  returnLinks.forEach(link => link.addEventListener('click', event => {
    event.preventDefault();
    // Scroll explicitly even when the URL already points to this step.
    render(true);
  }));
  window.addEventListener('hashchange', () => {
    const target = /^#step-([1-9]\d*)$/.exec(location.hash);
    if (target && Number(target[1]) <= steps.length) {
      const requested = Number(target[1]) - 1;
      change(lesson!.dataset.course === 'favorites' ? Math.max(index, requested) : requested);
    }
  });
  render();
  if (dock && hashStep && !freshStart && typeof requestAnimationFrame === 'function') {
    requestAnimationFrame(() => { measureDock(); render(true); });
  }
}
for (const [buttonId,noteId] of [['practice-toggle','practice-note'],['practice-create-toggle','practice-create-note']]) {
  const toggle = document.getElementById(buttonId) as HTMLButtonElement | null;
  const note = document.getElementById(noteId);
  toggle?.addEventListener('click',()=>{
    if (!note) return;
    note.hidden = !note.hidden;
    toggle.setAttribute('aria-expanded',String(!note.hidden));
  });
}
