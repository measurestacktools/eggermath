/**
 * Sudoku page controller.
 * All state is local to this browser (localStorage) — no account, no server.
 */
import {
  DIFFICULTIES,
  generatePuzzle,
  formatTime,
  isSolved,
  explainCell,
} from '../lib/sudoku.js';

const STORAGE_KEY = 'eggermath.sudoku.v2';
const MAX_MISTAKES = 3;

const els = {
  board: document.getElementById('sk-board'),
  pad: document.getElementById('sk-pad'),
  time: document.getElementById('sk-time'),
  mistakes: document.getElementById('sk-mistakes'),
  hints: document.getElementById('sk-hints'),
  notes: document.getElementById('sk-notes'),
  erase: document.getElementById('sk-erase'),
  undo: document.getElementById('sk-undo'),
  restart: document.getElementById('sk-restart'),
  pause: document.getElementById('sk-pause'),
  hint: document.getElementById('sk-hint'),
  newGame: document.getElementById('sk-new'),
  gameOver: document.getElementById('sk-game-over'),
  gameOverAgain: document.getElementById('sk-gameover-again'),
  pauseOverlay: document.getElementById('sk-paused'),
  resume: document.getElementById('sk-resume'),
  hintPanel: document.getElementById('sk-hint-panel'),
  hintTitle: document.getElementById('sk-hint-title'),
  hintBody: document.getElementById('sk-hint-body'),
  hintDetail: document.getElementById('sk-hint-detail'),
  hintClose: document.getElementById('sk-hint-close'),
  hintFill: document.getElementById('sk-hint-fill'),
  difficulty: document.getElementById('sk-difficulty'),
  status: document.getElementById('sk-status'),
  win: document.getElementById('sk-win'),
  winTime: document.getElementById('sk-win-time'),
  winMistakes: document.getElementById('sk-win-mistakes'),
  winAgain: document.getElementById('sk-win-again'),
};

const state = {
  difficulty: 'easy',
  puzzle: new Array(81).fill(0),
  solution: new Array(81).fill(0),
  values: new Array(81).fill(0),
  notes: new Array(81).fill(0),
  selected: null,
  notesMode: false,
  mistakes: 0,
  hints: 3,
  elapsed: 0,
  solved: false,
  paused: false,
  gameOver: false,
  history: [],
};

let cells = [];
let timerId = null;

/* ------------------------------------------------------------------ */
/* Rendering                                                           */
/* ------------------------------------------------------------------ */

function buildBoard() {
  const frag = document.createDocumentFragment();
  for (let pos = 0; pos < 81; pos++) {
    const cell = document.createElement('button');
    cell.type = 'button';
    cell.className = 'sk-cell';
    if (pos % 3 === 2 && pos % 9 !== 8) cell.classList.add('br');
    if (((pos / 9) | 0) % 3 === 2 && pos < 72) cell.classList.add('bb');
    cell.setAttribute('role', 'gridcell');
    cell.dataset.pos = String(pos);
    cell.tabIndex = -1;

    const value = document.createElement('span');
    value.className = 'sk-value';
    cell.appendChild(value);

    const notes = document.createElement('span');
    notes.className = 'sk-notes';
    notes.setAttribute('aria-hidden', 'true');
    for (let n = 1; n <= 9; n++) {
      const note = document.createElement('span');
      note.className = 'sk-note';
      note.dataset.n = String(n);
      note.textContent = String(n);
      notes.appendChild(note);
    }
    cell.appendChild(notes);

    frag.appendChild(cell);
    cells.push(cell);
  }
  els.board.appendChild(frag);
}

let hintTimer = null;
let hintHighlights = [];

function clearHintPanel() {
  if (hintTimer) { clearTimeout(hintTimer); hintTimer = null; }
  if (els.hintPanel) els.hintPanel.hidden = true;
  for (const p of hintHighlights) cells[p]?.classList.remove('is-hint-focus');
  hintHighlights = [];
}

function showHintPanel(ex) {
  if (!els.hintPanel || !els.hintTitle || !els.hintBody) return;
  els.hintTitle.textContent = ex.title;
  els.hintBody.textContent = ex.explanation;
  if (els.hintDetail) {
    els.hintDetail.textContent = ex.detail || '';
    els.hintDetail.hidden = !ex.detail;
  }
  els.hintPanel.hidden = false;
  cells[ex.pos]?.classList.add('is-hint-focus');
  hintHighlights = ex.highlights || [];
  for (const p of hintHighlights) cells[p]?.classList.add('is-hint-focus');
  if (hintTimer) clearTimeout(hintTimer);
  hintTimer = setTimeout(clearHintPanel, 9000);
}

function snapshot(pos) {
  state.history.push({
    pos,
    value: state.values[pos],
    notes: state.notes[pos],
    mistakes: state.mistakes,
    hints: state.hints,
    hinted: cells[pos]?.dataset.hinted || '0',
  });
  if (state.history.length > 80) state.history.shift();
}

function render() {
  const selected = state.selected;
  const selRow = selected === null ? -1 : (selected / 9) | 0;
  const selCol = selected === null ? -1 : selected % 9;
  const selBox =
    selected === null
      ? -1
      : ((selRow / 3) | 0) * 3 + ((selCol / 3) | 0);
  const selValue = selected === null ? 0 : state.values[selected];

  for (let pos = 0; pos < 81; pos++) {
    const cell = cells[pos];
    const value = state.values[pos];
    const given = state.puzzle[pos] !== 0;
    const row = (pos / 9) | 0;
    const col = pos % 9;
    const box = ((row / 3) | 0) * 3 + ((col / 3) | 0);

    cell.classList.toggle('is-given', given);
    cell.classList.toggle('is-selected', pos === selected);
    cell.classList.toggle(
      'is-peer',
      selected !== null && pos !== selected && (row === selRow || col === selCol || box === selBox)
    );
    cell.classList.toggle('is-same', !!selValue && value === selValue && pos !== selected);
    cell.classList.toggle('is-wrong', value !== 0 && value !== state.solution[pos]);
    cell.classList.toggle('is-hinted', !given && value !== 0 && value === state.solution[pos] && state.notes[pos] === 0 && cell.dataset.hinted === '1');
    cell.classList.toggle('is-empty', value === 0);

    const valueEl = cell.querySelector('.sk-value');
    valueEl.textContent = value ? String(value) : '';

    const notesEl = cell.querySelector('.sk-notes');
    const showNotes = value === 0 && state.notes[pos] !== 0;
    notesEl.style.visibility = showNotes ? 'visible' : 'hidden';
    if (showNotes) {
      for (const note of notesEl.children) {
        const n = Number(note.dataset.n);
        note.classList.toggle('on', (state.notes[pos] & (1 << n)) !== 0);
      }
    }

    cell.tabIndex = pos === selected ? 0 : -1;
    cell.setAttribute(
      'aria-label',
      describeCell(row, col, value, given)
    );
    cell.setAttribute('aria-readonly', given ? 'true' : 'false');
  }

  els.mistakes.textContent = `${state.mistakes}/${MAX_MISTAKES}`;
  els.hints.textContent = String(state.hints);
  const hintsBadge = document.getElementById('sk-hints-badge');
  if (hintsBadge) hintsBadge.textContent = String(state.hints);
  els.time.textContent = formatTime(state.elapsed);
  if (els.pause) {
    els.pause.textContent = state.paused ? '▶' : '⏸';
    els.pause.setAttribute('aria-label', state.paused ? 'Resume timer' : 'Pause timer');
  }
  if (els.notes) {
    els.notes.classList.toggle('is-active', state.notesMode);
    els.notes.setAttribute('aria-pressed', state.notesMode ? 'true' : 'false');
    const badge = els.notes.querySelector('.sk-notes-state');
    if (badge) badge.textContent = state.notesMode ? 'ON' : 'OFF';
  }
  els.hint.disabled = state.hints <= 0 || state.solved || state.paused || state.gameOver;

  for (const btn of els.pad.querySelectorAll('button[data-digit]')) {
    const digit = Number(btn.dataset.digit);
    btn.classList.toggle('is-done', countDigit(digit) >= 9);
    btn.disabled = state.solved || state.paused || state.gameOver;
  }

  els.erase.disabled = state.solved || state.paused || state.gameOver;
  if (els.notes) els.notes.disabled = state.solved || state.paused || state.gameOver;
  if (els.undo) els.undo.disabled = state.solved || state.paused || state.gameOver || state.history.length === 0;
  if (els.restart) els.restart.disabled = state.solved || state.paused || state.gameOver;
}

function describeCell(row, col, value, given) {
  const where = `Row ${row + 1}, column ${col + 1}`;
  if (!value) return `${where}, empty`;
  return `${where}, ${value}${given ? ', given' : ''}`;
}

function countDigit(digit) {
  let n = 0;
  for (const v of state.values) if (v === digit) n++;
  return n;
}

/* ------------------------------------------------------------------ */
/* Game flow                                                           */
/* ------------------------------------------------------------------ */

function newGame(difficulty = state.difficulty) {
  clearHintPanel();
  state.difficulty = difficulty;
  els.status.textContent = 'Building a puzzle…';

  // Let the browser paint the status before the (brief) synchronous generation.
  requestAnimationFrame(() => {
    const { puzzle, solution } = generatePuzzle(difficulty);
    state.puzzle = puzzle;
    state.solution = solution;
    state.values = puzzle.slice();
    state.notes = new Array(81).fill(0);
    state.selected = null;
    state.notesMode = false;
    state.mistakes = 0;
    state.hints = 3;
    state.elapsed = 0;
    state.solved = false;
    state.paused = false;
    state.gameOver = false;
    state.history = [];

    for (const cell of cells) cell.dataset.hinted = '0';
    els.win.hidden = true;
    if (els.gameOver) els.gameOver.hidden = true;
    if (els.pauseOverlay) els.pauseOverlay.hidden = true;
    els.difficulty.value = difficulty;
    els.status.textContent = `${DIFFICULTIES[difficulty].label} puzzle ready. Select a cell, then tap a number.`;
    render();
    save();
    if (cells[0]) {
      state.selected = firstEditable();
      render();
      if (state.selected !== null) cells[state.selected].focus({ preventScroll: true });
    }
  });
}

function firstEditable() {
  for (let i = 0; i < 81; i++) if (!state.puzzle[i]) return i;
  return null;
}

function select(pos, { focus = false } = {}) {
  state.selected = pos;
  render();
  if (focus && cells[pos]) cells[pos].focus({ preventScroll: true });
}

function place(digit) {
  const pos = state.selected;
  if (pos === null || state.solved || state.paused || state.gameOver) return;
  if (state.puzzle[pos] !== 0) return;

  if (state.notesMode) {
    if (state.values[pos] !== 0) return;
    snapshot(pos);
    state.notes[pos] ^= 1 << digit;
    render();
    save();
    return;
  }

  if (state.values[pos] === digit) {
    // Tapping the same number clears it, like most mobile sudoku apps.
    snapshot(pos);
    state.values[pos] = 0;
    state.notes[pos] = 0;
    render();
    save();
    return;
  }

  snapshot(pos);
  state.values[pos] = digit;
  state.notes[pos] = 0;
  cells[pos].dataset.hinted = '0';

  if (digit !== state.solution[pos]) {
    state.mistakes++;
    if (state.mistakes >= MAX_MISTAKES) {
      render();
      save();
      endGame();
      return;
    }
    els.status.textContent = `That number conflicts with the puzzle. ${MAX_MISTAKES - state.mistakes} mistake${MAX_MISTAKES - state.mistakes === 1 ? '' : 's'} left before game over.`;
  } else {
    els.status.textContent = 'Nice. Keep going.';
  }

  render();
  save();
  checkSolved();
}

function endGame() {
  state.gameOver = true;
  stopTimer();
  if (els.gameOver) els.gameOver.hidden = false;
  els.status.textContent = `Game over — ${MAX_MISTAKES} mistakes. Start a new puzzle to try again.`;
  render();
  save();
  els.gameOver?.focus?.();
}

function undo() {
  if (state.solved || state.paused || state.gameOver || !state.history.length) return;
  const last = state.history.pop();
  state.values[last.pos] = last.value;
  state.notes[last.pos] = last.notes;
  state.mistakes = last.mistakes;
  state.hints = last.hints;
  cells[last.pos].dataset.hinted = last.hinted;
  state.selected = last.pos;
  els.status.textContent = 'Move undone.';
  render();
  save();
}

function restart() {
  if (state.solved || state.paused || state.gameOver) return;
  clearHintPanel();
  snapshot(0);
  state.values = state.puzzle.slice();
  state.notes = new Array(81).fill(0);
  state.mistakes = 0;
  state.hints = 3;
  state.elapsed = 0;
  state.history = [];
  for (const cell of cells) cell.dataset.hinted = '0';
  els.status.textContent = 'Puzzle restarted. Same puzzle, fresh start.';
  render();
  save();
}

function setPaused(paused) {
  if (state.solved || state.gameOver) return;
  state.paused = paused;
  if (els.pauseOverlay) els.pauseOverlay.hidden = !paused;
  els.status.textContent = paused ? 'Paused. Your timer and board are hidden.' : 'Resumed. Select a cell, then tap a number.';
  render();
  save();
}

function erase() {
  const pos = state.selected;
  if (pos === null || state.solved || state.paused || state.gameOver || state.puzzle[pos] !== 0) return;
  snapshot(pos);
  state.values[pos] = 0;
  state.notes[pos] = 0;
  cells[pos].dataset.hinted = '0';
  render();
  save();
}

function hint() {
  if (state.solved || state.paused || state.gameOver || state.hints <= 0) return;
  clearHintPanel();

  // Prefer the selected cell; otherwise scan for the easiest teachable cell
  // (naked single first, then hidden single, then any empty cell).
  const wrongOrEmpty = (p) => !state.puzzle[p] && state.values[p] !== state.solution[p];
  let chosen = null;
  const selected = state.selected;
  if (selected !== null && wrongOrEmpty(selected)) {
    chosen = explainCell(state.values, selected);
  }
  if (!chosen) {
    let hiddenSingle = null;
    for (let p = 0; p < 81 && !chosen; p++) {
      if (!wrongOrEmpty(p)) continue;
      const ex = explainCell(state.values, p);
      if (!ex) continue;
      if (ex.technique === 'naked-single') chosen = ex;
      else if (ex.technique === 'hidden-single' && !hiddenSingle) hiddenSingle = ex;
    }
    if (!chosen) chosen = hiddenSingle;
  }
  if (!chosen) {
    for (let p = 0; p < 81 && !chosen; p++) {
      if (wrongOrEmpty(p)) chosen = explainCell(state.values, p);
    }
  }
  if (!chosen) return;

  const pos = chosen.pos;
  snapshot(pos);
  state.values[pos] = chosen.value;
  state.notes[pos] = 0;
  state.hints--;
  cells[pos].dataset.hinted = '1';
  state.selected = pos;
  render();
  save();
  showHintPanel(chosen);
  els.status.textContent = `Hint used: ${chosen.title}. ${state.hints} hint${state.hints === 1 ? '' : 's'} left.`;
  checkSolved();
}

function checkSolved() {
  if (!isSolved(state.values)) return;
  state.solved = true;
  stopTimer();
  els.winTime.textContent = formatTime(state.elapsed);
  els.winMistakes.textContent = String(state.mistakes);
  els.win.hidden = false;
  els.status.textContent = 'Puzzle solved.';
  render();
  save();
  els.win.focus?.();
}

/* ------------------------------------------------------------------ */
/* Timer + storage                                                     */
/* ------------------------------------------------------------------ */

function startTimer() {
  if (timerId) return;
  timerId = setInterval(() => {
    if (document.hidden || state.solved || state.paused || state.gameOver) return;
    state.elapsed++;
    els.time.textContent = formatTime(state.elapsed);
    if (state.elapsed % 5 === 0) save();
  }, 1000);
}

function stopTimer() {
  if (timerId) clearInterval(timerId);
  timerId = null;
}

function save() {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        version: 2,
        difficulty: state.difficulty,
        puzzle: state.puzzle,
        solution: state.solution,
        values: state.values,
        notes: state.notes,
        mistakes: state.mistakes,
        hints: state.hints,
        elapsed: state.elapsed,
        solved: state.solved,
        paused: state.paused,
        gameOver: state.gameOver,
        hinted: cells.map((c) => c.dataset.hinted === '1'),
        history: state.history,
      })
    );
  } catch {
    /* storage can be unavailable (private mode) — the game still works */
  }
}

function restore() {
  let saved = null;
  try {
    saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
  } catch {
    saved = null;
  }
  if (
    !saved ||
    !Array.isArray(saved.values) ||
    saved.values.length !== 81 ||
    !Array.isArray(saved.puzzle) ||
    saved.puzzle.length !== 81 ||
    !Array.isArray(saved.solution) ||
    saved.solution.length !== 81
  ) {
    return false;
  }

  state.difficulty = DIFFICULTIES[saved.difficulty] ? saved.difficulty : 'easy';
  state.puzzle = saved.puzzle;
  state.solution = saved.solution;
  state.values = saved.values;
  state.notes = Array.isArray(saved.notes) && saved.notes.length === 81 ? saved.notes : new Array(81).fill(0);
  state.mistakes = saved.mistakes || 0;
  state.hints = typeof saved.hints === 'number' ? saved.hints : 3;
  state.elapsed = saved.elapsed || 0;
  state.solved = !!saved.solved;
  state.paused = !!saved.paused && !state.solved;
  state.gameOver = !!saved.gameOver || state.mistakes >= MAX_MISTAKES;
  state.history = Array.isArray(saved.history) ? saved.history : [];
  cells.forEach((cell, i) => { cell.dataset.hinted = saved.hinted?.[i] ? '1' : '0'; });

  els.difficulty.value = state.difficulty;
  els.win.hidden = !state.solved;
  if (els.gameOver) els.gameOver.hidden = !state.gameOver;
  if (els.pauseOverlay) els.pauseOverlay.hidden = !state.paused;
  if (state.gameOver) {
    els.status.textContent = `Game over — ${MAX_MISTAKES} mistakes. Start a new puzzle to try again.`;
  } else if (state.solved) {
    els.winTime.textContent = formatTime(state.elapsed);
    els.winMistakes.textContent = String(state.mistakes);
    els.status.textContent = 'Puzzle solved.';
  } else {
    els.status.textContent = 'Puzzle restored. Select a cell, then tap a number.';
  }
  state.selected = firstEditable();
  render();
  return true;
}

/* ------------------------------------------------------------------ */
/* Events                                                              */
/* ------------------------------------------------------------------ */

function bind() {
  els.board.addEventListener('click', (event) => {
    const cell = event.target.closest('.sk-cell');
    if (!cell) return;
    select(Number(cell.dataset.pos), { focus: true });
  });

  els.board.addEventListener('keydown', (event) => {
    if (state.selected === null) return;
    const pos = state.selected;
    const row = (pos / 9) | 0;
    const col = pos % 9;
    let next = null;

    if (event.key === 'ArrowUp') next = row > 0 ? pos - 9 : pos;
    else if (event.key === 'ArrowDown') next = row < 8 ? pos + 9 : pos;
    else if (event.key === 'ArrowLeft') next = col > 0 ? pos - 1 : pos;
    else if (event.key === 'ArrowRight') next = col < 8 ? pos + 1 : pos;
    else if (/^[1-9]$/.test(event.key)) {
      event.preventDefault();
      place(Number(event.key));
      return;
    } else if (event.key === 'Backspace' || event.key === 'Delete' || event.key === '0') {
      event.preventDefault();
      erase();
      return;
    } else if (event.key.toLowerCase() === 'n') {
      event.preventDefault();
      if (!state.solved && !state.paused && !state.gameOver) state.notesMode = !state.notesMode;
      render();
      return;
    } else if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'z') {
      event.preventDefault();
      undo();
      return;
    } else if (event.key === ' ' || event.key.toLowerCase() === 'p') {
      event.preventDefault();
      setPaused(!state.paused);
      return;
    } else {
      return;
    }

    event.preventDefault();
    select(next, { focus: true });
  });

  for (const btn of els.pad.querySelectorAll('button[data-digit]')) {
    btn.addEventListener('click', () => place(Number(btn.dataset.digit)));
  }

  els.erase.addEventListener('click', erase);
  els.hint.addEventListener('click', hint);
  els.newGame.addEventListener('click', () => newGame(state.difficulty));
  els.winAgain.addEventListener('click', () => newGame(state.difficulty));
  els.undo?.addEventListener('click', undo);
  els.restart?.addEventListener('click', restart);
  els.pause?.addEventListener('click', () => setPaused(!state.paused));
  els.resume?.addEventListener('click', () => setPaused(false));
  els.gameOverAgain?.addEventListener('click', () => newGame(state.difficulty));
  els.hintClose?.addEventListener('click', clearHintPanel);
  els.hintFill?.addEventListener('click', hint);

  els.notes?.addEventListener('click', () => {
    if (state.solved || state.paused || state.gameOver) return;
    state.notesMode = !state.notesMode;
    render();
  });

  els.difficulty.addEventListener('change', (event) => {
    newGame(event.target.value);
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) save();
  });

  window.addEventListener('beforeunload', save);
}

/* ------------------------------------------------------------------ */
/* Boot                                                                */
/* ------------------------------------------------------------------ */

if (els.board && els.pad) {
  buildBoard();
  bind();
  const restored = restore();
  if (!restored) {
    newGame('easy');
  }
  if (!state.solved && !state.gameOver) startTimer();
}
