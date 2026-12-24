/* ==========================================================================
   DoseDex — Core Application Module (Shared Layout, Storage, i18n, Theme)
   Fresh Storage Namespace: dosedex_v2_*
   ========================================================================== */

(function () {
  'use strict';

  const STORAGE_KEYS = {
    profile: 'dosedex_v2_profile',
    records: 'dosedex_v2_records',
    reminders: 'dosedex_v2_reminders',
    theme: 'dosedex_v2_theme',
    lang: 'dosedex_v2_lang',
    notified: 'dosedex_v2_notified'
  };

  const STORAGE_PREFIX = 'dosedex_v2_';

  const NAV_PRIMARY = [
    { key: 'home', href: 'index.html', labelKey: 'nav_home' },
    { key: 'register', href: 'register.html', labelKey: 'nav_register' },
    { key: 'dashboard', href: 'dashboard.html', labelKey: 'nav_dashboard' },
    { key: 'vaccinations', href: 'vaccinations.html', labelKey: 'nav_vaccinations' },
    { key: 'centres', href: 'centres.html', labelKey: 'nav_centres' },
    { key: 'tracker', href: 'tracker.html', labelKey: 'nav_tracker' },
    { key: 'reminders', href: 'reminders.html', labelKey: 'nav_reminders' },
    { key: 'statistics', href: 'statistics.html', labelKey: 'nav_statistics' }
  ];

  const NAV_MORE = [
    { key: 'developers', href: 'developers.html', labelKey: 'nav_developers', icon: 'users', color: '#0284C7' },
    { key: 'contact', href: 'contact.html', labelKey: 'nav_contact', icon: 'share', color: '#4F46E5' }
  ];

  const NAV_ALL = [
    { key: 'home', href: 'index.html', labelKey: 'nav_home', icon: 'home', color: '#2563EB' },
    { key: 'register', href: 'register.html', labelKey: 'nav_register', icon: 'user', color: '#4F46E5' },
    { key: 'dashboard', href: 'dashboard.html', labelKey: 'nav_dashboard', icon: 'grid', color: '#7C3AED' },
    { key: 'vaccinations', href: 'vaccinations.html', labelKey: 'nav_vaccinations', icon: 'book', color: '#2563EB' },
    { key: 'centres', href: 'centres.html', labelKey: 'nav_centres', icon: 'pin', color: '#0D9488' },
    { key: 'tracker', href: 'tracker.html', labelKey: 'nav_tracker', icon: 'check', color: '#059669' },
    { key: 'reminders', href: 'reminders.html', labelKey: 'nav_reminders', icon: 'bell', color: '#D97706' },
    { key: 'statistics', href: 'statistics.html', labelKey: 'nav_statistics', icon: 'chart', color: '#E11D48' },
    { key: 'developers', href: 'developers.html', labelKey: 'nav_developers', icon: 'users', color: '#0284C7' },
    { key: 'contact', href: 'contact.html', labelKey: 'nav_contact', icon: 'share', color: '#4F46E5' }
  ];

  function getSvgIcon(name, size = 18) {
    const common = `width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"`;
    const icons = {
      home: `<svg ${common}><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20h14V9.5"/><path d="M9 20v-6h6v6"/></svg>`,
      user: `<svg ${common}><circle cx="12" cy="8" r="4"/><path d="M4 20c0-3.8 3.6-6 8-6s8 2.2 8 6"/></svg>`,
      grid: `<svg ${common}><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>`,
      book: `<svg ${common}><path d="M2 5.5A2.5 2.5 0 0 1 4.5 3H12v17H4.5A2.5 2.5 0 0 0 2 22z"/><path d="M22 5.5A2.5 2.5 0 0 0 19.5 3H12v17h7.5A2.5 2.5 0 0 1 22 22z"/></svg>`,
      pin: `<svg ${common}><path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>`,
      check: `<svg ${common}><path d="M9 11l3 3 8-8"/><path d="M20 12v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h9"/></svg>`,
      bell: `<svg ${common}><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>`,
      chart: `<svg ${common}><path d="M4 20V10"/><path d="M10 20V4"/><path d="M16 20v-7"/><path d="M22 20H2"/></svg>`,
      users: `<svg ${common}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
      share: `<svg ${common}><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.6" y1="13.5" x2="15.4" y2="17.5"/><line x1="15.4" y1="6.5" x2="8.6" y2="10.5"/></svg>`,
      sun: `<svg ${common}><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>`,
      moon: `<svg ${common}><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`,
      chevronDown: `<svg ${common}><path d="m6 9 6 6 6-6"/></svg>`,
      menu: `<svg ${common}><path d="M4 6h16"/><path d="M4 12h16"/><path d="M4 18h16"/></svg>`,
      close: `<svg ${common}><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`,
      shield: `<svg ${common}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>`,
      info: `<svg ${common}><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>`,
      alert: `<svg ${common}><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3z"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>`,
      external: `<svg ${common}><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`
    };
    return icons[name] || icons.info;
  }

  /**
   * DoseDex SVG Logo:
   * Vaccination syringe inside a protective shield
   */
  function getLogoSvg(size = 34) {
    return `
      <svg width="${size}" height="${size}" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="ddShieldGrad" x1="8" y1="4" x2="40" y2="44" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#2563EB"/>
            <stop offset="100%" stop-color="#0D9488"/>
          </linearGradient>
        </defs>
        <!-- Shield -->
        <path d="M24 3L41 9.5V22.5C41 33.2 33.4 41.6 24 45C14.6 41.6 7 33.2 7 22.5V9.5L24 3Z" fill="url(#ddShieldGrad)" stroke="#FFFFFF" stroke-width="2" stroke-linejoin="round"/>
        <!-- Diagonal Syringe -->
        <g transform="rotate(45 24 24)">
          <line x1="24" y1="9" x2="24" y2="14.5" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round"/>
          <line x1="21" y1="14.5" x2="27" y2="14.5" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round"/>
          <rect x="20.2" y="14.5" width="7.6" height="14" rx="1.6" fill="#FFFFFF" stroke="#0F172A" stroke-width="1"/>
          <rect x="21.4" y="21" width="5.2" height="6.2" rx="0.8" fill="#10B981"/>
          <line x1="21" y1="18.2" x2="23.8" y2="18.2" stroke="#2563EB" stroke-width="1.3" stroke-linecap="round"/>
          <line x1="21" y1="21.5" x2="23.8" y2="21.5" stroke="#0F172A" stroke-width="1.1" stroke-linecap="round"/>
          <line x1="18.8" y1="28.5" x2="29.2" y2="28.5" stroke="#FFFFFF" stroke-width="2.3" stroke-linecap="round"/>
          <line x1="24" y1="28.5" x2="24" y2="36.5" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round"/>
          <line x1="24" y1="36.5" x2="24" y2="39" stroke="#E0F2FE" stroke-width="1.6" stroke-linecap="round"/>
        </g>
      </svg>
    `;
  }

  /* ================= Storage Helpers (Fresh Namespace) ================= */
  function readJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function writeJson(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch {
      return false;
    }
  }

  function getProfile() {
    return readJson(STORAGE_KEYS.profile, null);
  }

  function saveProfile(profile) {
    return writeJson(STORAGE_KEYS.profile, profile);
  }

  function getRecords() {
    const list = readJson(STORAGE_KEYS.records, []);
    return Array.isArray(list) ? list : [];
  }

  function saveRecords(records) {
    return writeJson(STORAGE_KEYS.records, records);
  }

  function getReminders() {
    const list = readJson(STORAGE_KEYS.reminders, []);
    return Array.isArray(list) ? list : [];
  }

  function saveReminders(reminders) {
    return writeJson(STORAGE_KEYS.reminders, reminders);
  }

  function clearDoseDexData() {
    try {
      const toRemove = [];
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && k.startsWith(STORAGE_PREFIX)) {
          toRemove.push(k);
        }
      }
      toRemove.forEach((k) => localStorage.removeItem(k));
    } catch {
      // Ignore storage restrictions
    }
    if (window.DoseDexNotifications) {
      window.DoseDexNotifications.clearNotificationHistory();
    }
  }

  /* ================= Language (i18n) ================= */
  function getLang() {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.lang);
      if (saved === 'en' || saved === 'hi' || saved === 'te') return saved;
    } catch {
      // Ignore
    }
    return 'en';
  }

  function t(key) {
    const lang = getLang();
    const dict = window.DoseDexTranslations || {};
    if (dict[lang] && dict[lang][key] !== undefined) return dict[lang][key];
    if (dict.en && dict.en[key] !== undefined) return dict.en[key];
    return key;
  }

  function applyTranslations() {
    const lang = getLang();
    document.documentElement.lang = lang;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key) el.textContent = t(key);
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (key) el.setAttribute('placeholder', t(key));
    });

    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const key = el.getAttribute('data-i18n-aria');
      if (key) el.setAttribute('aria-label', t(key));
    });

    document.querySelectorAll('[data-i18n-alt]').forEach((el) => {
      const key = el.getAttribute('data-i18n-alt');
      if (key) el.setAttribute('alt', t(key));
    });

    const langSelect = document.getElementById('dd-lang-select');
    if (langSelect) langSelect.value = lang;
  }

  function setLang(lang) {
    if (lang !== 'en' && lang !== 'hi' && lang !== 'te') return;
    try {
      localStorage.setItem(STORAGE_KEYS.lang, lang);
    } catch {
      // Ignore
    }
    applyTranslations();
    window.dispatchEvent(new CustomEvent('dosedex:langchange', { detail: { lang } }));
  }

  /* ================= Theme (Light / Dark) ================= */
  function getTheme() {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.theme);
      if (saved === 'dark' || saved === 'light') return saved;
    } catch {
      // Ignore
    }
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light';
  }

  function applyTheme(theme) {
    const isDark = theme === 'dark';
    document.documentElement.classList.toggle('dark', isDark);
    const btn = document.getElementById('dd-theme-toggle');
    if (btn) {
      btn.innerHTML = isDark ? getSvgIcon('sun', 18) : getSvgIcon('moon', 18);
      btn.setAttribute('aria-pressed', String(isDark));
      btn.setAttribute('title', t('theme_toggle_aria'));
    }
  }

  function toggleTheme() {
    const next = document.documentElement.classList.contains('dark') ? 'light' : 'dark';
    try {
      localStorage.setItem(STORAGE_KEYS.theme, next);
    } catch {
      // Ignore
    }
    applyTheme(next);
    window.dispatchEvent(new CustomEvent('dosedex:themechange', { detail: { theme: next } }));
  }

  /* ================= Age Calculation Helper ================= */
  function calculateAgeDetails(dobStr) {
    if (!dobStr) return null;
    const dob = new Date(dobStr + 'T00:00:00');
    if (Number.isNaN(dob.getTime())) return null;
    const now = new Date();
    if (dob > now) return null;

    const totalDays = Math.floor((now - dob) / 86400000);
    let years = now.getFullYear() - dob.getFullYear();
    let months = now.getMonth() - dob.getMonth();
    let days = now.getDate() - dob.getDate();

    if (days < 0) {
      months -= 1;
      const prevMonthEnd = new Date(now.getFullYear(), now.getMonth(), 0);
      days += prevMonthEnd.getDate();
    }
    if (months < 0) {
      years -= 1;
      months += 12;
    }

    return { years, months, days, totalDays };
  }

  function formatAge(dobStr) {
    const age = calculateAgeDetails(dobStr);
    if (!age) return '—';
    if (age.years >= 1) {
      return `${age.years} ${t('dash_years')}${age.months > 0 ? ` ${age.months} ${t('dash_months')}` : ''}`;
    }
    if (age.months >= 1) {
      return `${age.months} ${t('dash_months')} ${age.days} ${t('dash_days')}`;
    }
    return `${age.days} ${t('dash_days')}`;
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  function formatDisplayDate(isoDate) {
    if (!isoDate) return '—';
    const parts = isoDate.split('-').map(Number);
    if (parts.length !== 3) return isoDate;
    const d = new Date(parts[0], parts[1] - 1, parts[2]);
    if (Number.isNaN(d.getTime())) return isoDate;
    const localeMap = { en: 'en-IN', hi: 'hi-IN', te: 'te-IN' };
    try {
      return d.toLocaleDateString(localeMap[getLang()] || 'en-IN', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      });
    } catch {
      return isoDate;
    }
  }

  function generateId(prefix = 'id') {
    return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
  }

  /* ================= Cascading Location Dropdown Binder ================= */
  function bindLocationDropdowns(opts) {
    const {
      stateEl,
      districtEl,
      localityEl,
      manualWrapEl,
      manualInputEl,
      initialState = '',
      initialDistrict = '',
      initialLocality = '',
      initialManual = false
    } = opts;

    const locations = (window.DoseDexData && window.DoseDexData.INDIA_LOCATIONS) || {};
    const states = Object.keys(locations).sort();

    function populateStates() {
      const current = stateEl.value || initialState;
      stateEl.innerHTML = `<option value="">${escapeHtml(t('reg_state_select'))}</option>` +
        states.map((st) => `<option value="${escapeHtml(st)}">${escapeHtml(st)}</option>`).join('');
      if (current && locations[current]) {
        stateEl.value = current;
      }
    }

    function populateDistricts(keepValue = '') {
      const st = stateEl.value;
      if (!st || !locations[st]) {
        districtEl.innerHTML = `<option value="">${escapeHtml(t('reg_district_wait'))}</option>`;
        districtEl.disabled = true;
        populateLocalities('');
        return;
      }
      const districts = Object.keys(locations[st]).sort();
      districtEl.disabled = false;
      districtEl.innerHTML = `<option value="">${escapeHtml(t('reg_district_select'))}</option>` +
        districts.map((dist) => `<option value="${escapeHtml(dist)}">${escapeHtml(dist)}</option>`).join('');
      if (keepValue && locations[st][keepValue]) {
        districtEl.value = keepValue;
      }
    }

    function populateLocalities(keepValue = '', forceManual = false) {
      const st = stateEl.value;
      const dist = districtEl.value;
      if (!st || !dist || !locations[st] || !locations[st][dist]) {
        localityEl.innerHTML = `<option value="">${escapeHtml(t('reg_locality_wait'))}</option>`;
        localityEl.disabled = true;
        if (manualWrapEl) manualWrapEl.classList.add('hidden');
        return;
      }
      const locs = locations[st][dist];
      localityEl.disabled = false;
      localityEl.innerHTML =
        `<option value="">${escapeHtml(t('reg_locality_select'))}</option>` +
        locs.map((loc) => `<option value="${escapeHtml(loc)}">${escapeHtml(loc)}</option>`).join('') +
        `<option value="__manual__">${escapeHtml(t('reg_locality_manual_opt'))}</option>`;

      if (forceManual || (keepValue && !locs.includes(keepValue))) {
        localityEl.value = '__manual__';
        if (manualWrapEl) manualWrapEl.classList.remove('hidden');
        if (manualInputEl && keepValue && keepValue !== '__manual__') {
          manualInputEl.value = keepValue;
        }
      } else if (keepValue && locs.includes(keepValue)) {
        localityEl.value = keepValue;
        if (manualWrapEl) manualWrapEl.classList.add('hidden');
      } else {
        if (manualWrapEl) manualWrapEl.classList.add('hidden');
      }
    }

    populateStates();
    populateDistricts(initialDistrict);
    populateLocalities(initialLocality, initialManual);

    stateEl.addEventListener('change', () => {
      populateDistricts('');
      populateLocalities('');
    });

    districtEl.addEventListener('change', () => {
      populateLocalities('');
    });

    localityEl.addEventListener('change', () => {
      if (!manualWrapEl) return;
      if (localityEl.value === '__manual__') {
        manualWrapEl.classList.remove('hidden');
        if (manualInputEl) manualInputEl.focus();
      } else {
        manualWrapEl.classList.add('hidden');
      }
    });

    window.addEventListener('dosedex:langchange', () => {
      const sv = stateEl.value;
      const dv = districtEl.value;
      const lv = localityEl.value;
      const mv = manualInputEl ? manualInputEl.value : '';
      populateStates();
      if (sv) stateEl.value = sv;
      populateDistricts(dv);
      populateLocalities(lv === '__manual__' ? mv : lv, lv === '__manual__');
    });
  }

  /* ================= Dynamic Vaccine -> Dose Dropdown Binder ================= */
  function bindVaccineDoseDropdowns(vaccineEl, doseEl, initialVaccineId = '', initialDose = '') {
    const data = window.DoseDexData || { NATIONAL_SCHEDULE: [], ADDITIONAL_VACCINES: [] };

    function renderVaccines(keepId = '') {
      const natOpts = data.NATIONAL_SCHEDULE.map(
        (v) => `<option value="${escapeHtml(v.id)}">${escapeHtml(v.name)}</option>`
      ).join('');
      const addOpts = data.ADDITIONAL_VACCINES.map(
        (v) => `<option value="${escapeHtml(v.id)}">${escapeHtml(v.name)}</option>`
      ).join('');

      vaccineEl.innerHTML =
        `<option value="">${escapeHtml(t('tracker_vaccine_select'))}</option>` +
        `<optgroup label="${escapeHtml(t('guide_section_national'))}">${natOpts}</optgroup>` +
        `<optgroup label="${escapeHtml(t('guide_section_additional'))}">${addOpts}</optgroup>`;

      if (keepId) vaccineEl.value = keepId;
    }

    function renderDoses(keepDose = '') {
      const id = vaccineEl.value;
      const found = data.ALL_VACCINES.find((v) => v.id === id);
      if (!found) {
        doseEl.innerHTML = `<option value="">${escapeHtml(t('tracker_dose_wait'))}</option>`;
        doseEl.disabled = true;
        return;
      }
      doseEl.disabled = false;
      doseEl.innerHTML =
        `<option value="">${escapeHtml(t('tracker_dose_select'))}</option>` +
        found.doses.map((d) => `<option value="${escapeHtml(d)}">${escapeHtml(d)}</option>`).join('');
      if (keepDose && found.doses.includes(keepDose)) {
        doseEl.value = keepDose;
      }
    }

    renderVaccines(initialVaccineId);
    renderDoses(initialDose);

    vaccineEl.addEventListener('change', () => renderDoses(''));

    window.addEventListener('dosedex:langchange', () => {
      const vid = vaccineEl.value;
      const dval = doseEl.value;
      renderVaccines(vid);
      renderDoses(dval);
    });

    return {
      setSelection(vaccineId, doseVal) {
        vaccineEl.value = vaccineId || '';
        renderDoses(doseVal || '');
      }
    };
  }

  /* ================= Toast Notifications ================= */
  function ensureToastStack() {
    let stack = document.getElementById('dd-toast-stack');
    if (!stack) {
      stack = document.createElement('div');
      stack.id = 'dd-toast-stack';
      stack.className = 'dd-toast-stack';
      stack.setAttribute('aria-live', 'polite');
      stack.setAttribute('aria-atomic', 'false');
      document.body.appendChild(stack);
    }
    return stack;
  }

  function showToast(message, type = 'info', duration = 4200) {
    const stack = ensureToastStack();
    const toast = document.createElement('div');
    toast.className = `dd-toast dd-toast-${type}`;
    toast.setAttribute('role', type === 'error' ? 'alert' : 'status');

    const iconName = type === 'success' ? 'shield' : type === 'error' || type === 'warning' ? 'alert' : 'info';
    const iconColor =
      type === 'success'
        ? 'var(--dd-success)'
        : type === 'error'
          ? 'var(--dd-danger)'
          : type === 'warning'
            ? 'var(--dd-warning)'
            : 'var(--dd-accent)';

    toast.innerHTML = `
      <span style="color:${iconColor};flex-shrink:0;margin-top:1px;">${getSvgIcon(iconName, 18)}</span>
      <span style="flex:1;line-height:1.45;">${escapeHtml(message)}</span>
      <button type="button" aria-label="${escapeHtml(t('close'))}" style="background:none;border:none;color:var(--dd-text-muted);cursor:pointer;padding:0;display:inline-flex;">${getSvgIcon('close', 16)}</button>
    `;

    const dismiss = () => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(8px)';
      toast.style.transition = 'opacity 180ms ease, transform 180ms ease';
      setTimeout(() => toast.remove(), 200);
    };

    toast.querySelector('button').addEventListener('click', dismiss);
    stack.appendChild(toast);

    if (duration > 0) {
      setTimeout(dismiss, duration);
    }
  }

  /* ================= Global Header & Footer Hydration ================= */
  function getActivePage() {
    const bodyPage = document.body.getAttribute('data-page');
    if (bodyPage) return bodyPage;
    const path = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();
    const map = {
      '': 'home',
      'index.html': 'home',
      'register.html': 'register',
      'dashboard.html': 'dashboard',
      'vaccinations.html': 'vaccinations',
      'centres.html': 'centres',
      'tracker.html': 'tracker',
      'reminders.html': 'reminders',
      'statistics.html': 'statistics',
      'developers.html': 'developers',
      'contact.html': 'contact'
    };
    return map[path] || 'home';
  }

  function renderHeader() {
    const header = document.getElementById('site-header');
    if (!header) return;
    const active = getActivePage();
    const isMoreActive = NAV_MORE.some((item) => item.key === active);

    header.className = 'dd-header';
    header.innerHTML = `
      <a href="#main-content" class="skip-link" data-i18n="skip_to_content">${escapeHtml(t('skip_to_content'))}</a>
      <div class="dd-header-inner">
        <a href="index.html" class="dd-brand" aria-label="DoseDex Home">
          ${getLogoSvg(34)}
          <span class="dd-brand-name">DoseDex</span>
        </a>

        <nav class="dd-desktop-nav" aria-label="Primary navigation">
          ${NAV_PRIMARY.map((item) => `
            <a href="${item.href}" class="dd-nav-link ${active === item.key ? 'active' : ''}" ${active === item.key ? 'aria-current="page"' : ''} data-i18n="${item.labelKey}">${escapeHtml(t(item.labelKey))}</a>
          `).join('')}

          <div class="dd-dropdown" id="dd-more-dropdown">
            <button type="button" class="dd-nav-link ${isMoreActive ? 'active' : ''}" id="dd-more-btn" aria-expanded="false" aria-haspopup="true" aria-controls="dd-more-menu">
              <span data-i18n="more_label">${escapeHtml(t('more_label'))}</span>
              ${getSvgIcon('chevronDown', 15)}
            </button>
            <div class="dd-dropdown-menu" id="dd-more-menu" role="menu">
              ${NAV_MORE.map((item) => `
                <a href="${item.href}" role="menuitem" class="dd-dropdown-item ${active === item.key ? 'active' : ''}" ${active === item.key ? 'aria-current="page"' : ''}>
                  <span style="color:${item.color};display:inline-flex;">${getSvgIcon(item.icon, 16)}</span>
                  <span data-i18n="${item.labelKey}">${escapeHtml(t(item.labelKey))}</span>
                </a>
              `).join('')}
            </div>
          </div>
        </nav>

        <div class="dd-controls">
          <select id="dd-lang-select" class="dd-lang-select" aria-label="${escapeHtml(t('lang_select_aria'))}" data-i18n-aria="lang_select_aria">
            <option value="en">EN</option>
            <option value="hi">हिंदी</option>
            <option value="te">తెలుగు</option>
          </select>

          <button type="button" id="dd-theme-toggle" class="dd-icon-btn" aria-label="${escapeHtml(t('theme_toggle_aria'))}" data-i18n-aria="theme_toggle_aria">
            ${document.documentElement.classList.contains('dark') ? getSvgIcon('sun', 18) : getSvgIcon('moon', 18)}
          </button>

          <button type="button" id="dd-mobile-toggle" class="dd-mobile-toggle" aria-expanded="false" aria-controls="dd-mobile-menu">
            <span id="dd-mobile-icon" style="display:inline-flex;">${getSvgIcon('menu', 18)}</span>
            <span data-i18n="menu_label">${escapeHtml(t('menu_label'))}</span>
          </button>
        </div>
      </div>

      <div id="dd-mobile-menu" class="dd-mobile-menu" hidden>
        <nav class="dd-mobile-panel" aria-label="Mobile navigation">
          <div class="dd-mobile-grid">
            ${NAV_ALL.map((item) => `
              <a href="${item.href}" class="dd-mobile-link ${active === item.key ? 'active' : ''}" ${active === item.key ? 'aria-current="page"' : ''}>
                <span style="color:${item.color};display:inline-flex;">${getSvgIcon(item.icon, 17)}</span>
                <span data-i18n="${item.labelKey}">${escapeHtml(t(item.labelKey))}</span>
              </a>
            `).join('')}
          </div>
        </nav>
      </div>
    `;

    // Language select
    const langSelect = document.getElementById('dd-lang-select');
    langSelect.value = getLang();
    langSelect.addEventListener('change', (e) => setLang(e.target.value));

    // Theme toggle
    const themeBtn = document.getElementById('dd-theme-toggle');
    themeBtn.addEventListener('click', toggleTheme);

    // Desktop More dropdown
    const moreWrap = document.getElementById('dd-more-dropdown');
    const moreBtn = document.getElementById('dd-more-btn');
    const closeMore = () => {
      moreWrap.classList.remove('open');
      moreBtn.setAttribute('aria-expanded', 'false');
    };
    moreBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = !moreWrap.classList.contains('open');
      moreWrap.classList.toggle('open', willOpen);
      moreBtn.setAttribute('aria-expanded', String(willOpen));
    });
    document.addEventListener('click', (e) => {
      if (!moreWrap.contains(e.target)) closeMore();
    });

    // Mobile Menu toggle
    const mobileToggle = document.getElementById('dd-mobile-toggle');
    const mobileMenu = document.getElementById('dd-mobile-menu');
    const mobileIcon = document.getElementById('dd-mobile-icon');

    const closeMobile = () => {
      mobileMenu.classList.remove('open');
      mobileToggle.setAttribute('aria-expanded', 'false');
      mobileIcon.innerHTML = getSvgIcon('menu', 18);
      setTimeout(() => {
        if (!mobileMenu.classList.contains('open')) mobileMenu.hidden = true;
      }, 220);
    };

    const openMobile = () => {
      mobileMenu.hidden = false;
      requestAnimationFrame(() => {
        mobileMenu.classList.add('open');
        mobileToggle.setAttribute('aria-expanded', 'true');
        mobileIcon.innerHTML = getSvgIcon('close', 18);
      });
    };

    mobileToggle.addEventListener('click', () => {
      if (mobileMenu.classList.contains('open')) closeMobile();
      else openMobile();
    });

    mobileMenu.addEventListener('click', (e) => {
      if (e.target === mobileMenu) closeMobile();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeMore();
        if (mobileMenu.classList.contains('open')) closeMobile();
      }
    });
  }

  function renderFooter() {
    const footer = document.getElementById('site-footer');
    if (!footer) return;
    const active = getActivePage();
    footer.className = 'dd-footer';
    footer.innerHTML = `
      <div class="dd-container" style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.75rem;">
        <div style="display:flex;align-items:center;gap:0.65rem;">
          <span class="dd-footer-badge" aria-label="DD">DD</span>
          <span style="font-size:0.95rem;font-weight:800;color:var(--dd-navy);">DoseDex</span>
          <span style="font-size:0.82rem;color:var(--dd-text-muted);" data-i18n="tagline">${escapeHtml(t('tagline'))}</span>
        </div>
        <div style="display:flex;flex-wrap:wrap;align-items:center;gap:1.1rem;">
          <nav aria-label="Footer navigation" style="display:flex;align-items:center;gap:0.9rem;">
            <a href="developers.html" class="dd-footer-link ${active === 'developers' ? 'active' : ''}" data-i18n="nav_developers">${escapeHtml(t('nav_developers'))}</a>
            <a href="contact.html" class="dd-footer-link ${active === 'contact' ? 'active' : ''}" data-i18n="nav_contact">${escapeHtml(t('nav_contact'))}</a>
          </nav>
          <span style="font-size:0.8rem;color:var(--dd-text-muted);" data-i18n="footer_credit">${escapeHtml(t('footer_credit'))}</span>
        </div>
      </div>
    `;
  }

  /* ================= Scroll Reveal Observer ================= */
  function initScrollReveal() {
    const targets = document.querySelectorAll('.dd-reveal');
    if (!targets.length) return;
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      targets.forEach((el) => el.classList.add('in-view'));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );
    targets.forEach((el) => observer.observe(el));
  }

  /* ================= Refined interaction effects ================= */
  function initPolishAnimations() {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return;

    // Reveal meaningful page sections and cards as they enter the viewport.
    const candidates = document.querySelectorAll('main .dd-page-header, main .dd-card, main .dd-slider, main section');
    const unique = Array.from(new Set(candidates));
    unique.forEach((el, index) => {
      if (el.classList.contains('dd-reveal') || el.classList.contains('dd-motion-reveal')) return;
      el.classList.add('dd-motion-reveal');
      el.style.setProperty('--dd-motion-delay', `${Math.min(index % 4, 3) * 75}ms`);
    });

    const revealItems = document.querySelectorAll('.dd-motion-reveal');
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('dd-motion-visible');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.10, rootMargin: '0px 0px -24px 0px' });
      revealItems.forEach((el) => observer.observe(el));
    } else {
      revealItems.forEach((el) => el.classList.add('dd-motion-visible'));
    }

    // Small click ripple on action controls; no dependency or layout changes.
    document.addEventListener('click', (event) => {
      const target = event.target.closest('.dd-btn, .dd-icon-btn, .dd-tab, .dd-slider-arrow');
      if (!target || target.disabled) return;
      const rect = target.getBoundingClientRect();
      const ripple = document.createElement('span');
      ripple.className = 'dd-ripple';
      ripple.style.left = `${event.clientX - rect.left}px`;
      ripple.style.top = `${event.clientY - rect.top}px`;
      target.classList.add('dd-ripple-host');
      target.appendChild(ripple);
      ripple.addEventListener('animationend', () => ripple.remove(), { once: true });
    });
  }

  /* ================= Boot ================= */
  function boot() {
    applyTheme(getTheme());
    renderHeader();
    renderFooter();
    applyTranslations();
    initScrollReveal();
    initPolishAnimations();

    if (window.DoseDexNotifications) {
      window.DoseDexNotifications.startRuntimeChecker();
    }

    window.dispatchEvent(new CustomEvent('dosedex:ready'));
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

  window.DoseDexApp = {
    STORAGE_KEYS,
    getSvgIcon,
    getLogoSvg,
    getProfile,
    saveProfile,
    getRecords,
    saveRecords,
    getReminders,
    saveReminders,
    clearDoseDexData,
    getLang,
    setLang,
    t,
    getTheme,
    toggleTheme,
    calculateAgeDetails,
    formatAge,
    formatDisplayDate,
    escapeHtml,
    generateId,
    bindLocationDropdowns,
    bindVaccineDoseDropdowns,
    showToast,
    applyTranslations
  };
})();
