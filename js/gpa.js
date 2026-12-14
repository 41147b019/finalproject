// ==================== CREDITS & GPA SIMULATOR MODULE ====================
const GpaModule = (() => {
  const elements = {};

  function cacheDom() {
    elements.scaleSelect = document.getElementById('gpa-scale-select');
    elements.termValue = document.getElementById('gpa-term-value');
    elements.termCredits = document.getElementById('gpa-term-credits');
    elements.cumValue = document.getElementById('gpa-cum-value');
    elements.cumCredits = document.getElementById('gpa-cum-credits');
    elements.gradTotalPct = document.getElementById('grad-total-pct');
    elements.gradTotalGap = document.getElementById('grad-total-gap');

    elements.priorGpa = document.getElementById('prior-gpa-input');
    elements.targetTotal = document.getElementById('grad-target-total');
    elements.priorReq = document.getElementById('prior-req-credits');
    elements.targetReq = document.getElementById('grad-target-req');
    elements.priorElec = document.getElementById('prior-elec-credits');
    elements.targetElec = document.getElementById('grad-target-elec');
    elements.priorGen = document.getElementById('prior-gen-credits');
    elements.targetGen = document.getElementById('grad-target-gen');

    elements.creditBars = document.getElementById('credit-bars-container');
    elements.tbody = document.getElementById('gpa-courses-tbody');
    elements.btnAddSim = document.getElementById('btn-add-sim-course');
    elements.gradeRef = document.getElementById('grade-reference-table');
  }

  function bindEvents() {
    elements.scaleSelect.addEventListener('change', (e) => {
      AppStore.update((s) => {
        s.gpaScale = e.target.value;
      });
    });

    const numBind = (el, pathFn) => {
      el.addEventListener('input', () => {
        const val = Math.max(0, Number(el.value) || 0);
        AppStore.update((s) => pathFn(s, val));
      });
    };

    numBind(elements.priorGpa, (s, v) => {
      const max = s.gpaScale === '4.0' ? 4.0 : s.gpaScale === '4.3' ? 4.3 : 4.5;
      s.prior.gpa = Math.min(max, v);
    });
    numBind(elements.targetTotal, (s, v) => (s.gradTargets.total = v));
    numBind(elements.priorReq, (s, v) => (s.prior.requiredCredits = v));
    numBind(elements.targetReq, (s, v) => (s.gradTargets.required = v));
    numBind(elements.priorElec, (s, v) => (s.prior.electiveCredits = v));
    numBind(elements.targetElec, (s, v) => (s.gradTargets.elective = v));
    numBind(elements.priorGen, (s, v) => (s.prior.generalCredits = v));
    numBind(elements.targetGen, (s, v) => (s.gradTargets.general = v));

    elements.btnAddSim.addEventListener('click', () => {
      AppStore.update((s) => {
        s.simCourses.push({
          id: uid('sim'),
          name: t('defaultSimCourseName', { n: s.simCourses.length + 1 }),
          category: '選修',
          credits: 3,
          estimatedGrade: 'A',
          estimatedScore: 86
        });
      });
      showToast(t('toastSimAdded'));
    });
  }

  function scoreToGrade(score, scale) {
    const num = Number(score);
    if (Number.isNaN(num)) return 'A';
    const table = GRADE_TABLES[scale] || GRADE_TABLES['4.5'];
    for (const row of table) {
      if (num >= row.minScore) return row.grade;
    }
    return table[table.length - 1].grade;
  }

  function gradeToGp(grade, scale) {
    if (!grade || grade === 'none') return null;
    const table = GRADE_TABLES[scale] || GRADE_TABLES['4.5'];
    const found = table.find((r) => r.grade === grade);
    if (found) return found.gp;
    if (grade === 'E' || grade === 'F') return 0.0;
    return null;
  }

  function computeMetrics(state) {
    const scale = state.gpaScale || '4.5';
    const allTermCourses = [
      ...state.courses.map((c) => ({ ...c, source: 'timetable' })),
      ...state.simCourses.map((c) => ({ ...c, source: 'sim' }))
    ];

    let termGpCredits = 0;
    let termPoints = 0;

    allTermCourses.forEach((c) => {
      const credits = Number(c.credits) || 0;
      const gp = gradeToGp(c.estimatedGrade, scale);
      if (gp !== null && credits > 0) {
        termGpCredits += credits;
        termPoints += gp * credits;
      }
    });

    const termGpa = termGpCredits > 0 ? termPoints / termGpCredits : 0;

    const priorTotalCredits =
      (Number(state.prior.requiredCredits) || 0) +
      (Number(state.prior.electiveCredits) || 0) +
      (Number(state.prior.generalCredits) || 0);
    const priorGpa = Number(state.prior.gpa) || 0;
    const cumCredits = priorTotalCredits + termGpCredits;
    const cumGpa = cumCredits > 0 ? (priorTotalCredits * priorGpa + termPoints) / cumCredits : 0;

    const sumCatCredits = (cat) =>
      allTermCourses
        .filter((c) => c.category === cat)
        .reduce((acc, c) => acc + (Number(c.credits) || 0), 0);

    const termReq = sumCatCredits('必修');
    const termElec = sumCatCredits('選修');
    const termGen = sumCatCredits('通識');
    const termOther = sumCatCredits('其他');
    const termAll = termReq + termElec + termGen + termOther;

    const totalEarnedAndTerm = priorTotalCredits + termAll;
    const targetTotal = Math.max(1, Number(state.gradTargets.total) || 128);
    const totalPct = Math.min(100, Math.round((totalEarnedAndTerm / targetTotal) * 100));
    const totalGap = Math.max(0, targetTotal - totalEarnedAndTerm);

    return {
      scale,
      allTermCourses,
      termGpCredits,
      termGpa,
      priorTotalCredits,
      cumCredits,
      cumGpa,
      totalEarnedAndTerm,
      targetTotal,
      totalPct,
      totalGap,
      categories: [
        {
          label: t('catTotal'),
          prior: priorTotalCredits,
          term: termAll,
          target: targetTotal,
          color: 'var(--accent)'
        },
        {
          label: t('catReq'),
          prior: Number(state.prior.requiredCredits) || 0,
          term: termReq,
          target: Math.max(1, Number(state.gradTargets.required) || 60),
          color: '#0ea5e9'
        },
        {
          label: t('catElec'),
          prior: Number(state.prior.electiveCredits) || 0,
          term: termElec,
          target: Math.max(1, Number(state.gradTargets.elective) || 40),
          color: '#10b981'
        },
        {
          label: t('catGen'),
          prior: Number(state.prior.generalCredits) || 0,
          term: termGen,
          target: Math.max(1, Number(state.gradTargets.general) || 28),
          color: '#f59e0b'
        }
      ]
    };
  }

  function syncSettingsInputs(state) {
    const scale = state.gpaScale || '4.5';
    elements.scaleSelect.value = scale;
    elements.priorGpa.max = scale === '4.0' ? '4.0' : scale === '4.3' ? '4.3' : '4.5';
    if (document.activeElement !== elements.priorGpa) elements.priorGpa.value = state.prior.gpa ?? 0;
    if (document.activeElement !== elements.targetTotal) elements.targetTotal.value = state.gradTargets.total ?? 128;
    if (document.activeElement !== elements.priorReq) elements.priorReq.value = state.prior.requiredCredits ?? 0;
    if (document.activeElement !== elements.targetReq) elements.targetReq.value = state.gradTargets.required ?? 60;
    if (document.activeElement !== elements.priorElec) elements.priorElec.value = state.prior.electiveCredits ?? 0;
    if (document.activeElement !== elements.targetElec) elements.targetElec.value = state.gradTargets.elective ?? 40;
    if (document.activeElement !== elements.priorGen) elements.priorGen.value = state.prior.generalCredits ?? 0;
    if (document.activeElement !== elements.targetGen) elements.targetGen.value = state.gradTargets.general ?? 28;
  }

  function renderCreditBars(metrics) {
    elements.creditBars.innerHTML = metrics.categories
      .map((cat) => {
        const sum = cat.prior + cat.term;
        const pct = Math.min(100, Math.round((sum / cat.target) * 100));
        const gap = Math.max(0, cat.target - sum);
        return `
          <div class="credit-bar-item">
            <div class="cb-bar-top">
              <strong>${cat.label}</strong>
              <span><strong>${sum}</strong> / ${cat.target} ${t('barUnit')} (${pct}%)</span>
            </div>
            <div class="progress-track">
              <div class="progress-fill" style="width:${pct}%; background:${cat.color};"></div>
            </div>
            <div class="cb-bar-detail">
              <span>${t('barBreakdown', { prior: cat.prior, term: cat.term })}</span>
              <span>${gap === 0 ? t('barReached') : t('barGap', { gap })}</span>
            </div>
          </div>
        `;
      })
      .join('');
  }

  function renderGradeRef(scale) {
    const table = GRADE_TABLES[scale] || GRADE_TABLES['4.5'];
    elements.gradeRef.innerHTML = table
      .map(
        (r) => `
        <div class="grade-ref-cell">
          <strong>${r.grade} (${r.gp.toFixed(1)})</strong>
          <span class="muted-text">${r.label}</span>
        </div>
      `
      )
      .join('');
  }

  function renderTable(metrics) {
    const table = GRADE_TABLES[metrics.scale] || GRADE_TABLES['4.5'];
    if (metrics.allTermCourses.length === 0) {
      elements.tbody.innerHTML = `
        <tr>
          <td colspan="7" style="text-align:center;" class="muted-text">
            ${t('emptySimTable')}
          </td>
        </tr>`;
      return;
    }

    elements.tbody.innerHTML = metrics.allTermCourses
      .map((c) => {
        const gp = gradeToGp(c.estimatedGrade, metrics.scale);
        const gradeOpts = [
          `<option value="none" ${c.estimatedGrade === 'none' ? 'selected' : ''}>${t('gradeNotCounted')}</option>`,
          ...table.map(
            (r) => `<option value="${r.grade}" ${c.estimatedGrade === r.grade ? 'selected' : ''}>${r.grade} (${r.gp.toFixed(1)})</option>`
          )
        ].join('');

        const isSim = c.source === 'sim';
        return `
          <tr data-source="${c.source}" data-id="${escapeHtml(c.id)}">
            <td>
              ${
                isSim
                  ? `<input type="text" class="sim-name-input" value="${escapeHtml(c.name)}" />`
                  : `<strong>${escapeHtml(c.name)}</strong>`
              }
            </td>
            <td>
              ${
                isSim
                  ? `<select class="select-input sim-cat-select">
                      <option value="必修" ${c.category === '必修' ? 'selected' : ''}>${tCategory('必修')}</option>
                      <option value="選修" ${c.category === '選修' ? 'selected' : ''}>${tCategory('選修')}</option>
                      <option value="通識" ${c.category === '通識' ? 'selected' : ''}>${tCategory('通識')}</option>
                    </select>`
                  : `<span class="badge-pill">${escapeHtml(tCategory(c.category))}</span>`
              }
            </td>
            <td>
              ${
                isSim
                  ? `<input type="number" min="0" max="10" step="0.5" class="sim-credits-input" value="${Number(c.credits) || 0}" />`
                  : `${Number(c.credits) || 0}`
              }
            </td>
            <td>
              <input
                type="number"
                min="0"
                max="100"
                step="1"
                class="score-input"
                placeholder="${escapeHtml(t('scorePlaceholder'))}"
                value="${c.estimatedScore !== '' && c.estimatedScore !== undefined ? escapeHtml(c.estimatedScore) : ''}"
              />
            </td>
            <td>
              <select class="select-input grade-select">${gradeOpts}</select>
            </td>
            <td><strong>${gp === null ? '--' : gp.toFixed(1)}</strong></td>
            <td>
              ${
                isSim
                  ? `<button type="button" class="btn btn-ghost btn-xs btn-del-sim">${t('btnRemove')}</button>`
                  : `<span class="muted-text">${t('syncedFromTimetable')}</span>`
              }
            </td>
          </tr>
        `;
      })
      .join('');

    elements.tbody.querySelectorAll('tr').forEach((row) => {
      const source = row.dataset.source;
      const id = row.dataset.id;
      const findTarget = (s) =>
        source === 'sim' ? s.simCourses.find((c) => c.id === id) : s.courses.find((c) => c.id === id);

      row.querySelector('.score-input').addEventListener('change', (e) => {
        const raw = e.target.value.trim();
        AppStore.update((s) => {
          const item = findTarget(s);
          if (!item) return;
          if (raw === '') {
            item.estimatedScore = '';
            return;
          }
          const clamped = Math.max(0, Math.min(100, Number(raw) || 0));
          item.estimatedScore = clamped;
          item.estimatedGrade = scoreToGrade(clamped, s.gpaScale || '4.5');
        });
      });

      row.querySelector('.grade-select').addEventListener('change', (e) => {
        AppStore.update((s) => {
          const item = findTarget(s);
          if (!item) return;
          item.estimatedGrade = e.target.value;
          item.estimatedScore = '';
        });
      });

      if (source === 'sim') {
        row.querySelector('.sim-name-input').addEventListener('change', (e) => {
          AppStore.update((s) => {
            const item = findTarget(s);
            if (item) item.name = e.target.value.trim() || t('unnamedCourse');
          });
        });
        row.querySelector('.sim-cat-select').addEventListener('change', (e) => {
          AppStore.update((s) => {
            const item = findTarget(s);
            if (item) item.category = e.target.value;
          });
        });
        row.querySelector('.sim-credits-input').addEventListener('change', (e) => {
          AppStore.update((s) => {
            const item = findTarget(s);
            if (item) item.credits = Math.max(0, Number(e.target.value) || 0);
          });
        });
        row.querySelector('.btn-del-sim').addEventListener('click', () => {
          AppStore.update((s) => {
            s.simCourses = s.simCourses.filter((c) => c.id !== id);
          });
        });
      }
    });
  }

  function getGpaLiveSummary(state) {
    const m = computeMetrics(state);
    const gapText = m.totalGap === 0 ? t('gpaLiveReached') : t('gpaLiveGap', { gap: m.totalGap });
    return {
      main: t('gpaLiveMain', {
        termGpa: m.termGpa.toFixed(2),
        earned: m.totalEarnedAndTerm,
        target: m.targetTotal
      }),
      sub: t('gpaLiveSub', {
        cumGpa: m.cumGpa.toFixed(2),
        scale: m.scale,
        gapText
      })
    };
  }

  function render() {
    const state = AppStore.getState();
    syncSettingsInputs(state);
    const metrics = computeMetrics(state);

    elements.termValue.textContent = metrics.termGpa.toFixed(2);
    elements.termCredits.textContent = t('metricTermCredits', { credits: metrics.termGpCredits });
    elements.cumValue.textContent = metrics.cumGpa.toFixed(2);
    elements.cumCredits.textContent = t('metricCumCredits', { credits: metrics.priorTotalCredits });
    elements.gradTotalPct.textContent = `${metrics.totalPct}%`;
    elements.gradTotalGap.textContent = metrics.totalGap === 0 ? t('gradReached') : t('gradGap', { gap: metrics.totalGap });

    renderCreditBars(metrics);
    renderTable(metrics);
    renderGradeRef(metrics.scale);
  }

  return {
    init() {
      cacheDom();
      bindEvents();
      render();
    },
    render,
    getGpaLiveSummary
  };
})();
