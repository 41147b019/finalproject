// ==================== DDL TRACKER & CALENDAR MODULE ====================
const DdlModule = (() => {
  let viewMode = 'board'; // 'board' | 'calendar'
  let filterCourse = 'all';
  let filterTag = 'all';
  let calYear = new Date().getFullYear();
  let calMonth = new Date().getMonth(); // 0-indexed
  let selectedCalDate = toDateKey(new Date());

  const elements = {};

  function cacheDom() {
    elements.btnBoard = document.getElementById('btn-ddl-board');
    elements.btnCal = document.getElementById('btn-ddl-calendar');
    elements.filterCourse = document.getElementById('ddl-filter-course');
    elements.filterTag = document.getElementById('ddl-filter-tag');
    elements.btnAddDdl = document.getElementById('btn-add-ddl');
    elements.progressText = document.getElementById('ddl-progress-text');
    elements.progressPct = document.getElementById('ddl-progress-pct');
    elements.progressFill = document.getElementById('ddl-progress-fill');
    elements.boardView = document.getElementById('ddl-board-view');
    elements.calendarView = document.getElementById('ddl-calendar-view');
    elements.calTitle = document.getElementById('cal-month-title');
    elements.calGrid = document.getElementById('calendar-grid');
    elements.calDetail = document.getElementById('calendar-day-detail');
    elements.calPrev = document.getElementById('cal-prev-month');
    elements.calNext = document.getElementById('cal-next-month');
    elements.calToday = document.getElementById('cal-today');

    // Modal
    elements.modal = document.getElementById('ddl-modal');
    elements.modalTitle = document.getElementById('ddl-modal-title');
    elements.form = document.getElementById('ddl-form');
    elements.id = document.getElementById('ddl-id');
    elements.title = document.getElementById('ddl-title');
    elements.course = document.getElementById('ddl-course');
    elements.due = document.getElementById('ddl-due');
    elements.tagsPicker = document.getElementById('ddl-tags-picker');
    elements.note = document.getElementById('ddl-note');
    elements.btnDelete = document.getElementById('btn-delete-ddl');
  }

  function bindEvents() {
    elements.btnBoard.addEventListener('click', () => setViewMode('board'));
    elements.btnCal.addEventListener('click', () => setViewMode('calendar'));

    elements.filterCourse.addEventListener('change', (e) => {
      filterCourse = e.target.value;
      render();
    });

    elements.filterTag.addEventListener('change', (e) => {
      filterTag = e.target.value;
      render();
    });

    elements.btnAddDdl.addEventListener('click', () => openDdlModal(null));

    elements.calPrev.addEventListener('click', () => {
      calMonth -= 1;
      if (calMonth < 0) {
        calMonth = 11;
        calYear -= 1;
      }
      renderCalendar();
    });

    elements.calNext.addEventListener('click', () => {
      calMonth += 1;
      if (calMonth > 11) {
        calMonth = 0;
        calYear += 1;
      }
      renderCalendar();
    });

    elements.calToday.addEventListener('click', () => {
      const now = new Date();
      calYear = now.getFullYear();
      calMonth = now.getMonth();
      selectedCalDate = toDateKey(now);
      renderCalendar();
    });

    elements.form.addEventListener('submit', handleSaveDdl);
    elements.btnDelete.addEventListener('click', handleDeleteDdl);
  }

  function toDateKey(date) {
    const pad = (n) => String(n).padStart(2, '0');
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
  }

  function setViewMode(mode) {
    viewMode = mode;
    elements.btnBoard.classList.toggle('active', mode === 'board');
    elements.btnCal.classList.toggle('active', mode === 'calendar');
    elements.boardView.hidden = mode !== 'board';
    elements.calendarView.hidden = mode !== 'calendar';
    render();
  }

  function classifyUrgency(ddl, now = new Date()) {
    if (ddl.completed) return 'done';
    const due = new Date(ddl.dueDate);
    if (Number.isNaN(due.getTime())) return 'later';

    const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const startOfDueDay = new Date(due.getFullYear(), due.getMonth(), due.getDate());
    const diffDays = Math.round((startOfDueDay - startOfToday) / 86400000);

    if (due < now || diffDays <= 0) return 'today';
    if (diffDays <= 7) return 'week';
    if (diffDays <= 30) return 'month';
    return 'later';
  }

  function formatCountdownBadge(ddl, now = new Date()) {
    if (ddl.completed) return { text: t('statusDone'), cls: 'countdown-done' };
    const due = new Date(ddl.dueDate);
    if (Number.isNaN(due.getTime())) return { text: t('statusUnset'), cls: 'countdown-month' };

    const diffMs = due - now;
    if (diffMs < 0) {
      const hours = Math.ceil(Math.abs(diffMs) / 3600000);
      const label = hours >= 24 ? t('overdueDays', { n: Math.floor(hours / 24) }) : t('overdueHours', { n: hours });
      return { text: label, cls: 'countdown-overdue' };
    }

    const diffHours = Math.floor(diffMs / 3600000);
    if (diffHours < 24) {
      return { text: diffHours <= 1 ? t('underOneHour') : t('leftHours', { n: diffHours }), cls: 'countdown-today' };
    }
    const diffDays = Math.ceil(diffMs / 86400000);
    if (diffDays <= 7) return { text: t('leftDays', { n: diffDays }), cls: 'countdown-week' };
    return { text: t('leftDays', { n: diffDays }), cls: 'countdown-month' };
  }

  function formatDueDisplay(dueStr) {
    const d = new Date(dueStr);
    if (Number.isNaN(dueStr ? d.getTime() : NaN)) return t('statusUnset');
    const pad = (n) => String(n).padStart(2, '0');
    const dayNum = d.getDay() === 0 ? 7 : d.getDay();
    const wd = formatWeekday(dayNum);
    return `${d.getMonth() + 1}/${d.getDate()} (${wd}) ${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }

  function syncCourseFilterOptions(courses) {
    const prev = filterCourse;
    const opts = [`<option value="all">${t('allCoursesFilter')}</option>`];
    courses.forEach((c) => {
      opts.push(`<option value="${escapeHtml(c.id)}">${escapeHtml(c.name)}</option>`);
    });
    opts.push(`<option value="none">${t('noCourseFilter')}</option>`);
    elements.filterCourse.innerHTML = opts.join('');
    if ([...elements.filterCourse.options].some((o) => o.value === prev)) {
      elements.filterCourse.value = prev;
    } else {
      filterCourse = 'all';
    }

    [...elements.filterTag.options].forEach((opt) => {
      if (opt.value === 'all') {
        opt.textContent = t('allTagsFilter');
      } else {
        opt.textContent = tTag(opt.value);
      }
    });
  }

  function getFilteredDdls(state) {
    return state.ddls
      .filter((d) => {
        if (filterCourse === 'none') {
          if (d.courseId) return false;
        } else if (filterCourse !== 'all') {
          if (d.courseId !== filterCourse) return false;
        }
        if (filterTag !== 'all') {
          if (!(d.tags || []).includes(filterTag)) return false;
        }
        return true;
      })
      .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate));
  }

  function renderProgress(allDdls) {
    const total = allDdls.length;
    const done = allDdls.filter((d) => d.completed).length;
    const pct = total === 0 ? 0 : Math.round((done / total) * 100);
    elements.progressText.textContent = t('ddlProgressDone', { done, total });
    elements.progressPct.textContent = `${pct}%`;
    elements.progressFill.style.width = `${pct}%`;
  }

  function renderDdlItemHtml(ddl, courseMap) {
    const course = ddl.courseId ? courseMap.get(ddl.courseId) : null;
    const badge = formatCountdownBadge(ddl);
    const tagsHtml = (ddl.tags || [])
      .map((tg) => `<span class="ddl-tag">${escapeHtml(tTag(tg))}</span>`)
      .join('');

    return `
      <div class="ddl-item ${ddl.completed ? 'completed' : ''}" data-ddl-id="${escapeHtml(ddl.id)}">
        <div class="ddl-item-left">
          <input class="ddl-checkbox" type="checkbox" ${ddl.completed ? 'checked' : ''} aria-label="${escapeHtml(t('markDoneAria'))}" />
          <div>
            <div class="ddl-item-title">${escapeHtml(ddl.title)}</div>
            <div class="ddl-item-meta">
              ${
                course
                  ? `<span class="badge-pill" style="background:${escapeHtml(course.color || '#eef2ff')}; color:#111827;">${escapeHtml(course.name)}</span>`
                  : `<span class="badge-pill">${t('noCourseFilter')}</span>`
              }
              <span>🕒 ${formatDueDisplay(ddl.dueDate)}</span>
              ${tagsHtml}
            </div>
            ${ddl.note ? `<div class="ddl-item-note">${escapeHtml(ddl.note)}</div>` : ''}
          </div>
        </div>
        <div class="ddl-item-right">
          <span class="ddl-countdown ${badge.cls}">${badge.text}</span>
          <button class="btn btn-ghost btn-xs btn-edit-ddl">${t('btnEdit')}</button>
        </div>
      </div>
    `;
  }

  function bindDdlItemEvents(container) {
    container.querySelectorAll('.ddl-item').forEach((el) => {
      const id = el.dataset.ddlId;
      el.querySelector('.ddl-checkbox').addEventListener('change', (e) => {
        AppStore.update((s) => {
          const item = s.ddls.find((d) => d.id === id);
          if (item) item.completed = e.target.checked;
        });
        showToast(e.target.checked ? t('toastDdlDone') : t('toastDdlReopen'));
      });
      el.querySelector('.btn-edit-ddl').addEventListener('click', () => openDdlModal(id));
      el.querySelector('.ddl-item-title').addEventListener('click', () => openDdlModal(id));
    });
  }

  function renderBoard() {
    const state = AppStore.getState();
    const courseMap = new Map(state.courses.map((c) => [c.id, c]));
    const filtered = getFilteredDdls(state);
    const now = new Date();

    const groups = [
      { key: 'today', label: t('groupToday'), dotClass: 'urgency-today', items: [] },
      { key: 'week', label: t('groupWeek'), dotClass: 'urgency-week', items: [] },
      { key: 'month', label: t('groupMonth'), dotClass: 'urgency-month', items: [] },
      { key: 'later', label: t('groupLater'), dotClass: 'urgency-later', items: [] },
      { key: 'done', label: t('groupDone'), dotClass: 'urgency-done', items: [] }
    ];

    filtered.forEach((d) => {
      const bucket = classifyUrgency(d, now);
      const grp = groups.find((g) => g.key === bucket);
      if (grp) grp.items.push(d);
    });

    if (filtered.length === 0) {
      elements.boardView.innerHTML = `
        <div class="card" style="text-align:center;">
          <p class="muted-text">${state.ddls.length === 0 ? t('emptyDdlsMsg') : t('noMatchingDdls')}</p>
        </div>`;
      return;
    }

    elements.boardView.innerHTML = groups
      .filter((g) => g.items.length > 0)
      .map(
        (g) => `
        <section class="ddl-group">
          <div class="ddl-group-header">
            <div class="ddl-group-title">
              <span class="urgency-dot ${g.dotClass}"></span>
              <span>${g.label}</span>
              <span class="badge-pill">${g.items.length}</span>
            </div>
          </div>
          <div class="ddl-items-list">
            ${g.items.map((item) => renderDdlItemHtml(item, courseMap)).join('')}
          </div>
        </section>
      `
      )
      .join('');

    bindDdlItemEvents(elements.boardView);
  }

  function renderCalendar() {
    const state = AppStore.getState();
    const filtered = getFilteredDdls(state);
    const courseMap = new Map(state.courses.map((c) => [c.id, c]));

    elements.calTitle.textContent = formatMonthTitle(calYear, calMonth);

    const firstDayOfMonth = new Date(calYear, calMonth, 1);
    const startOffset = firstDayOfMonth.getDay(); // 0=Sun
    const gridStart = new Date(calYear, calMonth, 1 - startOffset);
    const todayKey = toDateKey(new Date());

    // Group ddls by YYYY-MM-DD
    const dayMap = new Map();
    filtered.forEach((d) => {
      const dt = new Date(d.dueDate);
      if (Number.isNaN(dt.getTime())) return;
      const k = toDateKey(dt);
      if (!dayMap.has(k)) dayMap.set(k, []);
      dayMap.get(k).push(d);
    });

    const weekdayHeaders = [7, 1, 2, 3, 4, 5, 6]
      .map((dNum) => `<div class="cal-weekday">${formatWeekday(dNum)}</div>`)
      .join('');

    let cellsHtml = '';
    for (let i = 0; i < 42; i++) {
      const cellDate = new Date(gridStart);
      cellDate.setDate(gridStart.getDate() + i);
      const dateKey = toDateKey(cellDate);
      const inMonth = cellDate.getMonth() === calMonth;
      const isToday = dateKey === todayKey;
      const isSelected = dateKey === selectedCalDate;
      const dayItems = dayMap.get(dateKey) || [];

      const pillsHtml = dayItems
        .slice(0, 2)
        .map((item) => `<div class="cal-pill ${item.completed ? 'done' : ''}" title="${escapeHtml(item.title)}">${escapeHtml(item.title)}</div>`)
        .join('');
      const moreHtml = dayItems.length > 2 ? `<div class="cal-more">${t('calMoreItems', { count: dayItems.length - 2 })}</div>` : '';

      cellsHtml += `
        <div class="cal-day ${inMonth ? '' : 'other-month'} ${isToday ? 'is-today' : ''} ${isSelected ? 'selected' : ''}" data-date="${dateKey}">
          <div class="cal-day-num">${cellDate.getDate()}</div>
          ${pillsHtml}
          ${moreHtml}
        </div>
      `;
    }

    elements.calGrid.innerHTML = weekdayHeaders + cellsHtml;
    elements.calGrid.querySelectorAll('.cal-day').forEach((cell) => {
      cell.addEventListener('click', () => {
        selectedCalDate = cell.dataset.date;
        renderCalendar();
      });
    });

    // Render selected day detail
    const selectedItems = dayMap.get(selectedCalDate) || [];
    elements.calDetail.innerHTML = `
      <div class="card-header-inline">
        <div>
          <h3 class="section-title">${t('calDayAgendaTitle', { date: selectedCalDate })}</h3>
          <span class="muted-text">${t('calDayCount', { count: selectedItems.length })}</span>
        </div>
        <button id="btn-cal-add-day" class="btn btn-primary btn-xs">${t('calAddOnDay')}</button>
      </div>
      <div class="ddl-items-list">
        ${
          selectedItems.length === 0
            ? `<p class="muted-text">${t('calNoAgenda')}</p>`
            : selectedItems.map((item) => renderDdlItemHtml(item, courseMap)).join('')
        }
      </div>
    `;

    document.getElementById('btn-cal-add-day').addEventListener('click', () => {
      openDdlModal(null, { defaultDate: `${selectedCalDate}T23:59` });
    });
    bindDdlItemEvents(elements.calDetail);
  }

  function openDdlModal(ddlId, preset = {}) {
    const state = AppStore.getState();
    const ddl = ddlId ? state.ddls.find((d) => d.id === ddlId) : null;

    // Populate course dropdown
    const courseOpts = [`<option value="">${t('noSpecificCourse')}</option>`];
    state.courses.forEach((c) => {
      courseOpts.push(`<option value="${escapeHtml(c.id)}">${escapeHtml(c.name)}</option>`);
    });
    elements.course.innerHTML = courseOpts.join('');

    elements.tagsPicker.querySelectorAll('[data-tag-key]').forEach((span) => {
      span.textContent = tTag(span.dataset.tagKey);
    });

    const tagCheckboxes = [...elements.tagsPicker.querySelectorAll('input[type="checkbox"]')];

    if (ddl) {
      elements.modalTitle.textContent = t('modalDdlEditTitle');
      elements.id.value = ddl.id;
      elements.title.value = ddl.title || '';
      elements.course.value = ddl.courseId || '';
      elements.due.value = ddl.dueDate || offsetDateTime(1, 23, 59);
      elements.note.value = ddl.note || '';
      tagCheckboxes.forEach((cb) => {
        cb.checked = (ddl.tags || []).includes(cb.value);
      });
      elements.btnDelete.hidden = false;
    } else {
      elements.modalTitle.textContent = t('modalDdlAddTitle');
      elements.id.value = '';
      elements.title.value = '';
      elements.course.value = preset.courseId || '';
      elements.due.value = preset.defaultDate || offsetDateTime(3, 23, 59);
      elements.note.value = '';
      tagCheckboxes.forEach((cb) => {
        cb.checked = cb.value === '個人作業';
      });
      elements.btnDelete.hidden = true;
    }

    openModal('ddl-modal');
    elements.title.focus();
  }

  function handleSaveDdl(e) {
    e.preventDefault();
    const id = elements.id.value;
    const tags = [...elements.tagsPicker.querySelectorAll('input[type="checkbox"]:checked')].map((cb) => cb.value);

    const payload = {
      title: elements.title.value.trim(),
      courseId: elements.course.value,
      dueDate: elements.due.value,
      tags,
      note: elements.note.value.trim()
    };

    if (!payload.title || !payload.dueDate) return;

    AppStore.update((s) => {
      if (id) {
        const idx = s.ddls.findIndex((d) => d.id === id);
        if (idx !== -1) {
          s.ddls[idx] = { ...s.ddls[idx], ...payload };
        }
      } else {
        s.ddls.push({
          id: uid('ddl'),
          ...payload,
          completed: false
        });
      }
    });

    closeModal('ddl-modal');
    showToast(id ? t('toastDdlUpdated') : t('toastDdlAdded'));
  }

  function handleDeleteDdl() {
    const id = elements.id.value;
    if (!id) return;
    AppStore.update((s) => {
      s.ddls = s.ddls.filter((d) => d.id !== id);
    });
    closeModal('ddl-modal');
    showToast(t('toastDdlDeleted'));
  }

  function getDdlLiveSummary(state, now = new Date()) {
    const pending = state.ddls.filter((d) => !d.completed).sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate));
    const urgentCount = pending.filter((d) => {
      const bucket = classifyUrgency(d, now);
      return bucket === 'today' || bucket === 'week';
    }).length;

    if (pending.length === 0) {
      return {
        urgentCount: 0,
        main: t('ddlNoneMain'),
        sub: state.ddls.length > 0 ? t('ddlAllDoneSub') : t('ddlEmptySub')
      };
    }

    const next = pending[0];
    const badge = formatCountdownBadge(next, now);
    return {
      urgentCount,
      main: t('ddlLiveMain', { urgent: urgentCount, pending: pending.length }),
      sub: t('ddlLiveSub', { title: next.title, badge: badge.text })
    };
  }

  function render() {
    const state = AppStore.getState();
    syncCourseFilterOptions(state.courses);
    renderProgress(state.ddls);
    if (viewMode === 'board') {
      renderBoard();
    } else {
      renderCalendar();
    }
  }

  return {
    init() {
      cacheDom();
      bindEvents();
      render();
    },
    render,
    openDdlModal,
    getDdlLiveSummary
  };
})();
