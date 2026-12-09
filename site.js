const film = document.getElementById('project-film');
const summary = document.getElementById('film-summary');
let active = 'short';
function chooseFilm(kind, seek) {
  if (!['short', 'full'].includes(kind)) return;
  const changed = active !== kind;
  active = kind;
  document.querySelectorAll('[data-film]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.film === kind)));
  summary.textContent = kind === 'short' ? '精简版：快速了解方案编排、八点巡检、跨楼层通行、联网门控与成果记录。' : '完整版：保留更完整的任务推进与中文叙述，可使用下方章节定位重点。';
  if (changed) { film.pause(); film.src = `assets/ffguardian-${kind}.mp4`; film.load(); }
  if (Number.isFinite(seek)) {
    const apply = () => { film.currentTime = seek; film.play().catch(() => {}); };
    if (film.readyState >= 1) apply(); else film.addEventListener('loadedmetadata', apply, {once: true});
  }
}
document.querySelectorAll('[data-film]').forEach(b => b.addEventListener('click', () => chooseFilm(b.dataset.film)));
document.querySelectorAll('[data-time]').forEach(b => b.addEventListener('click', () => chooseFilm('full', Number(b.dataset.time))));
