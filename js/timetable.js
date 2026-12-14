// ==================== TIMETABLE & CLASSROOM MODULE ====================
const TimetableModule = (() => {
  let searchQuery = '';
  let selectedBuilding = 'all';
  let selectedColor = COURSE_COLORS[0];

  const elements = {};

  function cacheDom() {
    elements.table = document.getElementById('timetable-table');
    elements.searchInput = document.getElementById('timetable-search');
    elements.toggleSat = document.getElementById('toggle-saturday');
    elements.roomChips = document.getElementById('quick-room-chips');
    elements.courseCards = document.getElementById('course-cards-list');
    elements.courseCountLabel = document.getElementById('course-count-label');
    elements.btnAddCourse = document.getElementById('btn-add-course');

    // Course modal
    elements.modal = document.getElementById('course-modal');
    elements.modalTitle = document.getElementById('course-modal-title');
    elements.form = document.getElementById('course-form');
    elements.id = document.getElementById('course-id');
    elements.name = document.getElementById('course-name');
    elements.prof = document.getElementById('course-prof');
    elements.category = document.getElementById('course-category');
    elements.credits = document.getElementById('course-credits');
    elements.building = document.getElementById('course-building');
    elements.room = document.getElementById('course-room');
    elements.colorPicker = document.getElementById('course-color-picker');
    elements.slotsList = document.getElementById('course-slots-list');
    elements.btnAddSlot = document.getElementById('btn-add-slot');
    elements.grading = document.getElementById('course-grading');
    elements.notes = document.getElementById('course-notes');
    elements.btnDelete = document.getElementById('btn-delete-course');
    elements.btnQuickDdl = document.getElementById('btn-course-quick-ddl');
  }

  function bindEvents() {
    elements.searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value.trim().toLowerCase();
      render();
    });

    elements.toggleSat.addEventListener('change', (e) => {
      AppStore.update((s) => {
        s.showSaturday = e.target.checked;
      });
    });

    elements.btnAddCourse.addEventListener('click', () => openCourseModal(null));
    elements.btnAddSlot.addEventListener('click', () => appendSlotRow({ day: 1, startPeriod: 1, endPeriod: 2 }));

    elements.form.addEventListener('submit', handleSaveCourse);
    elements.btnDelete.addEventListener('click', handleDeleteCourse);
    elements.btnQuickDdl.addEventListener('click', () => {
      const courseId = elements.id.value;
      closeModal('course-modal');
      if (window.DdlModule) {
        window.DdlModule.openDdlModal(null, { courseId });
      }
    });
  }

  function matchesFilter(course) {
    const buildingMatch = selectedBuilding === 'all' || (course.building || '未填大樓') === selectedBuilding;
    if (!buildingMatch) return false;
    if (!searchQuery) return true;
    const haystack = [
      course.name,
      course.professor,
      course.building,
      course.room,
      course.category,
      course.notes
    ]
      .filter(Boolean)
      .join(' ')
      .toLowerCase();
    return haystack.includes(searchQuery);
  }

  function isFilterActive() {
    return searchQuery.length > 0 || selectedBuilding !== 'all';
  }

  function renderBuildingChips(courses) {
    const buildings = [...new Set(courses.map((c) => (c.building || '').trim()).filter(Boolean))];
    if (selectedBuilding !== 'all' && !buildings.includes(selectedBuilding)) {
      selectedBuilding = 'all';
    }

    const chips = [
      `<button class="room-chip ${selectedBuilding === 'all' ? 'active' : ''}" data-building="all">${t('allBuildings')} (${courses.length})</button>`
    ];

    buildings.forEach((b) => {
      const count = courses.filter((c) => (c.building || '').trim() === b).length;
      chips.push(
        `<button class="room-chip ${selectedBuilding === b ? 'active' : ''}" data-building="${escapeHtml(b)}">📍 ${escapeHtml(b)} (${count})</button>`
      );
    });

    elements.roomChips.innerHTML = chips.join('');
    elements.roomChips.querySelectorAll('.room-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedBuilding = btn.dataset.building;
        render();
      });
    });
  }

  function renderGrid(state) {
    const days = state.showSaturday ? WEEKDAYS : WEEKDAYS.slice(0, 5);
    const jsDay = new Date().getDay(); // 0=Sun..6=Sat
    const todayDayNum = jsDay === 0 ? -1 : jsDay;

    // Build lookup map: `${day}-${period}` -> { course, span, isStart }
    const cellMap = new Map();
    const occupied = new Set();

    state.courses.forEach((course) => {
      (course.slots || []).forEach((slot) => {
        const start = Math.max(1, Math.min(PERIODS.length, Number(slot.startPeriod)));
        const end = Math.max(start, Math.min(PERIODS.length, Number(slot.endPeriod)));
        const keyStart = `${slot.day}-${start}`;
        if (occupied.has(keyStart)) return; // avoid broken rowspan on conflict
        const span = end - start + 1;
        let canSpan = true;
        for (let p = start; p <= end; p++) {
          if (occupied.has(`${slot.day}-${p}`)) {
            canSpan = false;
            break;
          }
        }
        const actualSpan = canSpan ? span : 1;
        for (let p = start; p < start + actualSpan; p++) {
          occupied.add(`${slot.day}-${p}`);
        }
        cellMap.set(keyStart, { course, span: actualSpan });
      });
    });

    let thead = `<thead><tr><th class="period-col">${t('periodColHeader')}</th>`;
    days.forEach((d) => {
      const isToday = d.day === todayDayNum;
      thead += `<th class="${isToday ? 'today-col' : ''}">${formatWeekday(d.day)}${isToday ? t('todayTag') : ''}</th>`;
    });
    thead += `</tr></thead>`;

    const filtering = isFilterActive();
    const skipCells = new Set();
    let tbody = '<tbody>';

    PERIODS.forEach((period) => {
      tbody += `<tr>`;
      tbody += `<td class="period-cell"><span class="period-num">${formatPeriodLabel(period.num)}</span><span class="period-time">${period.start}–${period.end}</span></td>`;

      days.forEach((d) => {
        const key = `${d.day}-${period.num}`;
        if (skipCells.has(key)) return;

        const entry = cellMap.get(key);
        if (entry) {
          for (let p = period.num + 1; p < period.num + entry.span; p++) {
            skipCells.add(`${d.day}-${p}`);
          }
          const c = entry.course;
          const matched = matchesFilter(c);
          const blockClass = filtering ? (matched ? 'highlighted' : 'dimmed') : '';
          const roomLabel = [c.building, c.room].filter(Boolean).join(' ') || t('roomUnfilled');

          tbody += `
            <td class="slot-cell" rowspan="${entry.span}">
              <div class="course-block ${blockClass}" style="background:${escapeHtml(c.color || COURSE_COLORS[0])}" data-course-id="${escapeHtml(c.id)}">
                <div class="cb-title">${escapeHtml(c.name)}</div>
                <div class="cb-meta">
                  <span class="cb-room">📍 ${escapeHtml(roomLabel)}</span>
                  <span>${escapeHtml(c.professor || '')}</span>
                </div>
              </div>
            </td>
          `;
        } else {
          tbody += `<td class="slot-cell empty-slot" data-day="${d.day}" data-period="${period.num}" title="${escapeHtml(t('emptySlotTitle'))}"></td>`;
        }
      });

      tbody += `</tr>`;
    });

    tbody += '</tbody>';
    elements.table.innerHTML = thead + tbody;

    elements.table.querySelectorAll('.course-block').forEach((el) => {
      el.addEventListener('click', () => openCourseModal(el.dataset.courseId));
    });

    elements.table.querySelectorAll('.empty-slot').forEach((el) => {
      el.addEventListener('click', () => {
        openCourseModal(null, {
          day: Number(el.dataset.day),
          startPeriod: Number(el.dataset.period),
          endPeriod: Number(el.dataset.period)
        });
      });
    });
  }

  function renderCourseCards(courses) {
    const filtered = courses.filter(matchesFilter);
    const totalCredits = courses.reduce((sum, c) => sum + (Number(c.credits) || 0), 0);
    elements.courseCountLabel.textContent = t('courseCountSummary', { count: courses.length, credits: totalCredits });

    if (filtered.length === 0) {
      elements.courseCards.innerHTML = `
        <div class="card" style="grid-column: 1 / -1; text-align:center;">
          <p class="muted-text">${courses.length === 0 ? t('emptyCoursesMsg') : t('noMatchingCourses')}</p>
        </div>`;
      return;
    }

    elements.courseCards.innerHTML = filtered
      .map((c) => {
        const roomStr = [c.building, c.room].filter(Boolean).join(' ') || t('roomUnfilledLong');
        const slotSummary = (c.slots || [])
          .map((s) => {
            const wd = formatWeekday(Number(s.day));
            return s.startPeriod === s.endPeriod
              ? `${wd} ${formatPeriodLabel(s.startPeriod)}`
              : `${wd} ${formatPeriodLabel(s.startPeriod)}–${s.endPeriod}`;
          })
          .join(' / ');

        return `
          <article class="course-summary-card" data-course-id="${escapeHtml(c.id)}">
            <div class="cs-top">
              <div class="cs-title-row">
                <span class="color-dot" style="background:${escapeHtml(c.color || COURSE_COLORS[0])}; border: 1px solid rgba(0,0,0,0.18);"></span>
                <span class="cs-name">${escapeHtml(c.name)}</span>
              </div>
              <span class="badge-pill">${escapeHtml(tCategory(c.category))} · ${Number(c.credits) || 0} ${t('barUnit')}</span>
            </div>
            <div class="cs-info">📍 ${escapeHtml(roomStr)} ｜ 👨‍🏫 ${escapeHtml(c.professor || t('profUnfilled'))}</div>
            <div class="cs-info">🕒 ${escapeHtml(slotSummary || t('slotsUnset'))}</div>
            ${c.grading ? `<div class="cs-info">📊 ${escapeHtml(c.grading)}</div>` : ''}
            ${c.notes ? `<div class="cs-note-preview">📝 ${escapeHtml(c.notes)}</div>` : ''}
          </article>
        `;
      })
      .join('');

    elements.courseCards.querySelectorAll('.course-summary-card').forEach((card) => {
      card.addEventListener('click', () => openCourseModal(card.dataset.courseId));
    });
  }

  function renderColorPicker(activeColor) {
    selectedColor = activeColor || COURSE_COLORS[0];
    elements.colorPicker.innerHTML = COURSE_COLORS.map(
      (color) =>
        `<button type="button" class="color-swatch ${color === selectedColor ? 'selected' : ''}" style="background:${color}" data-color="${color}" aria-label="選擇顏色"></button>`
    ).join('');
    elements.colorPicker.querySelectorAll('.color-swatch').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedColor = btn.dataset.color;
        renderColorPicker(selectedColor);
      });
    });
  }

  function appendSlotRow(slot = { day: 1, startPeriod: 1, endPeriod: 2 }) {
    const row = document.createElement('div');
    row.className = 'slot-row';
    const dayOpts = WEEKDAYS.map(
      (w) => `<option value="${w.day}" ${Number(slot.day) === w.day ? 'selected' : ''}>${formatWeekday(w.day)}</option>`
    ).join('');
    const startOpts = PERIODS.map(
      (p) => `<option value="${p.num}" ${Number(slot.startPeriod) === p.num ? 'selected' : ''}>${formatPeriodLabel(p.num)} (${p.start})</option>`
    ).join('');
    const endOpts = PERIODS.map(
      (p) => `<option value="${p.num}" ${Number(slot.endPeriod) === p.num ? 'selected' : ''}>${t('toLabel')} ${formatPeriodLabel(p.num)} (${p.end})</option>`
    ).join('');

    row.innerHTML = `
      <select class="select-input slot-day">${dayOpts}</select>
      <select class="select-input slot-start">${startOpts}</select>
      <select class="select-input slot-end">${endOpts}</select>
      <button type="button" class="btn btn-ghost btn-xs btn-remove-slot" title="Remove">✕</button>
    `;

    row.querySelector('.btn-remove-slot').addEventListener('click', () => {
      if (elements.slotsList.children.length <= 1) {
        showToast(t('toastMinSlot'));
        return;
      }
      row.remove();
    });

    elements.slotsList.appendChild(row);
  }

  function openCourseModal(courseId, defaultSlot = null) {
    const state = AppStore.getState();
    const course = courseId ? state.courses.find((c) => c.id === courseId) : null;

    elements.slotsList.innerHTML = '';
    [...elements.category.options].forEach((opt) => {
      opt.textContent = tCategory(opt.value);
    });

    if (course) {
      elements.modalTitle.textContent = t('modalCourseEditTitle');
      elements.id.value = course.id;
      elements.name.value = course.name || '';
      elements.prof.value = course.professor || '';
      elements.category.value = course.category || '必修';
      elements.credits.value = course.credits ?? 3;
      elements.building.value = course.building || '';
      elements.room.value = course.room || '';
      elements.grading.value = course.grading || '';
      elements.notes.value = course.notes || '';
      renderColorPicker(course.color || COURSE_COLORS[0]);
      (course.slots && course.slots.length ? course.slots : [{ day: 1, startPeriod: 1, endPeriod: 2 }]).forEach(appendSlotRow);
      elements.btnDelete.hidden = false;
      elements.btnQuickDdl.hidden = false;
    } else {
      elements.modalTitle.textContent = t('modalCourseAddTitle');
      elements.id.value = '';
      elements.name.value = '';
      elements.prof.value = '';
      elements.category.value = '必修';
      elements.credits.value = 3;
      elements.building.value = '';
      elements.room.value = '';
      elements.grading.value = '';
      elements.notes.value = '';
      renderColorPicker(COURSE_COLORS[state.courses.length % COURSE_COLORS.length]);
      appendSlotRow(defaultSlot || { day: 1, startPeriod: 1, endPeriod: 2 });
      elements.btnDelete.hidden = true;
      elements.btnQuickDdl.hidden = true;
    }

    openModal('course-modal');
    elements.name.focus();
  }

  function handleSaveCourse(e) {
    e.preventDefault();
    const id = elements.id.value;
    const slots = [...elements.slotsList.querySelectorAll('.slot-row')].map((row) => {
      const day = Number(row.querySelector('.slot-day').value);
      const startPeriod = Number(row.querySelector('.slot-start').value);
      const endPeriodRaw = Number(row.querySelector('.slot-end').value);
      return { day, startPeriod, endPeriod: Math.max(startPeriod, endPeriodRaw) };
    });

    const payload = {
      name: elements.name.value.trim(),
      professor: elements.prof.value.trim(),
      category: elements.category.value,
      credits: Math.max(0, Number(elements.credits.value) || 0),
      building: elements.building.value.trim(),
      room: elements.room.value.trim(),
      color: selectedColor,
      slots,
      grading: elements.grading.value.trim(),
      notes: elements.notes.value.trim()
    };

    if (!payload.name) return;

    AppStore.update((s) => {
      if (id) {
        const idx = s.courses.findIndex((c) => c.id === id);
        if (idx !== -1) {
          s.courses[idx] = { ...s.courses[idx], ...payload };
        }
      } else {
        s.courses.push({
          id: uid('c'),
          ...payload,
          estimatedGrade: 'A',
          estimatedScore: 85
        });
      }
    });

    closeModal('course-modal');
    showToast(id ? t('toastCourseUpdated') : t('toastCourseAdded'));
  }

  function handleDeleteCourse() {
    const id = elements.id.value;
    if (!id) return;
    if (!confirm(t('confirmDeleteCourse'))) return;

    AppStore.update((s) => {
      s.courses = s.courses.filter((c) => c.id !== id);
      s.ddls.forEach((d) => {
        if (d.courseId === id) d.courseId = '';
      });
    });

    closeModal('course-modal');
    showToast(t('toastCourseDeleted'));
  }

  // ==================== NEXT CLASS RADAR ====================
  function parseTodayTime(hhmm, baseDate) {
    const [h, m] = hhmm.split(':').map(Number);
    const d = new Date(baseDate);
    d.setHours(h, m, 0, 0);
    return d;
  }

  function formatDuration(ms) {
    const totalMin = Math.max(1, Math.round(ms / 60000));
    const days = Math.floor(totalMin / 1440);
    const hours = Math.floor((totalMin % 1440) / 60);
    const mins = totalMin % 60;
    if (days > 0) return t('durDaysHours', { d: days, h: hours });
    if (hours > 0) return t('durHoursMins', { h: hours, m: mins });
    return t('durMins', { m: mins });
  }

  function getNextClassStatus(courses, now = new Date()) {
    if (!courses || courses.length === 0) {
      return {
        main: t('noCoursesMain'),
        sub: t('noCoursesSub')
      };
    }

    const occurrences = [];
    for (let offset = 0; offset < 7; offset++) {
      const targetDate = new Date(now);
      targetDate.setDate(now.getDate() + offset);
      const jsDay = targetDate.getDay();
      const dayNum = jsDay === 0 ? 7 : jsDay;

      courses.forEach((course) => {
        (course.slots || []).forEach((slot) => {
          if (Number(slot.day) !== dayNum) return;
          const pStart = PERIODS.find((p) => p.num === Number(slot.startPeriod));
          const pEnd = PERIODS.find((p) => p.num === Number(slot.endPeriod));
          if (!pStart || !pEnd) return;
          const startAt = parseTodayTime(pStart.start, targetDate);
          const endAt = parseTodayTime(pEnd.end, targetDate);
          occurrences.push({ course, startAt, endAt, dayNum, pStart });
        });
      });
    }

    if (occurrences.length === 0) {
      return {
        main: t('noSlotsMain'),
        sub: t('noSlotsSub')
      };
    }

    occurrences.sort((a, b) => a.startAt - b.startAt);

    const ongoing = occurrences.find((o) => now >= o.startAt && now <= o.endAt);
    const upcoming = occurrences.find((o) => o.startAt > now);

    if (ongoing) {
      const roomStr = [ongoing.course.building, ongoing.course.room].filter(Boolean).join(' ') || t('roomUnfilled');
      const nextHint = upcoming
        ? t('nextHintPrefix', {
            name: upcoming.course.name,
            room: [upcoming.course.building, upcoming.course.room].filter(Boolean).join(' ') || t('roomUnfilled')
          })
        : t('noMoreAfter');
      return {
        main: t('ongoingMain', { name: ongoing.course.name, room: roomStr }),
        sub: t('ongoingSub', { duration: formatDuration(ongoing.endAt - now), nextHint })
      };
    }

    if (upcoming) {
      const roomStr = [upcoming.course.building, upcoming.course.room].filter(Boolean).join(' ') || t('roomUnfilled');
      const isToday = upcoming.startAt.toDateString() === now.toDateString();
      const dayLabel = formatWeekday(upcoming.dayNum);
      return {
        main: isToday
          ? t('nextTodayMain', { duration: formatDuration(upcoming.startAt - now) })
          : t('nextFutureMain', { day: dayLabel, time: upcoming.pStart.start }),
        sub: t('nextDestSub', {
          room: roomStr,
          name: upcoming.course.name,
          prof: upcoming.course.professor ? ` (${upcoming.course.professor})` : ''
        })
      };
    }

    return {
      main: t('weekDoneMain'),
      sub: t('weekDoneSub')
    };
  }

  function render() {
    const state = AppStore.getState();
    elements.toggleSat.checked = Boolean(state.showSaturday);
    renderBuildingChips(state.courses);
    renderGrid(state);
    renderCourseCards(state.courses);
  }

  return {
    init() {
      cacheDom();
      bindEvents();
      render();
    },
    render,
    openCourseModal,
    getNextClassStatus
  };
})();
