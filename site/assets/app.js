(() => {
  'use strict';

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const norm = (s) =>
    (s || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .trim();

  /* ------------------------------------------------------------ tema */
  const root = document.documentElement;
  const themeBtn = $('#theme-toggle');
  const metaTheme = $('meta[name="theme-color"]');

  function syncTheme() {
    const light = root.dataset.theme === 'light';
    if (themeBtn) {
      const label = light ? 'Ativar tema escuro' : 'Ativar tema claro';
      themeBtn.setAttribute('aria-label', label);
      themeBtn.title = label;
    }
    if (metaTheme) metaTheme.setAttribute('content', light ? '#f5f1e8' : '#0a0f1e');
  }

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
      try {
        localStorage.setItem('trt4-tema', root.dataset.theme);
      } catch (e) {
        /* armazenamento indisponível */
      }
      syncTheme();
    });
  }
  syncTheme();

  /* ------------------------------------------- contagem regressiva / janela */
  const countdownNum = $('#countdown-days');
  const countdownUnit = $('#countdown-unit');
  const windowStatus = $('#window-status');

  if (countdownNum) {
    const now = new Date();
    const todayUTC = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
    const examUTC = Date.UTC(2027, 0, 31);
    const days = Math.round((examUTC - todayUTC) / 86400000);

    if (days > 1) {
      countdownNum.textContent = String(days);
      if (countdownUnit) countdownUnit.textContent = 'dias para a prova';
    } else if (days === 1) {
      countdownNum.textContent = '1';
      if (countdownUnit) countdownUnit.textContent = 'dia para a prova';
    } else if (days === 0) {
      countdownNum.textContent = 'Hoje';
      if (countdownUnit) countdownUnit.textContent = 'é o dia da prova';
    } else {
      countdownNum.textContent = '—';
      if (countdownUnit) countdownUnit.textContent = 'prova realizada';
    }

    if (windowStatus) {
      const startUTC = Date.UTC(2026, 11, 15);
      const endUTC = Date.UTC(2027, 0, 22);
      if (todayUTC >= startUTC && todayUTC <= endUTC) {
        const dayNum = Math.round((todayUTC - startUTC) / 86400000) + 1;
        windowStatus.textContent = `Dia ${dayNum} de 39`;
      } else if (todayUTC < startUTC) {
        windowStatus.textContent = 'Janela começa em 15/12';
      } else {
        windowStatus.textContent = 'Janela encerrada';
      }
    }

    const pad = (n) => String(n).padStart(2, '0');
    const todayISO = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
    const todayRow = $(`.day-row[data-date="${todayISO}"]`);
    if (todayRow) {
      todayRow.classList.add('is-today');
      const pill = $('.today-pill', todayRow);
      if (pill) pill.hidden = false;
    }
  }

  /* ---------------------------------------------------- calendário / progresso */
  const checks = $$('.day-check');
  const STORAGE_KEY = 'trt4-plano-progresso-v1';
  let state = {};
  try {
    state = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}') || {};
  } catch (e) {
    state = {};
  }

  const totalDays = checks.length;
  const totalHours = checks.reduce((sum, c) => sum + Number(c.dataset.h || 0), 0);
  const totalQ = checks.reduce((sum, c) => sum + Number(c.dataset.q || 0), 0);
  const fmt = (n) => n.toLocaleString('pt-BR');

  function setBar(sel, ratio) {
    const bar = $(sel);
    if (!bar) return;
    const pct = Math.round(Math.max(0, Math.min(1, ratio)) * 100);
    const fill = $('.bar-fill', bar);
    if (fill) fill.style.width = pct + '%';
    bar.setAttribute('aria-valuenow', String(pct));
  }

  function renderProgress() {
    let doneDays = 0;
    let doneHours = 0;
    let doneQ = 0;

    checks.forEach((c) => {
      const done = !!state[c.dataset.date];
      c.checked = done;
      const row = c.closest('tr');
      if (row) row.classList.toggle('is-done', done);
      if (done) {
        doneDays += 1;
        doneHours += Number(c.dataset.h || 0);
        doneQ += Number(c.dataset.q || 0);
      }
    });

    const sd = $('#stat-days');
    const sh = $('#stat-hours');
    const sq = $('#stat-questions');
    if (sd) sd.textContent = `${doneDays}/${totalDays}`;
    if (sh) sh.textContent = `${doneHours}/${totalHours} h`;
    if (sq) sq.textContent = `${fmt(doneQ)}/${fmt(totalQ)}`;
    setBar('#bar-days', totalDays ? doneDays / totalDays : 0);
    setBar('#bar-hours', totalHours ? doneHours / totalHours : 0);
    setBar('#bar-questions', totalQ ? doneQ / totalQ : 0);

    $$('.week').forEach((week) => {
      const weekChecks = $$('.day-check', week);
      const done = weekChecks.filter((c) => !!state[c.dataset.date]).length;
      const allDone = weekChecks.length > 0 && done === weekChecks.length;
      const count = $('.week-count', week);
      if (count) count.textContent = `${done}/${weekChecks.length} dias`;
      const bar = $('.week-bar', week);
      if (bar) {
        const pct = weekChecks.length ? Math.round((done / weekChecks.length) * 100) : 0;
        const fill = $('.bar-fill', bar);
        if (fill) fill.style.width = pct + '%';
        bar.setAttribute('aria-valuenow', String(pct));
      }
      week.classList.toggle('is-complete', allDone);
      const btn = $('.week-toggle', week);
      if (btn) btn.textContent = allDone ? 'Desmarcar semana' : 'Marcar semana';
    });

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      /* armazenamento indisponível */
    }
  }

  checks.forEach((c) => {
    c.addEventListener('change', () => {
      if (c.checked) state[c.dataset.date] = true;
      else delete state[c.dataset.date];
      renderProgress();
    });
  });

  $$('.week-toggle').forEach((btn) => {
    btn.addEventListener('click', () => {
      const week = btn.closest('.week');
      if (!week) return;
      const weekChecks = $$('.day-check', week);
      const allDone = weekChecks.length > 0 && weekChecks.every((c) => !!state[c.dataset.date]);
      weekChecks.forEach((c) => {
        if (allDone) delete state[c.dataset.date];
        else state[c.dataset.date] = true;
      });
      renderProgress();
    });
  });

  const resetBtn = $('#reset-progress');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      if (window.confirm('Limpar todo o progresso salvo neste navegador?')) {
        state = {};
        renderProgress();
      }
    });
  }
  renderProgress();

  /* ---------------------------------------------------- filtros: módulos */
  const modRows = $$('#mod-table tbody tr[data-cargo]');
  const modBtns = $$('[data-mod-filter]');
  const modSearch = $('#mod-search');
  const modCount = $('#mod-count');
  const modEmpty = $('#mod-empty');
  let modFilter = 'all';

  function cargoMatch(filter, cargo) {
    if (filter === 'all') return true;
    if (filter === 'A') return cargo === 'A' || cargo === 'A+T';
    if (filter === 'T') return cargo === 'T' || cargo === 'A+T';
    return cargo === filter;
  }

  function applyModFilters() {
    const term = norm(modSearch ? modSearch.value : '');
    let visible = 0;
    modRows.forEach((row) => {
      const show =
        cargoMatch(modFilter, row.dataset.cargo) &&
        (!term || norm(row.dataset.search).includes(term));
      row.hidden = !show;
      if (show) visible += 1;
    });
    if (modCount) modCount.textContent = `${visible} de ${modRows.length} módulos`;
    if (modEmpty) modEmpty.hidden = visible !== 0;
  }

  modBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      modFilter = btn.dataset.modFilter;
      modBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      applyModFilters();
    });
  });
  if (modSearch) modSearch.addEventListener('input', applyModFilters);
  applyModFilters();

  /* ------------------------------------------------ pontos-chave: filtros/acordeões */
  const pkCards = $$('.pk-card');
  const pkBtns = $$('[data-pk-filter]');
  const pkSearch = $('#pk-search');
  const pkCount = $('#pk-count');
  const pkEmpty = $('#pk-empty');
  let pkFilter = 'all';

  function pkMatch(filter, tag) {
    if (filter === 'all') return true;
    if (filter === 'A') return tag === 'A' || tag === 'A+T';
    if (filter === 'T') return tag === 'T' || tag === 'A+T';
    return tag === filter;
  }

  function applyPkFilters() {
    const term = norm(pkSearch ? pkSearch.value : '');
    let visible = 0;
    pkCards.forEach((card) => {
      const show =
        pkMatch(pkFilter, card.dataset.tag) &&
        (!term || norm(card.dataset.search).includes(term));
      card.hidden = !show;
      if (show) {
        visible += 1;
        if (term.length >= 2) card.open = true;
      }
    });
    if (pkCount) pkCount.textContent = `${visible} de ${pkCards.length} módulos`;
    if (pkEmpty) pkEmpty.hidden = visible !== 0;
  }

  pkBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      pkFilter = btn.dataset.pkFilter;
      pkBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      applyPkFilters();
    });
  });
  if (pkSearch) pkSearch.addEventListener('input', applyPkFilters);

  const expandAll = $('#pk-expand');
  const collapseAll = $('#pk-collapse');
  if (expandAll) {
    expandAll.addEventListener('click', () => {
      pkCards.forEach((c) => {
        if (!c.hidden) c.open = true;
      });
    });
  }
  if (collapseAll) {
    collapseAll.addEventListener('click', () => {
      pkCards.forEach((c) => {
        c.open = false;
      });
    });
  }
  applyPkFilters();

  function openFromHash() {
    const id = decodeURIComponent((location.hash || '').slice(1));
    if (!id.startsWith('pk-')) return;
    const el = document.getElementById(id);
    if (!el || !el.classList.contains('pk-card')) return;
    if (el.hidden) {
      pkFilter = 'all';
      pkBtns.forEach((b) => {
        const active = b.dataset.pkFilter === 'all';
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      if (pkSearch) pkSearch.value = '';
      applyPkFilters();
    }
    el.open = true;
  }
  window.addEventListener('hashchange', openFromHash);
  openFromHash();

  /* ------------------------------------------- cabeçalho, nav ativa e voltar ao topo */
  const header = $('.site-header');
  const toTop = $('#to-top');
  const onScroll = () => {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 8);
    if (toTop) toTop.classList.toggle('is-visible', window.scrollY > 700);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (toTop) {
    toTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  const navLinks = $$('.nav a[href^="#"]');
  if ('IntersectionObserver' in window && navLinks.length) {
    const sectionMap = new Map();
    navLinks.forEach((a) => {
      const section = document.querySelector(a.getAttribute('href'));
      if (section) sectionMap.set(section, a);
    });
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          navLinks.forEach((a) => a.classList.toggle('is-active', a === sectionMap.get(entry.target)));
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );
    sectionMap.forEach((a, section) => observer.observe(section));
  }

  /* garante conteúdo dos acordeões no print */
  window.addEventListener('beforeprint', () => {
    pkCards.forEach((c) => {
      if (!c.hidden) c.open = true;
    });
  });
})();
