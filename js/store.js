// ==================== CONSTANTS & DEFINITIONS ====================
const STORAGE_KEY = 'campusflow_state_v4';
const LEGACY_STORAGE_KEYS = ['campusflow_state_v3', 'campusflow_state_v2', 'campusflow_state_v1'];

const PERIODS = [
  { num: 1, label: '第 1 節', start: '08:10', end: '09:00' },
  { num: 2, label: '第 2 節', start: '09:10', end: '10:00' },
  { num: 3, label: '第 3 節', start: '10:10', end: '11:00' },
  { num: 4, label: '第 4 節', start: '11:10', end: '12:00' },
  { num: 5, label: '第 5 節', start: '12:10', end: '13:00' },
  { num: 6, label: '第 6 節', start: '13:10', end: '14:00' },
  { num: 7, label: '第 7 節', start: '14:10', end: '15:00' },
  { num: 8, label: '第 8 節', start: '15:10', end: '16:00' },
  { num: 9, label: '第 9 節', start: '16:10', end: '17:00' },
  { num: 10, label: '第 10 節', start: '17:10', end: '18:00' },
  { num: 11, label: '第 11 節', start: '18:10', end: '19:00' }
];

const WEEKDAYS = [
  { day: 1, short: '週一', full: '星期一' },
  { day: 2, short: '週二', full: '星期二' },
  { day: 3, short: '週三', full: '星期三' },
  { day: 4, short: '週四', full: '星期四' },
  { day: 5, short: '週五', full: '星期五' },
  { day: 6, short: '週六', full: '星期六' }
];

const COURSE_COLORS = [
  '#dbeafe', // sky blue
  '#e0e7ff', // indigo
  '#dcfce7', // emerald
  '#fef3c7', // amber
  '#fce7f3', // pink
  '#ede9fe', // violet
  '#ffedd5', // orange
  '#cffafe'  // cyan
];

const GRADE_TABLES = {
  '4.5': [
    { grade: 'A+', gp: 4.5, minScore: 90, label: '90–100' },
    { grade: 'A', gp: 4.0, minScore: 85, label: '85–89' },
    { grade: 'A-', gp: 3.7, minScore: 80, label: '80–84' },
    { grade: 'B+', gp: 3.3, minScore: 77, label: '77–79' },
    { grade: 'B', gp: 3.0, minScore: 73, label: '73–76' },
    { grade: 'B-', gp: 2.7, minScore: 70, label: '70–72' },
    { grade: 'C+', gp: 2.5, minScore: 67, label: '67–69' },
    { grade: 'C', gp: 2.3, minScore: 63, label: '63–66' },
    { grade: 'C-', gp: 2.0, minScore: 60, label: '60–62' },
    { grade: 'D', gp: 1.0, minScore: 50, label: '50–59' },
    { grade: 'E', gp: 0.0, minScore: 0, label: '0–49' }
  ],
  '4.3': [
    { grade: 'A+', gp: 4.3, minScore: 90, label: '90–100' },
    { grade: 'A', gp: 4.0, minScore: 85, label: '85–89' },
    { grade: 'A-', gp: 3.7, minScore: 80, label: '80–84' },
    { grade: 'B+', gp: 3.3, minScore: 77, label: '77–79' },
    { grade: 'B', gp: 3.0, minScore: 73, label: '73–76' },
    { grade: 'B-', gp: 2.7, minScore: 70, label: '70–72' },
    { grade: 'C+', gp: 2.3, minScore: 67, label: '67–69' },
    { grade: 'C', gp: 2.0, minScore: 63, label: '63–66' },
    { grade: 'C-', gp: 1.7, minScore: 60, label: '60–62' },
    { grade: 'D', gp: 1.0, minScore: 50, label: '50–59' },
    { grade: 'F', gp: 0.0, minScore: 0, label: '0–49' }
  ],
  '4.0': [
    { grade: 'A+', gp: 4.0, minScore: 90, label: '90–100' },
    { grade: 'A', gp: 4.0, minScore: 85, label: '85–89' },
    { grade: 'A-', gp: 3.7, minScore: 80, label: '80–84' },
    { grade: 'B+', gp: 3.3, minScore: 77, label: '77–79' },
    { grade: 'B', gp: 3.0, minScore: 73, label: '73–76' },
    { grade: 'B-', gp: 2.7, minScore: 70, label: '70–72' },
    { grade: 'C+', gp: 2.3, minScore: 67, label: '67–69' },
    { grade: 'C', gp: 2.0, minScore: 63, label: '63–66' },
    { grade: 'C-', gp: 1.7, minScore: 60, label: '60–62' },
    { grade: 'D', gp: 1.0, minScore: 50, label: '50–59' },
    { grade: 'F', gp: 0.0, minScore: 0, label: '0–49' }
  ]
};

// ==================== DATE & UTILITY HELPERS ====================
function uid(prefix = 'id') {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatLocalDateTimeInput(date) {
  const pad = (n) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

function offsetDateTime(daysOffset, hour = 23, minute = 59) {
  const d = new Date();
  d.setDate(d.getDate() + daysOffset);
  d.setHours(hour, minute, 0, 0);
  return formatLocalDateTimeInput(d);
}

function showToast(message) {
  const container = document.getElementById('toast-container');
  if (!container) return;
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = message;
  container.appendChild(el);
  setTimeout(() => {
    el.remove();
  }, 2600);
}

// ==================== DEMO & EMPTY DATA ====================
function createEmptyState() {
  return {
    theme: 'light',
    lang: 'zh',
    showSaturday: false,
    courses: [],
    ddls: [],
    gpaScale: '4.5',
    prior: {
      gpa: 3.65,
      requiredCredits: 0,
      electiveCredits: 0,
      generalCredits: 0
    },
    gradTargets: {
      total: 128,
      required: 60,
      elective: 40,
      general: 28
    },
    simCourses: []
  };
}

function createDemoState(currentTheme = 'light', currentLang = 'zh') {
  const cDm = 'c_dm';
  const cAi = 'c_ai';
  const cCsr = 'c_csr';
  const cCalc = 'c_calc';
  const cAml = 'c_aml';
  const cProgLab = 'c_proglab';
  const cAstro = 'c_astro';
  const cDs = 'c_ds';
  const cProj = 'c_proj';

  return {
    theme: currentTheme,
    lang: currentLang,
    showSaturday: false,
    courses: [
      {
        id: cDm,
        name: '離散數學',
        professor: '',
        category: '必修',
        credits: 3,
        building: '理工二館',
        room: 'A437',
        color: '#cffafe',
        slots: [{ day: 1, startPeriod: 3, endPeriod: 5 }],
        grading: '期中考 30% / 期末考 40% / 作業與小考 30%',
        notes: '週一 10:10–13:00 上課（115-1 學期）。',
        estimatedGrade: 'A',
        estimatedScore: 86
      },
      {
        id: cAi,
        name: '人工智慧概論AA',
        professor: '',
        category: '選修',
        credits: 3,
        building: '理工二館',
        room: 'E403',
        color: '#dbeafe',
        slots: [{ day: 1, startPeriod: 6, endPeriod: 8 }],
        grading: '期末專題 40% / 期中測驗 30% / 課堂實作 30%',
        notes: '週一 13:10–16:00，記得預習機器學習基礎章節。',
        estimatedGrade: 'A',
        estimatedScore: 88
      },
      {
        id: cCsr,
        name: '企業社會責任',
        professor: '',
        category: '通識',
        credits: 3,
        building: '洄瀾學院',
        room: 'C102',
        color: '#e0e7ff',
        slots: [{ day: 2, startPeriod: 2, endPeriod: 4 }],
        grading: '分組個案報告 40% / 期末心得 30% / 課堂討論 30%',
        notes: '週二 09:10–12:00 於洄瀾學院 C102。',
        estimatedGrade: 'A+',
        estimatedScore: 91
      },
      {
        id: cCalc,
        name: '微積分(一)AB',
        professor: '',
        category: '必修',
        credits: 3,
        building: '理工二館',
        room: 'A337',
        color: '#cffafe',
        slots: [
          { day: 2, startPeriod: 6, endPeriod: 7 },
          { day: 3, startPeriod: 10, endPeriod: 10 }
        ],
        grading: '期中會考 35% / 期末會考 40% / 小考與作業 25%',
        notes: '週二 13:10–15:00、週三 17:10–18:00。',
        estimatedGrade: 'B+',
        estimatedScore: 78
      },
      {
        id: cAml,
        name: '金融科技與洗錢防制',
        professor: '',
        category: '通識',
        credits: 3,
        building: '人社二館',
        room: '第六講堂',
        color: '#dcfce7',
        slots: [{ day: 3, startPeriod: 2, endPeriod: 4 }],
        grading: '期末報告 40% / 期中測驗 30% / 出席與討論 30%',
        notes: '上課地點：人社二館 第六講堂（週三 09:10–12:00）。',
        estimatedGrade: 'A',
        estimatedScore: 87
      },
      {
        id: cProgLab,
        name: '程式設計實驗(一)Aa',
        professor: '',
        category: '必修',
        credits: 1,
        building: '理工二館',
        room: 'B305',
        color: '#dbeafe',
        slots: [{ day: 3, startPeriod: 7, endPeriod: 9 }],
        grading: '每週上機練習 50% / 期中期末上機考 50%',
        notes: '週三 14:10–17:00 於理工二館 B305 電腦教室。',
        estimatedGrade: 'A+',
        estimatedScore: 94
      },
      {
        id: cAstro,
        name: '天文學',
        professor: '',
        category: '通識',
        credits: 3,
        building: '環境學院',
        room: 'A136',
        color: '#e0e7ff',
        slots: [{ day: 4, startPeriod: 2, endPeriod: 4 }],
        grading: '期中考 35% / 期末考 35% / 觀測作業與出席 30%',
        notes: '週四 09:10–12:00 於環境學院 A136。',
        estimatedGrade: 'A',
        estimatedScore: 85
      },
      {
        id: cDs,
        name: '資料結構AA',
        professor: '',
        category: '必修',
        credits: 3,
        building: '理工二館',
        room: 'A337',
        color: '#dcfce7',
        slots: [{ day: 4, startPeriod: 7, endPeriod: 9 }],
        grading: '程式作業 35% / 期中考 30% / 期末考 35%',
        notes: '週四 14:10–17:00，重點複習 Tree、Graph 與 Sorting。',
        estimatedGrade: 'A-',
        estimatedScore: 83
      },
      {
        id: cProj,
        name: '研究與實作專題(二)',
        professor: '',
        category: '必修',
        credits: 2,
        building: '洄瀾學院',
        room: 'B106',
        color: '#dbeafe',
        slots: [{ day: 5, startPeriod: 6, endPeriod: 8 }],
        grading: '期末專題展示 60% / 進度報告 40%',
        notes: '週五 13:10–16:00 於洄瀾學院 B106。',
        estimatedGrade: 'A+',
        estimatedScore: 95
      }
    ],
    ddls: [
      {
        id: 'ddl_1',
        title: '人工智慧概論期末報告',
        courseId: cAi,
        dueDate: '2026-12-14T23:59',
        tags: ['分組報告', '需上台'],
        note: '12/14 截止（理工二館 E403）。',
        completed: false
      },
      {
        id: 'ddl_2',
        title: '企業社會責任期末報告',
        courseId: cCsr,
        dueDate: '2026-12-22T23:59',
        tags: ['分組報告', '需上台'],
        note: '12/22 截止（洄瀾學院 C102）。',
        completed: false
      },
      {
        id: 'ddl_3',
        title: '資料結構期末考',
        courseId: cDs,
        dueDate: '2026-12-24T14:10',
        tags: ['期末考試'],
        note: '12/24 考試（理工二館 A337）。',
        completed: false
      },
      {
        id: 'ddl_4',
        title: '離散數學期末考',
        courseId: cDm,
        dueDate: '2026-12-28T10:10',
        tags: ['期末考試'],
        note: '12/28 考試（理工二館 A437）。',
        completed: false
      },
      {
        id: 'ddl_5',
        title: '金融科技與洗錢防制期末考',
        courseId: cAml,
        dueDate: '2026-12-30T09:10',
        tags: ['期末考試'],
        note: '12/30 考試（人社二館 第六講堂）。',
        completed: false
      }
    ],
    gpaScale: '4.5',
    prior: {
      gpa: 3.72,
      requiredCredits: 32,
      electiveCredits: 18,
      generalCredits: 12
    },
    gradTargets: {
      total: 128,
      required: 60,
      elective: 40,
      general: 28
    },
    simCourses: []
  };
}

// ==================== STORE MANAGEMENT ====================
const AppStore = (() => {
  let state = loadState();
  const listeners = new Set();

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        let theme = 'light';
        let lang = 'zh';
        for (const legacyKey of LEGACY_STORAGE_KEYS) {
          const legacyRaw = localStorage.getItem(legacyKey);
          if (legacyRaw) {
            try {
              const legacy = JSON.parse(legacyRaw);
              if (legacy.theme) theme = legacy.theme;
              if (legacy.lang) lang = legacy.lang;
              break;
            } catch {
              // ignore legacy parse error
            }
          }
        }
        const demo = createDemoState(theme, lang);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(demo));
        return demo;
      }
      const parsed = JSON.parse(raw);
      return normalizeState(parsed);
    } catch {
      return createDemoState('light', 'zh');
    }
  }

  function normalizeState(raw) {
    const base = createEmptyState();
    return {
      ...base,
      ...raw,
      prior: { ...base.prior, ...(raw.prior || {}) },
      gradTargets: { ...base.gradTargets, ...(raw.gradTargets || {}) },
      courses: Array.isArray(raw.courses) ? raw.courses : [],
      ddls: Array.isArray(raw.ddls) ? raw.ddls : [],
      simCourses: Array.isArray(raw.simCourses) ? raw.simCourses : []
    };
  }

  function persist() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      showToast('儲存失敗：瀏覽器空間不足');
    }
  }

  function notify() {
    listeners.forEach((fn) => fn(state));
  }

  return {
    getState() {
      return state;
    },
    subscribe(fn) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
    update(mutator) {
      mutator(state);
      persist();
      notify();
    },
    replaceState(nextState) {
      state = normalizeState(nextState);
      persist();
      notify();
    },
    loadDemo() {
      state = createDemoState(state.theme, state.lang || 'zh');
      persist();
      notify();
    },
    clearAll() {
      const keepTheme = state.theme;
      const keepLang = state.lang || 'zh';
      state = createEmptyState();
      state.theme = keepTheme;
      state.lang = keepLang;
      persist();
      notify();
    }
  };
})();
