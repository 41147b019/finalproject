// ==================== GLOBAL MODAL HELPERS ====================
function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) modal.hidden = false;
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) modal.hidden = true;
}

// ==================== APP CONTROLLER ====================
(() => {
  window.TimetableModule = TimetableModule;
  window.DdlModule = DdlModule;
  window.GpaModule = GpaModule;

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme || 'light');
    const icon = document.getElementById('theme-icon');
    if (icon) icon.textContent = theme === 'dark' ? '☀️' : '🌙';
  }

  function renderLiveBanner() {
    const state = AppStore.getState();

    // 1. Next Class Radar
    const nextClass = TimetableModule.getNextClassStatus(state.courses);
    document.getElementById('live-next-class').textContent = nextClass.main;
    document.getElementById('live-next-meta').textContent = nextClass.sub;

    // 2. Urgent DDL Summary
    const ddlSummary = DdlModule.getDdlLiveSummary(state);
    document.getElementById('live-ddl-summary').textContent = ddlSummary.main;
    document.getElementById('live-ddl-meta').textContent = ddlSummary.sub;

    const badge = document.getElementById('tab-ddl-badge');
    if (badge) {
      badge.hidden = ddlSummary.urgentCount === 0;
      badge.textContent = String(ddlSummary.urgentCount);
    }

    // 3. GPA & Credit Summary
    const gpaSummary = GpaModule.getGpaLiveSummary(state);
    document.getElementById('live-gpa-summary').textContent = gpaSummary.main;
    document.getElementById('live-gpa-meta').textContent = gpaSummary.sub;
  }

  function switchTab(tabName) {
    document.querySelectorAll('.tab-btn').forEach((btn) => {
      const active = btn.dataset.tab === tabName;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    document.querySelectorAll('.tab-panel').forEach((panel) => {
      const active = panel.id === `panel-${tabName}`;
      panel.classList.toggle('active', active);
      panel.hidden = !active;
    });
  }

  function bindGlobalEvents() {
    // Tabs
    document.querySelectorAll('.tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    // Modal close buttons & backdrop click
    document.querySelectorAll('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', () => closeModal(btn.dataset.closeModal));
    });

    document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) backdrop.hidden = true;
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        document.querySelectorAll('.modal-backdrop').forEach((m) => (m.hidden = true));
      }
    });

    // Language toggle (top-left)
    document.getElementById('btn-lang-toggle').addEventListener('click', () => {
      AppStore.update((s) => {
        s.lang = s.lang === 'en' ? 'zh' : 'en';
      });
      showToast(t('toastLangSwitched'));
    });

    // Theme toggle
    document.getElementById('btn-theme-toggle').addEventListener('click', () => {
      AppStore.update((s) => {
        s.theme = s.theme === 'dark' ? 'light' : 'dark';
      });
    });

    // Demo Data
    document.getElementById('btn-load-demo').addEventListener('click', () => {
      if (!confirm(t('confirmLoadDemo'))) return;
      AppStore.loadDemo();
      showToast(t('toastLoadDemo'));
    });

    // Export JSON
    document.getElementById('btn-export-json').addEventListener('click', () => {
      const dataStr = JSON.stringify(AppStore.getState(), null, 2);
      const blob = new Blob([dataStr], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `campusflow-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast(t('toastExport'));
    });

    // Import JSON
    document.getElementById('input-import-json').addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          AppStore.replaceState(parsed);
          showToast(t('toastImportOk'));
        } catch {
          showToast(t('toastImportFail'));
        }
      };
      reader.readAsText(file);
      e.target.value = '';
    });

    // Reset Data
    document.getElementById('btn-reset-data').addEventListener('click', () => {
      if (!confirm(t('confirmReset'))) return;
      AppStore.clearAll();
      showToast(t('toastReset'));
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    applyTheme(AppStore.getState().theme);
    applyStaticTranslations();
    TimetableModule.init();
    DdlModule.init();
    GpaModule.init();
    bindGlobalEvents();
    renderLiveBanner();

    AppStore.subscribe((state) => {
      applyTheme(state.theme);
      applyStaticTranslations();
      TimetableModule.render();
      DdlModule.render();
      GpaModule.render();
      renderLiveBanner();
    });

    // Keep live countdown fresh every 30 seconds
    setInterval(renderLiveBanner, 30000);
  });
})();
