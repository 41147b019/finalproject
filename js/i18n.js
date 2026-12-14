// ==================== BILINGUAL I18N (ZH / EN) ====================
const I18N_DICT = {
  zh: {
    appTitle: 'CampusFlow',
    appSubtitle: '課表・DDL 行事曆・學分與 GPA 整合助手',
    btnDemo: '載入範例資料',
    btnDemoTitle: '載入預設大學生範例資料，方便展示與體驗',
    btnExport: '匯出備份',
    btnExportTitle: '匯出資料為 JSON 備份',
    btnImport: '匯入備份',
    btnImportTitle: '從 JSON 檔案還原資料',
    btnReset: '清空資料',
    btnResetTitle: '清空目前所有資料',
    btnThemeTitle: '切換深色／淺色模式',
    langSwitchLabel: '切換語言',

    liveRadarBadge: '即時課堂雷達',
    liveDdlLabel: '急迫 DDL 提醒',
    liveGpaLabel: '本學期學分 ＆ 預估 GPA',

    tabTimetable: '互動式課表 ＆ 教室查詢',
    tabDdl: 'DDL 看板 ＆ 行事曆',
    tabGpa: '學分門檻 ＆ GPA 試算',

    searchPlaceholder: '快速查詢課名、教室大樓（如：資電館）、教授...',
    showSaturday: '顯示週六',
    btnAddCourse: '＋ 新增課程',
    courseListTitle: '本學期修課清單（點擊可記筆記／查看評分標準）',
    periodColHeader: '節次 / 時間',
    allBuildings: '全部大樓',
    todayTag: '・今日',
    emptySlotTitle: '點擊此格快速新增課程',
    roomUnfilled: '教室未填',
    roomUnfilledLong: '未填寫教室',
    profUnfilled: '未填教師',
    slotsUnset: '尚未設定時段',
    emptyCoursesMsg: '目前課表還是空的，點擊右上角「＋ 新增課程」或空白課表格子即可開始建立！',
    noMatchingCourses: '沒有符合篩選條件的課程。',
    courseCountSummary: '共 {count} 門課・合計 {credits} 學分',

    ddlBoardBtn: '📋 緊急程度看板',
    ddlCalBtn: '🗓️ 月曆檢視',
    allCoursesFilter: '全部課程',
    noCourseFilter: '未指定課程',
    allTagsFilter: '全部標籤',
    btnAddDdl: '＋ 新增 DDL',
    ddlProgressTitle: '任務完成總進度',
    ddlProgressDone: '{done} / {total} 已完成',
    calPrevMonth: '‹ 上個月',
    calNextMonth: '下個月 ›',
    calToday: '回到今天',
    calDayAgendaTitle: '{date} 行程',
    calDayCount: '共 {count} 項 DDL',
    calAddOnDay: '＋ 這天新增',
    calNoAgenda: '這一天沒有排定的作業或考試。',
    calMoreItems: '+{count} 項',
    emptyDdlsMsg: '目前沒有任何作業或考試 DDL，點擊「＋ 新增 DDL」開始追蹤進度！',
    noMatchingDdls: '沒有符合篩選條件的 DDL 項目。',

    groupToday: '今天到期 ＆ 已逾期',
    groupWeek: '本週到期（7 天內）',
    groupMonth: '本月到期（30 天內）',
    groupLater: '下個月之後',
    groupDone: '已完成',

    statusDone: '已完成',
    statusUnset: '未設日期',
    overdueDays: '已逾期 {n} 天',
    overdueHours: '已逾期 {n} 小時',
    underOneHour: '不到 1 小時',
    leftHours: '剩 {n} 小時',
    leftDays: '剩 {n} 天',
    markDoneAria: '標記完成',
    btnEdit: '編輯',

    gpaTitle: '學期 ＆ 累積 GPA 即時試算',
    gpaSubtitle: '自動同步課表學分，調整預估等第即時看結果',
    gpaScaleLabel: '計分制：',
    gpaScale45: '4.5 制（A+ = 4.5）',
    gpaScale43: '4.3 制（A+ = 4.3）',
    gpaScale40: '4.0 制（A+/A = 4.0）',
    metricTermGpa: '本學期預估 GPA',
    metricTermCredits: '採計 {credits} 學分',
    metricCumGpa: '預估總累積 GPA',
    metricCumCredits: '含歷年 {credits} 學分',
    metricGradProgress: '畢業總學分進度',
    gradReached: '已達畢業門檻 🎉',
    gradGap: '尚缺 {gap} 學分',

    gradSettingsTitle: '歷年成績與畢業門檻設定',
    gradSettingsSubtitle: '可依各系規定調整',
    labelPriorGpa: '歷年累積 GPA',
    labelTargetTotal: '畢業總學分門檻',
    labelPriorReq: '已修完「必修」學分',
    labelTargetReq: '「必修」畢業門檻',
    labelPriorElec: '已修完「選修」學分',
    labelTargetElec: '「選修」畢業門檻',
    labelPriorGen: '已修完「通識」學分',
    labelTargetGen: '「通識」畢業門檻',

    creditBarsTitle: '分類學分進度與差額統計（已修 ＋ 本學期修讀中）',
    catTotal: '畢業總學分',
    catReq: '必修學分',
    catElec: '選修學分',
    catGen: '通識學分',
    barUnit: '學分',
    barBreakdown: '已修 {prior} ＋ 本學期 {term}',
    barReached: '✅ 已達門檻',
    barGap: '尚缺 {gap} 學分',

    simTableTitle: '本學期各科預估成績試算表',
    simTableSubtitle: '可直接輸入百分制分數（自動換算等第）或選擇等第；設定為「不計入」可排除通過/不通過課程',
    btnAddSimCourse: '＋ 新增試算假設課程',
    thCourse: '課程名稱',
    thCategory: '類別',
    thCredits: '學分',
    thScore: '預估分數 (0–100)',
    thGrade: '預估等第',
    thGp: '積點 (GP)',
    thAction: '操作',
    emptySimTable: '尚無課程可試算。請至「互動式課表」新增課程，或點擊右上角「＋ 新增試算假設課程」。',
    scorePlaceholder: '分數',
    gradeNotCounted: '不計入 (P/F)',
    btnRemove: '移除',
    syncedFromTimetable: '課表同步',
    gradeRefSummary: '查看等第與百分制／積點換算對照表',

    footerText: 'CampusFlow — 資料儲存在本機瀏覽器 localStorage，支援離線使用與 GitHub Pages 靜態部署。',

    // Modals
    modalCourseEditTitle: '編輯課程與筆記',
    modalCourseAddTitle: '新增課程',
    labelCourseName: '課程名稱 *',
    phCourseName: '例如：資料結構與演算法',
    labelCourseProf: '授課教授',
    phCourseProf: '例如：陳明志 教授',
    labelCourseCat: '學分類別',
    labelCourseCredits: '學分數 *',
    labelCourseBuilding: '教學大樓',
    phCourseBuilding: '例如：資電館',
    labelCourseRoom: '教室編號',
    phCourseRoom: '例如：302',
    labelCourseColor: '課程代表色',
    labelCourseSlots: '上課時段 *',
    btnAddSlot: '＋ 增加時段',
    labelCourseGrading: '評分標準',
    phCourseGrading: '例如：期中考 30% / 期末考 35% / 作業 25% / 出席 10%',
    labelCourseNotes: '課程筆記 ＆ 重要提醒',
    phCourseNotes: '記錄老師規定的點名方式、參考書目、期中重點...',
    btnDeleteCourse: '刪除課程',
    btnQuickDdl: '＋ 新增此課 DDL',
    btnCancel: '取消',
    btnSaveCourse: '儲存課程',

    modalDdlEditTitle: '編輯作業／考試 DDL',
    modalDdlAddTitle: '新增作業／考試 DDL',
    labelDdlTitle: '任務標題 *',
    phDdlTitle: '例如：期末專題簡報繳交',
    labelDdlCourse: '所屬課程',
    noSpecificCourse: '（不指定特定課程）',
    labelDdlDue: '截止日期與時間 *',
    labelDdlTags: '提醒標籤（可複選）',
    labelDdlNote: '備註／繳交方式',
    phDdlNote: '例如：上傳 PDF 到數位學習平台，組長負責統整',
    btnDeleteDdl: '刪除 DDL',
    btnSaveDdl: '儲存 DDL',

    // Categories & Tags
    categories: { '必修': '必修', '選修': '選修', '通識': '通識', '其他': '其他' },
    tags: {
      '個人作業': '個人作業',
      '分組報告': '分組報告',
      '需上台': '需上台',
      '期中考試': '期中考試',
      '期末考試': '期末考試',
      '小考': '小考'
    },

    // Live radar & dynamic strings
    noCoursesMain: '尚未建立任何課程',
    noCoursesSub: '點擊「互動式課表」新增課程，即可啟動下一堂課倒數',
    noSlotsMain: '課程尚未設定上課時段',
    noSlotsSub: '編輯課程並加入星期與節次，即可計算下堂課時間',
    ongoingMain: '正在上課：{name}（{room}）',
    ongoingSub: '距離下課還有 {duration} ｜ {nextHint}',
    nextHintPrefix: '下一堂：{name}（{room}）',
    noMoreAfter: '之後無排定課程',
    nextTodayMain: '距離下一堂課還有 {duration}',
    nextFutureMain: '今日無後續課程｜下一堂在 {day} {time}',
    nextDestSub: '前往「{room}」上 {name}{prof}',
    weekDoneMain: '本週課程皆已完成',
    weekDoneSub: '好好休息，順便檢查一下 DDL 看板有沒有快到期的作業！',

    durDaysHours: '{d} 天 {h} 小時',
    durHoursMins: '{h} 小時 {m} 分鐘',
    durMins: '{m} 分鐘',

    ddlNoneMain: '目前無待辦 DDL 🎉',
    ddlAllDoneSub: '所有任務都已完成！',
    ddlEmptySub: '可點擊「DDL 看板」新增作業或考試提醒',
    ddlLiveMain: '{urgent} 項近期急迫｜共 {pending} 項未完成',
    ddlLiveSub: '最近一筆：{title}（{badge}）',

    gpaLiveMain: '{termGpa} GPA｜已累積 {earned} / {target} 學分',
    gpaLiveSub: '預估總累積 GPA {cumGpa}（{scale} 制）・距離畢業{gapText}',
    gpaLiveReached: '已達標 🎉',
    gpaLiveGap: '尚缺 {gap} 學分',

    // Confirms & Toasts
    confirmLoadDemo: '載入範例資料將會覆蓋目前的課表與 DDL，確定要載入嗎？',
    toastLoadDemo: '已載入大學生範例資料！',
    toastExport: '已匯出 JSON 備份檔',
    toastImportOk: '已成功匯入備份資料',
    toastImportFail: '匯入失敗：JSON 格式無效',
    confirmReset: '確定要清空所有課表、DDL 與試算設定嗎？此動作無法復原（建議先匯出備份）。',
    toastReset: '已清空所有資料',
    toastMinSlot: '至少需保留一個上課時段',
    toastCourseUpdated: '已更新課程與筆記',
    toastCourseAdded: '已新增課程至課表',
    confirmDeleteCourse: '確定要刪除此課程嗎？（相關 DDL 仍會保留但改為未連結課程）',
    toastCourseDeleted: '已刪除課程',
    toastDdlDone: '太棒了！已完成一項任務',
    toastDdlReopen: '已移回待辦清單',
    toastDdlUpdated: '已更新 DDL',
    toastDdlAdded: '已新增 DDL 到看板',
    toastDdlDeleted: '已刪除 DDL',
    toastSimAdded: '已新增一筆試算假設課程',
    toastLangSwitched: '已切換為繁體中文介面',
    defaultSimCourseName: '試算選修課 {n}',
    unnamedCourse: '未命名課程',
    toLabel: '至'
  },

  en: {
    appTitle: 'CampusFlow',
    appSubtitle: 'Timetable · DDL Calendar · Credits & GPA Hub',
    btnDemo: 'Load Demo',
    btnDemoTitle: 'Load sample college dataset for preview',
    btnExport: 'Export JSON',
    btnExportTitle: 'Export data as a JSON backup',
    btnImport: 'Import JSON',
    btnImportTitle: 'Restore data from a JSON file',
    btnReset: 'Reset',
    btnResetTitle: 'Clear all current data',
    btnThemeTitle: 'Toggle light / dark theme',
    langSwitchLabel: 'Switch language',

    liveRadarBadge: 'Live Class Radar',
    liveDdlLabel: 'Urgent DDL Alert',
    liveGpaLabel: 'Term Credits & Est. GPA',

    tabTimetable: 'Timetable & Rooms',
    tabDdl: 'DDL Board & Calendar',
    tabGpa: 'Credits & GPA Calc',

    searchPlaceholder: 'Search course, building (e.g. 資電館), or professor...',
    showSaturday: 'Show Saturday',
    btnAddCourse: '+ Add Course',
    courseListTitle: 'Enrolled Courses (Click to edit notes & grading rubric)',
    periodColHeader: 'Period / Time',
    allBuildings: 'All Buildings',
    todayTag: ' · Today',
    emptySlotTitle: 'Click to add a course in this slot',
    roomUnfilled: 'Room TBD',
    roomUnfilledLong: 'Room not set',
    profUnfilled: 'Instructor TBD',
    slotsUnset: 'No time slots set',
    emptyCoursesMsg: 'Your timetable is empty. Click "+ Add Course" or any empty grid cell to get started!',
    noMatchingCourses: 'No courses match your filter.',
    courseCountSummary: '{count} courses · {credits} credits total',

    ddlBoardBtn: '📋 Urgency Board',
    ddlCalBtn: '🗓️ Calendar View',
    allCoursesFilter: 'All Courses',
    noCourseFilter: 'No Course Linked',
    allTagsFilter: 'All Tags',
    btnAddDdl: '+ Add DDL',
    ddlProgressTitle: 'Overall Task Progress',
    ddlProgressDone: '{done} / {total} completed',
    calPrevMonth: '‹ Prev',
    calNextMonth: 'Next ›',
    calToday: 'Today',
    calDayAgendaTitle: 'Schedule for {date}',
    calDayCount: '{count} DDL item(s)',
    calAddOnDay: '+ Add on this day',
    calNoAgenda: 'No assignments or exams scheduled on this day.',
    calMoreItems: '+{count} more',
    emptyDdlsMsg: 'No assignments or exams yet. Click "+ Add DDL" to start tracking deadlines!',
    noMatchingDdls: 'No DDL items match your filter.',

    groupToday: 'Due Today & Overdue',
    groupWeek: 'Due This Week (7 Days)',
    groupMonth: 'Due This Month (30 Days)',
    groupLater: 'Later',
    groupDone: 'Completed',

    statusDone: 'Done',
    statusUnset: 'No date',
    overdueDays: '{n}d overdue',
    overdueHours: '{n}h overdue',
    underOneHour: '< 1h left',
    leftHours: '{n}h left',
    leftDays: '{n}d left',
    markDoneAria: 'Mark completed',
    btnEdit: 'Edit',

    gpaTitle: 'Term & Cumulative GPA Simulator',
    gpaSubtitle: 'Auto-synced with timetable credits; adjust grades for live projection',
    gpaScaleLabel: 'Scale:',
    gpaScale45: '4.5 Scale (A+ = 4.5)',
    gpaScale43: '4.3 Scale (A+ = 4.3)',
    gpaScale40: '4.0 Scale (A+/A = 4.0)',
    metricTermGpa: 'Est. Term GPA',
    metricTermCredits: '{credits} graded credits',
    metricCumGpa: 'Est. Cumulative GPA',
    metricCumCredits: 'Incl. {credits} prior credits',
    metricGradProgress: 'Graduation Progress',
    gradReached: 'Target reached 🎉',
    gradGap: '{gap} credits remaining',

    gradSettingsTitle: 'Prior Credits & Graduation Targets',
    gradSettingsSubtitle: 'Customize for your major requirements',
    labelPriorGpa: 'Prior Cumulative GPA',
    labelTargetTotal: 'Total Graduation Target',
    labelPriorReq: 'Completed Required Credits',
    labelTargetReq: 'Required Target',
    labelPriorElec: 'Completed Elective Credits',
    labelTargetElec: 'Elective Target',
    labelPriorGen: 'Completed General Ed Credits',
    labelTargetGen: 'General Ed Target',

    creditBarsTitle: 'Credit Breakdown & Gap (Completed + In Progress)',
    catTotal: 'Total Credits',
    catReq: 'Required',
    catElec: 'Elective',
    catGen: 'General Ed',
    barUnit: 'cr',
    barBreakdown: 'Prior {prior} + Term {term}',
    barReached: '✅ Completed',
    barGap: '{gap} cr left',

    simTableTitle: 'Semester Grade Simulator',
    simTableSubtitle: 'Enter a 0–100 score (auto-maps to letter grade) or pick a grade; choose "Not Counted" for Pass/Fail courses',
    btnAddSimCourse: '+ Add Hypothetical Course',
    thCourse: 'Course',
    thCategory: 'Category',
    thCredits: 'Credits',
    thScore: 'Est. Score (0–100)',
    thGrade: 'Est. Grade',
    thGp: 'Grade Point',
    thAction: 'Action',
    emptySimTable: 'No courses to simulate yet. Add courses in Timetable or click "+ Add Hypothetical Course".',
    scorePlaceholder: 'Score',
    gradeNotCounted: 'Not Counted (P/F)',
    btnRemove: 'Remove',
    syncedFromTimetable: 'From Timetable',
    gradeRefSummary: 'View Letter Grade / Score / Point Conversion Table',

    footerText: 'CampusFlow — Stored locally in browser localStorage. Ready for offline use & GitHub Pages.',

    modalCourseEditTitle: 'Edit Course & Notes',
    modalCourseAddTitle: 'Add Course',
    labelCourseName: 'Course Name *',
    phCourseName: 'e.g., Data Structures & Algorithms',
    labelCourseProf: 'Instructor',
    phCourseProf: 'e.g., Prof. Ming-Chih Chen',
    labelCourseCat: 'Category',
    labelCourseCredits: 'Credits *',
    labelCourseBuilding: 'Building',
    phCourseBuilding: 'e.g., EECS Building',
    labelCourseRoom: 'Room',
    phCourseRoom: 'e.g., 302',
    labelCourseColor: 'Course Color',
    labelCourseSlots: 'Class Time Slots *',
    btnAddSlot: '+ Add Slot',
    labelCourseGrading: 'Grading Policy',
    phCourseGrading: 'e.g., Midterm 30% / Final 35% / Homework 25% / Participation 10%',
    labelCourseNotes: 'Course Notes & Reminders',
    phCourseNotes: 'Attendance rules, textbooks, exam hints...',
    btnDeleteCourse: 'Delete Course',
    btnQuickDdl: '+ Add DDL for Course',
    btnCancel: 'Cancel',
    btnSaveCourse: 'Save Course',

    modalDdlEditTitle: 'Edit Assignment / Exam DDL',
    modalDdlAddTitle: 'Add Assignment / Exam DDL',
    labelDdlTitle: 'Task Title *',
    phDdlTitle: 'e.g., Final Project Slides Submission',
    labelDdlCourse: 'Course',
    noSpecificCourse: '(No specific course)',
    labelDdlDue: 'Due Date & Time *',
    labelDdlTags: 'Reminder Tags (Multi-select)',
    labelDdlNote: 'Notes / Submission Info',
    phDdlNote: 'e.g., Upload PDF to LMS; team lead submits.',
    btnDeleteDdl: 'Delete DDL',
    btnSaveDdl: 'Save DDL',

    categories: { '必修': 'Required', '選修': 'Elective', '通識': 'General Ed', '其他': 'Other' },
    tags: {
      '個人作業': 'Assignment',
      '分組報告': 'Group Project',
      '需上台': 'Presentation',
      '期中考試': 'Midterm',
      '期末考試': 'Final Exam',
      '小考': 'Quiz'
    },

    noCoursesMain: 'No courses added yet',
    noCoursesSub: 'Add courses in Timetable to start the live next-class countdown',
    noSlotsMain: 'No time slots configured',
    noSlotsSub: 'Edit your courses to add weekdays and periods',
    ongoingMain: 'In Class Now: {name} ({room})',
    ongoingSub: '{duration} until class ends · {nextHint}',
    nextHintPrefix: 'Next: {name} ({room})',
    noMoreAfter: 'No more classes scheduled',
    nextTodayMain: 'Next class in {duration}',
    nextFutureMain: 'Done for today · Next class: {day} {time}',
    nextDestSub: 'Go to "{room}" for {name}{prof}',
    weekDoneMain: 'All classes this week completed',
    weekDoneSub: 'Take a break and check your DDL board for upcoming deadlines!',

    durDaysHours: '{d}d {h}h',
    durHoursMins: '{h}h {m}m',
    durMins: '{m}m',

    ddlNoneMain: 'No pending DDLs 🎉',
    ddlAllDoneSub: 'All tasks are completed!',
    ddlEmptySub: 'Open "DDL Board" to track assignments and exams',
    ddlLiveMain: '{urgent} urgent soon · {pending} pending',
    ddlLiveSub: 'Next up: {title} ({badge})',

    gpaLiveMain: '{termGpa} GPA · {earned} / {target} credits',
    gpaLiveSub: 'Est. Cum. GPA {cumGpa} ({scale} scale) · {gapText}',
    gpaLiveReached: 'Target reached 🎉',
    gpaLiveGap: '{gap} cr left',

    confirmLoadDemo: 'Loading demo data will overwrite your current timetable and DDLs. Continue?',
    toastLoadDemo: 'Loaded sample student dataset!',
    toastExport: 'Exported JSON backup',
    toastImportOk: 'Backup imported successfully',
    toastImportFail: 'Import failed: invalid JSON format',
    confirmReset: 'Clear all courses, DDLs, and GPA settings? This cannot be undone.',
    toastReset: 'All data cleared',
    toastMinSlot: 'At least one time slot is required',
    toastCourseUpdated: 'Course & notes updated',
    toastCourseAdded: 'Course added to timetable',
    confirmDeleteCourse: 'Delete this course? Linked DDLs will remain as unlinked tasks.',
    toastCourseDeleted: 'Course deleted',
    toastDdlDone: 'Nice! Marked task as completed',
    toastDdlReopen: 'Moved task back to pending',
    toastDdlUpdated: 'DDL updated',
    toastDdlAdded: 'DDL added to board',
    toastDdlDeleted: 'DDL deleted',
    toastSimAdded: 'Added hypothetical course',
    toastLangSwitched: 'Switched to English interface',
    defaultSimCourseName: 'Hypothetical Elective {n}',
    unnamedCourse: 'Untitled Course',
    toLabel: 'to'
  }
};

function getLang() {
  if (typeof AppStore !== 'undefined') {
    return AppStore.getState().lang || 'zh';
  }
  return 'zh';
}

function t(key, vars = {}) {
  const lang = getLang();
  const dict = I18N_DICT[lang] || I18N_DICT.zh;
  let str = dict[key] ?? I18N_DICT.zh[key] ?? key;
  Object.entries(vars).forEach(([k, v]) => {
    str = str.replaceAll(`{${k}}`, String(v));
  });
  return str;
}

function tCategory(cat) {
  const lang = getLang();
  return I18N_DICT[lang]?.categories?.[cat] || cat;
}

function tTag(tag) {
  const lang = getLang();
  return I18N_DICT[lang]?.tags?.[tag] || tag;
}

function formatWeekday(dayNum) {
  const lang = getLang();
  const mapZh = { 1: '週一', 2: '週二', 3: '週三', 4: '週四', 5: '週五', 6: '週六', 7: '週日' };
  const mapEn = { 1: 'Mon', 2: 'Tue', 3: 'Wed', 4: 'Thu', 5: 'Fri', 6: 'Sat', 7: 'Sun' };
  return (lang === 'en' ? mapEn : mapZh)[dayNum] || '';
}

function formatPeriodLabel(num) {
  return getLang() === 'en' ? `P${num}` : `第 ${num} 節`;
}

function formatMonthTitle(year, monthIndex) {
  if (getLang() === 'en') {
    const names = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return `${names[monthIndex]} ${year}`;
  }
  return `${year} 年 ${monthIndex + 1} 月`;
}

function applyStaticTranslations() {
  const lang = getLang();
  document.documentElement.lang = lang === 'en' ? 'en' : 'zh-Hant';

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    el.placeholder = t(el.dataset.i18nPlaceholder);
  });
  document.querySelectorAll('[data-i18n-title]').forEach((el) => {
    el.title = t(el.dataset.i18nTitle);
  });

  // Sync top-left bilingual toggle active state
  const btn = document.getElementById('btn-lang-toggle');
  if (btn) {
    btn.querySelectorAll('[data-lang-opt]').forEach((span) => {
      span.classList.toggle('active', span.dataset.langOpt === lang);
    });
  }
}
