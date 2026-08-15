/*
  Plus 2 Business Studies - Onam Exam Prep
  Shared UI, quiz engine and leaderboard (localStorage)
*/
(function () {
  'use strict';

  const STORAGE_KEY = (typeof BSData !== 'undefined' && BSData.meta && BSData.meta.storageKey) || 'bsOnamRanking';

  // Utility: relative path prefix from page depth
  function getPrefix() {
    const depth = parseInt(document.body.dataset.rootDepth || '0', 10);
    return depth > 0 ? '../'.repeat(depth) : './';
  }

  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return Array.from((ctx || document).querySelectorAll(sel)); }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function normalize(s) {
    return String(s).toLowerCase().replace(/[^a-z0-9]/g, ' ').trim().replace(/\s+/g, ' ');
  }

  function checkFillBlank(user, answer) {
    const u = normalize(user);
    const a = normalize(answer);
    if (!u) return false;
    if (u === a) return true;
    if (a.includes(u) && u.length > 2) return true;
    if (u.includes(a) && a.length > 2) return true;
    // Accept if user typed the key term when answer is a phrase
    return false;
  }

  // ---------- Header / Footer ----------
  function initLayout() {
    const prefix = getPrefix();
    const header = $('#site-header');
    if (header) {
      header.innerHTML = `
        <header class="bg-gradient-to-r from-emerald-700 to-teal-600 text-white shadow-lg sticky top-0 z-50">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex items-center justify-between h-16">
              <a href="${prefix}index.html" class="flex items-center gap-2 font-bold text-xl tracking-tight">
                <span class="bg-white text-emerald-700 rounded-full w-9 h-9 flex items-center justify-center text-sm font-extrabold">BS</span>
                <span>Onam Prep</span>
              </a>
              <nav class="hidden md:flex items-center gap-6 text-sm font-medium" id="desktop-nav">
                <a href="${prefix}index.html" data-nav="index">Home</a>
                <div class="relative group">
                  <button class="flex items-center gap-1 outline-none" aria-haspopup="true" aria-expanded="false">
                    Chapters
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                  </button>
                  <div class="absolute left-0 mt-2 w-64 bg-white text-slate-800 rounded-lg shadow-xl ring-1 ring-black/5 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                    ${[1,2,3,4,5].map(i => `<a href="${prefix}chapters/chapter${i}.html" class="block px-4 py-2 hover:bg-emerald-50 first:rounded-t-lg last:rounded-b-lg" data-nav="chapter${i}">${i}. ${chapterTitle(i)}</a>`).join('')}
                  </div>
                </div>
                <a href="${prefix}practice.html" data-nav="practice">Practice</a>
                <a href="${prefix}leaderboard.html" data-nav="leaderboard">Leaderboard</a>
                <a href="${prefix}resources.html" data-nav="resources">Resources</a>
                <a href="${prefix}contact.html" data-nav="contact">Contact</a>
              </nav>
              <button id="mobile-menu-btn" class="md:hidden p-2 rounded-lg hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white/50" aria-label="Toggle menu">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
              </button>
            </div>
          </div>
          <div id="mobile-menu" class="hidden md:hidden bg-emerald-800 border-t border-white/10 px-4 py-3 space-y-2">
            <a href="${prefix}index.html" class="block px-3 py-2 rounded hover:bg-white/10" data-nav="index">Home</a>
            <p class="px-3 text-xs uppercase tracking-wider text-emerald-200 mt-2">Chapters</p>
            ${[1,2,3,4,5].map(i => `<a href="${prefix}chapters/chapter${i}.html" class="block px-3 py-2 rounded hover:bg-white/10" data-nav="chapter${i}">${i}. ${chapterTitle(i)}</a>`).join('')}
            <a href="${prefix}practice.html" class="block px-3 py-2 rounded hover:bg-white/10" data-nav="practice">Practice</a>
            <a href="${prefix}leaderboard.html" class="block px-3 py-2 rounded hover:bg-white/10" data-nav="leaderboard">Leaderboard</a>
            <a href="${prefix}resources.html" class="block px-3 py-2 rounded hover:bg-white/10" data-nav="resources">Resources</a>
            <a href="${prefix}contact.html" class="block px-3 py-2 rounded hover:bg-white/10" data-nav="contact">Contact</a>
          </div>
        </header>
      `;
      const btn = $('#mobile-menu-btn');
      const menu = $('#mobile-menu');
      if (btn && menu) {
        btn.addEventListener('click', () => {
          menu.classList.toggle('hidden');
          const expanded = !menu.classList.contains('hidden');
          btn.setAttribute('aria-expanded', String(expanded));
        });
      }
    }

    const footer = $('#site-footer');
    if (footer) {
      footer.innerHTML = `
        <footer class="bg-slate-900 text-slate-300 py-10 mt-16">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-8 md:grid-cols-3">
            <div>
              <h3 class="text-white font-bold text-lg mb-3">Plus 2 Business Studies</h3>
              <p class="text-sm">Comprehensive Onam exam preparation with 1,000+ practice questions, chapter notes and a local leaderboard.</p>
            </div>
            <div>
              <h4 class="text-white font-semibold mb-3">Quick Links</h4>
              <ul class="text-sm space-y-1">
                <li><a href="${prefix}index.html" class="hover:text-white">Home</a></li>
                <li><a href="${prefix}practice.html" class="hover:text-white">Practice Questions</a></li>
                <li><a href="${prefix}leaderboard.html" class="hover:text-white">Leaderboard</a></li>
                <li><a href="${prefix}resources.html" class="hover:text-white">Resources</a></li>
              </ul>
            </div>
            <div>
              <h4 class="text-white font-semibold mb-3">Chapters</h4>
              <ul class="text-sm space-y-1">
                ${[1,2,3,4,5].map(i => `<li><a href="${prefix}chapters/chapter${i}.html" class="hover:text-white">${i}. ${chapterTitle(i)}</a></li>`).join('')}
              </ul>
            </div>
          </div>
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 pt-6 border-t border-slate-800 text-xs text-center">
            Built for Plus 2 Business Studies Onam exam preparation. Data is stored locally in your browser.
          </div>
        </footer>
      `;
    }

    // Highlight active nav
    const path = window.location.pathname.split('/').pop().replace(/\.html$/, '') || 'index';
    $$(`[data-nav]`).forEach(a => {
      if (a.dataset.nav === path) a.classList.add('text-emerald-200', 'underline', 'decoration-2', 'underline-offset-4');
    });
  }

  function chapterTitle(n) {
    if (typeof BSData !== 'undefined' && BSData.chapters && BSData.chapters[n - 1]) {
      return BSData.chapters[n - 1].title;
    }
    return 'Chapter ' + n;
  }

  // ---------- Home stats ----------
  function initHome() {
    const el = $('#total-questions');
    if (el && typeof BSData !== 'undefined') {
      el.textContent = BSData.meta.totalQuestions.toLocaleString();
    }
    const chapterGrid = $('#chapter-grid');
    if (chapterGrid && typeof BSData !== 'undefined') {
      chapterGrid.innerHTML = BSData.chapters.map(ch => {
        const count = BSData.questions[ch.id].length;
        return `
          <a href="${getPrefix()}chapters/chapter${ch.id}.html" class="group block bg-white rounded-2xl shadow-sm hover:shadow-xl transition border border-slate-100 overflow-hidden">
            <div class="h-2 bg-gradient-to-r from-emerald-500 to-teal-400"></div>
            <div class="p-6">
              <div class="flex items-start justify-between">
                <span class="inline-flex items-center justify-center w-10 h-10 rounded-full bg-emerald-50 text-emerald-700 font-bold">${ch.id}</span>
                <span class="text-xs font-medium text-slate-500 bg-slate-100 px-2 py-1 rounded-full">${ch.weight} marks</span>
              </div>
              <h3 class="mt-4 text-lg font-bold text-slate-900 group-hover:text-emerald-700 transition">${ch.title}</h3>
              <p class="mt-2 text-sm text-slate-600 line-clamp-2">${ch.description}</p>
              <div class="mt-4 text-sm font-medium text-emerald-700">${count} questions &rarr;</div>
            </div>
          </a>
        `;
      }).join('');
    }
  }

  // ---------- Practice engine ----------
  function initPractice() {
    const filterForm = $('#practice-filters');
    const quizArea = $('#quiz-area');
    if (!filterForm || !quizArea) return;

    // Populate chapter select if empty
    const chapterSelect = $('#chapter-select');
    if (chapterSelect && typeof BSData !== 'undefined') {
      chapterSelect.innerHTML = `<option value="all">All chapters</option>` +
        BSData.chapters.map(ch => `<option value="${ch.id}">Ch ${ch.id}: ${ch.title}</option>`).join('');
    }

    filterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const chapter = $('#chapter-select').value;
      const type = $('#type-select').value;
      const difficulty = $('#difficulty-select').value;
      const count = parseInt($('#count-select').value, 10);
      const quiz = buildQuiz({ chapter, type, difficulty, count });
      startQuizUI(quiz);
    });
  }

  function buildQuiz({ chapter, type, difficulty, count }) {
    let pool = [];
    const chapters = chapter === 'all' ? BSData.chapters.map(c => c.id) : [parseInt(chapter, 10)];
    chapters.forEach(cid => {
      BSData.questions[cid].forEach(q => {
        if (type !== 'all' && type !== 'objective' && q.type !== type) return;
        if (type === 'objective' && !['mcq','truefalse','fillblank'].includes(q.type)) return;
        if (difficulty !== 'all' && q.difficulty !== difficulty) return;
        pool.push(q);
      });
    });
    pool = shuffle(pool);
    if (count > 0 && pool.length > count) pool = pool.slice(0, count);
    return pool;
  }

  function startQuizUI(quiz) {
    const area = $('#quiz-area');
    area.classList.remove('hidden');
    area.scrollIntoView({ behavior: 'smooth' });

    let index = 0;
    let score = 0;
    let total = 0;
    const history = [];

    function renderProgress() {
      $('#quiz-progress').textContent = `Question ${index + 1} of ${quiz.length}`;
      $('#progress-bar').style.width = `${((index + 1) / quiz.length) * 100}%`;
    }

    function showQuestion() {
      const q = quiz[index];
      total += q.marks;
      renderProgress();
      const card = $('#question-card');
      card.innerHTML = questionHTML(q);
      bindQuestionHandlers(q, (awarded) => {
        score += awarded;
        history.push({ id: q.id, awarded, marks: q.marks });
        $('#next-btn').classList.remove('hidden');
        $('#check-btn') && $('#check-btn').classList.add('hidden');
      });
    }

    function next() {
      index++;
      if (index < quiz.length) {
        showQuestion();
      } else {
        showResults();
      }
    }

    function showResults() {
      const percent = total ? Math.round((score / total) * 100) : 0;
      let message = 'Keep practicing!';
      if (percent >= 90) message = 'Outstanding!';
      else if (percent >= 75) message = 'Great job!';
      else if (percent >= 50) message = 'Good effort!';
      const chapterLabel = $('#chapter-select').value === 'all' ? 'All chapters' : 'Chapter ' + $('#chapter-select').value;
      area.innerHTML = `
        <div class="bg-white rounded-2xl shadow-lg border border-slate-100 p-6 md:p-10 text-center">
          <div class="text-6xl mb-4">🏆</div>
          <h2 class="text-2xl font-bold text-slate-900">Test Complete</h2>
          <p class="text-slate-600 mt-2">${message}</p>
          <div class="my-8">
            <div class="text-5xl font-extrabold text-emerald-700">${score}<span class="text-2xl text-slate-500">/${total}</span></div>
            <div class="text-lg text-slate-600 mt-1">${percent}% correct</div>
          </div>
          <div class="max-w-md mx-auto">
            <label class="block text-left text-sm font-medium text-slate-700 mb-1">Enter your name for the leaderboard</label>
            <div class="flex gap-2">
              <input type="text" id="result-name" maxlength="30" placeholder="Your name" class="flex-1 border border-slate-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:outline-none">
              <button id="save-score-btn" class="bg-emerald-700 hover:bg-emerald-800 text-white font-semibold px-5 py-2 rounded-lg transition">Save</button>
            </div>
            <p id="save-msg" class="text-sm mt-2 h-5"></p>
          </div>
          <div class="mt-8 flex flex-wrap justify-center gap-3">
            <a href="leaderboard.html" class="inline-block bg-slate-900 hover:bg-slate-800 text-white px-5 py-2 rounded-lg transition">View Leaderboard</a>
            <button onclick="window.location.reload()" class="inline-block border border-slate-300 hover:bg-slate-50 text-slate-800 px-5 py-2 rounded-lg transition">Try Again</button>
          </div>
        </div>
      `;
      $('#save-score-btn').addEventListener('click', () => {
        const name = $('#result-name').value.trim() || 'Anonymous';
        saveRanking({
          name,
          score,
          total,
          percent,
          chapter: chapterLabel,
          type: $('#type-select').value,
          count: quiz.length,
          date: new Date().toISOString(),
        });
        $('#save-msg').textContent = 'Score saved!';
        $('#save-score-btn').disabled = true;
      });
    }

    area.innerHTML = `
      <div class="bg-white rounded-2xl shadow-lg border border-slate-100 overflow-hidden">
        <div class="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50">
          <span id="quiz-progress" class="text-sm font-semibold text-slate-600">Question 1 of ${quiz.length}</span>
          <span id="score-sofar" class="text-sm font-medium text-emerald-700">Score: 0</span>
        </div>
        <div class="h-1.5 w-full bg-slate-100">
          <div id="progress-bar" class="h-full bg-emerald-600 transition-all" style="width: 0%"></div>
        </div>
        <div id="question-card" class="p-6 md:p-8"></div>
        <div class="px-6 md:px-8 pb-6 md:pb-8 flex justify-end">
          <button id="next-btn" class="hidden bg-emerald-700 hover:bg-emerald-800 text-white font-semibold px-6 py-2 rounded-lg transition">Next &rarr;</button>
        </div>
      </div>
    `;
    $('#next-btn').addEventListener('click', () => {
      $('#next-btn').classList.add('hidden');
      next();
    });
    showQuestion();

    function updateScore() {
      $('#score-sofar').textContent = `Score: ${score}`;
    }

    function questionHTML(q) {
      const badge = typeBadge(q.type) + ' <span class="ml-2">' + q.marks + ' mark' + (q.marks > 1 ? 's' : '') + '</span>';
      let input = '';
      if (q.type === 'mcq') {
        input = `<div class="grid gap-3 mt-4">${q.options.map((opt, i) => `
          <button class="option-btn text-left w-full border border-slate-200 rounded-lg px-4 py-3 hover:bg-emerald-50 hover:border-emerald-300 transition" data-opt="${i}">${opt}</button>
        `).join('')}</div>`;
      } else if (q.type === 'truefalse') {
        input = `<div class="flex gap-4 mt-4">
          <button class="option-btn flex-1 border border-slate-200 rounded-lg px-4 py-3 hover:bg-emerald-50 hover:border-emerald-300 transition font-semibold" data-opt="True">True</button>
          <button class="option-btn flex-1 border border-slate-200 rounded-lg px-4 py-3 hover:bg-emerald-50 hover:border-emerald-300 transition font-semibold" data-opt="False">False</button>
        </div>`;
      } else if (q.type === 'fillblank') {
        input = `<div class="mt-4">
          <input type="text" id="fill-answer" class="w-full border border-slate-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-emerald-500 focus:outline-none" placeholder="Type your answer">
          <button id="check-btn" class="mt-3 bg-emerald-700 hover:bg-emerald-800 text-white font-semibold px-5 py-2 rounded-lg transition">Check Answer</button>
        </div>`;
      } else {
        input = `<div class="mt-4">
          <button id="reveal-btn" class="text-emerald-700 font-semibold hover:underline">Show model answer</button>
          <div id="model-answer" class="hidden mt-3 p-4 bg-emerald-50 rounded-lg text-slate-800 text-sm border border-emerald-100">${escapeHtml(q.answer)}</div>
          <div id="self-grade" class="hidden mt-4 flex flex-wrap gap-3">
            <button data-grade="full" class="self-grade-btn bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition">Correct (${q.marks} marks)</button>
            <button data-grade="half" class="self-grade-btn bg-amber-500 hover:bg-amber-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition">Partial (${Math.ceil(q.marks/2)} marks)</button>
            <button data-grade="zero" class="self-grade-btn bg-rose-500 hover:bg-rose-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition">Wrong (0)</button>
          </div>
        </div>`;
      }
      return `
        <div class="mb-2 flex flex-wrap gap-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
          <span>${q.category}</span>
          <span>&bull;</span>
          <span>${badge}</span>
          <span>&bull;</span>
          <span>${q.difficulty}</span>
        </div>
        <h3 class="text-lg md:text-xl font-semibold text-slate-900 leading-relaxed">${index + 1}. ${escapeHtml(q.text)}</h3>
        ${input}
        <div id="feedback" class="mt-4 hidden rounded-lg p-4 text-sm font-medium"></div>
      `;
    }

    function bindQuestionHandlers(q, done) {
      if (q.type === 'mcq') {
        $$('.option-btn').forEach(btn => {
          btn.addEventListener('click', () => {
            const chosen = q.options[parseInt(btn.dataset.opt, 10)];
            const correct = chosen === q.answer;
            showFeedback(correct, q.answer);
            markButtons('.option-btn', btn, correct);
            done(correct ? q.marks : 0);
            updateScore();
          });
        });
      } else if (q.type === 'truefalse') {
        $$('.option-btn').forEach(btn => {
          btn.addEventListener('click', () => {
            const chosen = btn.dataset.opt;
            const correct = chosen === q.answer;
            showFeedback(correct, q.answer);
            markButtons('.option-btn', btn, correct);
            done(correct ? q.marks : 0);
            updateScore();
          });
        });
      } else if (q.type === 'fillblank') {
        $('#check-btn').addEventListener('click', () => {
          const user = $('#fill-answer').value;
          const correct = checkFillBlank(user, q.answer);
          showFeedback(correct, q.answer);
          $('#fill-answer').disabled = true;
          done(correct ? q.marks : 0);
          updateScore();
        });
      } else {
        $('#reveal-btn').addEventListener('click', () => {
          $('#model-answer').classList.remove('hidden');
          $('#self-grade').classList.remove('hidden');
          $('#reveal-btn').classList.add('hidden');
        });
        $$('.self-grade-btn').forEach(btn => {
          btn.addEventListener('click', () => {
            const grade = btn.dataset.grade;
            let awarded = 0;
            if (grade === 'full') awarded = q.marks;
            else if (grade === 'half') awarded = Math.ceil(q.marks / 2);
            const fb = $('#feedback');
            fb.classList.remove('hidden');
            fb.className = 'mt-4 rounded-lg p-4 text-sm font-medium bg-emerald-50 text-emerald-800';
            fb.textContent = `You awarded yourself ${awarded}/${q.marks} marks.`;
            done(awarded);
            updateScore();
          });
        });
      }
    }

    function showFeedback(correct, answer) {
      const fb = $('#feedback');
      fb.classList.remove('hidden');
      if (correct) {
        fb.className = 'mt-4 rounded-lg p-4 text-sm font-medium bg-emerald-50 text-emerald-800 border border-emerald-100';
        fb.textContent = 'Correct! Well done.';
      } else {
        fb.className = 'mt-4 rounded-lg p-4 text-sm font-medium bg-rose-50 text-rose-800 border border-rose-100';
        fb.innerHTML = `Incorrect. Correct answer: <strong>${escapeHtml(answer)}</strong>`;
      }
      if (q && q.explanation) {
        const note = document.createElement('div');
        note.className = 'mt-2 text-slate-600 font-normal';
        note.textContent = q.explanation;
        fb.appendChild(note);
      }
    }

    function markButtons(selector, clicked, correct) {
      $$(selector).forEach(b => {
        b.disabled = true;
        b.classList.add('opacity-70', 'cursor-not-allowed');
        if (b === clicked) {
          const colorClasses = correct ? ['bg-emerald-100', 'border-emerald-400'] : ['bg-rose-100', 'border-rose-400'];
          b.classList.add(...colorClasses);
        }
      });
    }

    // expose q for feedback explanation
    let q = null;
    const originalShow = showQuestion;
    showQuestion = function() {
      q = quiz[index];
      originalShow();
    };
    showQuestion();
  }

  function typeBadge(type) {
    const map = { mcq: 'MCQ', truefalse: 'True / False', fillblank: 'Fill in the blank', short: 'Short answer', brief: 'Brief answer', essay: 'Essay' };
    return map[type] || type;
  }

  function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  // ---------- Leaderboard ----------
  function getRankings() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []; } catch { return []; }
  }

  function saveRanking(entry) {
    const list = getRankings();
    list.push(entry);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  }

  function initLeaderboard() {
    const container = $('#leaderboard-list');
    if (!container) return;
    renderLeaderboard();

    const clearBtn = $('#clear-leaderboard');
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        if (confirm('Clear all leaderboard entries?')) {
          localStorage.removeItem(STORAGE_KEY);
          renderLeaderboard();
        }
      });
    }

    const filter = $('#leaderboard-filter');
    if (filter) filter.addEventListener('change', renderLeaderboard);
  }

  function renderLeaderboard() {
    const container = $('#leaderboard-list');
    const filter = $('#leaderboard-filter');
    let list = getRankings();
    if (filter && filter.value !== 'all') {
      const val = filter.value;
      list = list.filter(e => e.chapter === val || e.chapter === 'Chapter ' + val);
    }
    list.sort((a, b) => (b.percent - a.percent) || (b.score - a.score) || (new Date(b.date) - new Date(a.date)));

    if (list.length === 0) {
      container.innerHTML = `<div class="text-center py-12 text-slate-500">No scores yet. Take a practice test to appear here.</div>`;
      return;
    }

    container.innerHTML = `
      <div class="overflow-x-auto rounded-2xl border border-slate-200 shadow-sm">
        <table class="min-w-full text-left text-sm">
          <thead class="bg-slate-50 text-slate-600">
            <tr>
              <th class="px-4 py-3 font-semibold">Rank</th>
              <th class="px-4 py-3 font-semibold">Name</th>
              <th class="px-4 py-3 font-semibold">Chapter</th>
              <th class="px-4 py-3 font-semibold">Score</th>
              <th class="px-4 py-3 font-semibold">%</th>
              <th class="px-4 py-3 font-semibold">Date</th>
              <th class="px-4 py-3 font-semibold">Action</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100 bg-white">
            ${list.map((e, i) => `
              <tr class="hover:bg-slate-50">
                <td class="px-4 py-3 font-bold ${i < 3 ? 'text-emerald-700' : 'text-slate-700'}">#${i + 1}</td>
                <td class="px-4 py-3 font-medium text-slate-900">${escapeHtml(e.name)}</td>
                <td class="px-4 py-3 text-slate-600">${escapeHtml(e.chapter)}</td>
                <td class="px-4 py-3 text-slate-700">${e.score}/${e.total}</td>
                <td class="px-4 py-3 font-semibold ${e.percent >= 75 ? 'text-emerald-700' : e.percent >= 50 ? 'text-amber-600' : 'text-rose-600'}">${e.percent}%</td>
                <td class="px-4 py-3 text-slate-500">${new Date(e.date).toLocaleDateString()}</td>
                <td class="px-4 py-3"><button data-index="${i}" class="delete-entry text-rose-600 hover:text-rose-800 font-medium">Delete</button></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;

    $$('.delete-entry').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.dataset.index, 10);
        const all = getRankings();
        // respect current filter when deleting? Keep simple: remove from all based on visible index after filter.
        // We will recompute the filtered IDs.
        let filtered = all.slice();
        if (filter && filter.value !== 'all') {
          const val = filter.value;
          filtered = filtered.filter(e => e.chapter === val || e.chapter === 'Chapter ' + val);
        }
        filtered.sort((a, b) => (b.percent - a.percent) || (b.score - a.score) || (new Date(b.date) - new Date(a.date)));
        const toRemove = filtered[idx];
        const newAll = all.filter(e => e !== toRemove);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(newAll));
        renderLeaderboard();
      });
    });
  }

  // ---------- Resources: download question bank ----------
  function initResources() {
    const btn = $('#download-bank');
    if (!btn || typeof BSData === 'undefined') return;
    btn.addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(BSData, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'plus2-business-studies-question-bank.json';
      a.click();
      URL.revokeObjectURL(url);
    });
  }

  // ---------- Contact form ----------
  function initContact() {
    const form = $('#contact-form');
    if (!form) return;
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(form).entries());
      const messages = JSON.parse(localStorage.getItem('bsOnamMessages') || '[]');
      messages.push({ ...data, date: new Date().toISOString() });
      localStorage.setItem('bsOnamMessages', JSON.stringify(messages));
      $('#contact-status').textContent = 'Thank you! Your message has been saved locally.';
      form.reset();
    });
  }

  // ---------- Init ----------
  document.addEventListener('DOMContentLoaded', () => {
    initLayout();
    initHome();
    initPractice();
    initLeaderboard();
    initResources();
    initContact();
  });
})();
