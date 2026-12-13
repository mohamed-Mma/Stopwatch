(() => {
  'use strict';

  const $ = (id) => document.getElementById(id);
  const ui = {
    hours: $('hours'), minutes: $('minutes'), seconds: $('seconds'), centiseconds: $('centiseconds'),
    start: $('start-btn'), startLabel: $('start-label'), lap: $('lap-btn'), reset: $('reset-btn'),
    status: $('status-text'), statusDot: $('status-dot'), face: $('watch-face'),
    laps: $('laps-body'), empty: $('empty-row'), count: $('lap-count')
  };

  let running = false;
  let startedAt = 0;
  let elapsedBeforeStart = 0;
  let animationFrame = 0;
  let laps = [];
  let lastLapAt = 0;

  const pad = (value) => String(value).padStart(2, '0');
  const getElapsed = () => elapsedBeforeStart + (running ? performance.now() - startedAt : 0);

  function formatTime(milliseconds) {
    const totalCentiseconds = Math.floor(Math.max(0, milliseconds) / 10);
    const centiseconds = totalCentiseconds % 100;
    const totalSeconds = Math.floor(totalCentiseconds / 100);
    const seconds = totalSeconds % 60;
    const totalMinutes = Math.floor(totalSeconds / 60);
    const minutes = totalMinutes % 60;
    const hours = Math.floor(totalMinutes / 60);
    return { hours: pad(hours), minutes: pad(minutes), seconds: pad(seconds), centiseconds: pad(centiseconds) };
  }

  function render() {
    const time = formatTime(getElapsed());
    ui.hours.textContent = time.hours;
    ui.minutes.textContent = time.minutes;
    ui.seconds.textContent = time.seconds;
    ui.centiseconds.textContent = time.centiseconds;
    if (running) animationFrame = requestAnimationFrame(render);
  }

  function updateControls() {
    ui.startLabel.textContent = running ? 'PAUSE' : (elapsedBeforeStart > 0 ? 'RESUME' : 'START');
    ui.start.querySelector('.play-icon').classList.toggle('pause-icon', running);
    ui.start.classList.toggle('is-running', running);
    ui.lap.disabled = !running;
    ui.reset.disabled = running || (elapsedBeforeStart === 0 && laps.length === 0);
    ui.status.textContent = running ? 'RUNNING' : (elapsedBeforeStart > 0 ? 'PAUSED' : 'READY');
    ui.statusDot.style.background = running ? 'var(--mint)' : (elapsedBeforeStart > 0 ? '#f3bd69' : 'var(--mint)');
    ui.face.classList.toggle('is-running', running);
  }

  function start() {
    if (running) return;
    running = true;
    startedAt = performance.now();
    cancelAnimationFrame(animationFrame);
    render();
    updateControls();
  }

  function pause() {
    if (!running) return;
    elapsedBeforeStart = getElapsed();
    running = false;
    cancelAnimationFrame(animationFrame);
    render();
    updateControls();
  }

  function toggle() { running ? pause() : start(); }

  function addLap() {
    if (!running) return;
    const total = getElapsed();
    const lapTime = total - lastLapAt;
    lastLapAt = total;
    laps.unshift({ number: laps.length + 1, lapTime, total });
    renderLaps();
    updateControls();
  }

  function renderLaps() {
    ui.laps.replaceChildren();
    ui.count.textContent = `${pad(laps.length)} ${laps.length === 1 ? 'LAP' : 'LAPS'}`;
    if (!laps.length) {
      const row = document.createElement('tr');
      row.className = 'empty-row';
      const cell = document.createElement('td');
      cell.colSpan = 3;
      cell.innerHTML = '<span class="empty-icon">◷</span> Your laps will appear here';
      row.append(cell);
      ui.laps.append(row);
      return;
    }
    laps.forEach((lap, index) => {
      const row = document.createElement('tr');
      if (index === 0) row.className = 'new-lap';
      const number = document.createElement('td');
      const lapTime = document.createElement('td');
      const totalTime = document.createElement('td');
      number.textContent = `#${pad(lap.number)}`;
      lapTime.textContent = formatTime(lap.lapTime).hours + ':' + formatTime(lap.lapTime).minutes + ':' + formatTime(lap.lapTime).seconds + '.' + formatTime(lap.lapTime).centiseconds;
      totalTime.textContent = formatTime(lap.total).hours + ':' + formatTime(lap.total).minutes + ':' + formatTime(lap.total).seconds + '.' + formatTime(lap.total).centiseconds;
      row.append(number, lapTime, totalTime);
      ui.laps.append(row);
    });
  }

  function reset() {
    if (running) return;
    elapsedBeforeStart = 0;
    lastLapAt = 0;
    laps = [];
    cancelAnimationFrame(animationFrame);
    render();
    renderLaps();
    updateControls();
  }

  ui.start.addEventListener('click', toggle);
  ui.lap.addEventListener('click', addLap);
  ui.reset.addEventListener('click', reset);

  document.addEventListener('keydown', (event) => {
    if (event.repeat || event.altKey || event.ctrlKey || event.metaKey) return;
    const target = event.target;
    if (target && (target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT', 'BUTTON'].includes(target.tagName))) return;
    if (event.code === 'Space') { event.preventDefault(); toggle(); }
    else if (event.key.toLowerCase() === 'l') addLap();
    else if (event.key.toLowerCase() === 'r' && !running) reset();
  });

  render();
  renderLaps();
  updateControls();
})();
