/* ==========================================================================
   DoseDex — Browser Notifications, Alarm Dialogue Box & Snooze Engine
   ========================================================================== */

(function () {
  'use strict';

  const NOTIFIED_KEY = 'dosedex_v2_notified';
  let checkerTimer = null;
  let activeModalId = null;

  function isSupported() {
    return typeof window !== 'undefined' && 'Notification' in window;
  }

  function isSecureForNotifications() {
    if (typeof window === 'undefined') return false;
    return (
      window.isSecureContext ||
      window.location.protocol === 'https:' ||
      window.location.hostname === 'localhost' ||
      window.location.hostname === '127.0.0.1'
    );
  }

  function getPermissionStatus() {
    if (!isSupported()) return 'unsupported';
    if (!isSecureForNotifications() && Notification.permission === 'default') return 'insecure';
    return Notification.permission;
  }

  async function requestPermission() {
    if (!isSupported()) return 'unsupported';
    if (!isSecureForNotifications()) return 'insecure';
    if (Notification.permission === 'granted') return 'granted';
    if (Notification.permission === 'denied') return 'denied';

    try {
      const result = await new Promise((resolve) => {
        let settled = false;
        const done = (val) => {
          if (!settled) { settled = true; resolve(val); }
        };
        const maybePromise = Notification.requestPermission(done);
        if (maybePromise && typeof maybePromise.then === 'function') {
          maybePromise.then(done).catch(() => done(Notification.permission));
        }
      });

      if (result === 'granted') {
        try {
          new Notification('DoseDex Notifications Enabled', {
            body: 'You will receive vaccination reminder alerts while DoseDex is open.',
            tag: 'dosedex-welcome'
          });
        } catch {
          // Ignore if browser suppresses immediate welcome notification
        }
      }
      return result;
    } catch {
      return getPermissionStatus();
    }
  }

  function getNotifiedMap() {
    try {
      const raw = localStorage.getItem(NOTIFIED_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  function saveNotifiedMap(map) {
    try {
      localStorage.setItem(NOTIFIED_KEY, JSON.stringify(map));
    } catch {
      // Storage quota fallback
    }
  }

  function computeWindowKey(reminder, now) {
    const pad = (n) => String(n).padStart(2, '0');
    if (reminder.snoozeUntil && now.getTime() >= reminder.snoozeUntil) {
      return `${reminder.id}::snooze::${reminder.snoozeUntil}`;
    }
    if (reminder.frequency === 'yearly') {
      return `${reminder.id}::yearly::${now.getFullYear()}`;
    }
    if (reminder.frequency === 'monthly') {
      return `${reminder.id}::monthly::${now.getFullYear()}-${pad(now.getMonth() + 1)}`;
    }
    // 'none' / one-time
    return `${reminder.id}::none::${reminder.date}::${reminder.time}`;
  }

  function isDueNow(reminder, now) {
    if (!reminder || reminder.completed) return false;

    // 1. Check active snooze first
    if (reminder.snoozeUntil) {
      return now.getTime() >= reminder.snoozeUntil;
    }

    if (!reminder.date || !reminder.time) return false;
    const [y, m, d] = reminder.date.split('-').map(Number);
    const [hh, mm] = reminder.time.split(':').map(Number);
    if (!y || !m || !d || Number.isNaN(hh) || Number.isNaN(mm)) return false;

    const scheduled = new Date(y, m - 1, d, hh, mm, 0, 0);
    if (now < scheduled) return false;

    const currentMinutes = now.getHours() * 60 + now.getMinutes();
    const targetMinutes = hh * 60 + mm;
    const timeDiff = currentMinutes - targetMinutes;
    if (timeDiff < 0 || timeDiff > 5) return false;

    if (reminder.frequency === 'yearly') {
      return now.getMonth() === scheduled.getMonth() && now.getDate() === scheduled.getDate();
    }
    if (reminder.frequency === 'monthly') {
      return now.getDate() === scheduled.getDate();
    }
    // 'none' (one-time)
    const diffMs = now.getTime() - scheduled.getTime();
    return diffMs >= 0 && diffMs <= 5 * 60 * 1000;
  }

  function snoozeReminder(reminderId, minutes) {
    const app = window.DoseDexApp;
    if (!app) return;
    const reminders = app.getReminders();
    const idx = reminders.findIndex((r) => r.id === reminderId);
    if (idx === -1) return;

    const targetTime = Date.now() + minutes * 60 * 1000;
    reminders[idx].snoozeUntil = targetTime;
    app.saveReminders(reminders);

    closeAlarmModal();
    const msg = `${app.t('rem_snoozed_msg')} (+${minutes} min)`;
    app.showToast(msg, 'info', 4000);
    window.dispatchEvent(new CustomEvent('dosedex:remindersupdated'));
  }

  function markReminderDoneFromModal(reminderId) {
    const app = window.DoseDexApp;
    if (!app) return;
    const reminders = app.getReminders();
    const idx = reminders.findIndex((r) => r.id === reminderId);
    if (idx === -1) return;

    reminders[idx].completed = true;
    reminders[idx].snoozeUntil = null;
    reminders[idx].completedAt = new Date().toISOString();
    app.saveReminders(reminders);

    closeAlarmModal();
    app.showToast(app.t('rem_done_msg'), 'success', 4000);
    window.dispatchEvent(new CustomEvent('dosedex:remindersupdated'));
  }

  function closeAlarmModal() {
    const existing = document.getElementById('dd-alarm-modal');
    if (existing) existing.remove();
    activeModalId = null;
  }

  function showAlarmModal(reminder) {
    const app = window.DoseDexApp;
    if (!app) return;
    if (activeModalId === reminder.id) return;
    closeAlarmModal();
    activeModalId = reminder.id;

    const esc = app.escapeHtml;
    const freqKey = reminder.frequency === 'yearly'
      ? 'rem_freq_yearly'
      : reminder.frequency === 'monthly'
        ? 'rem_freq_monthly'
        : 'rem_freq_none';

    const backdrop = document.createElement('div');
    backdrop.id = 'dd-alarm-modal';
    backdrop.className = 'dd-modal-backdrop';
    backdrop.setAttribute('role', 'dialog');
    backdrop.setAttribute('aria-modal', 'true');
    backdrop.setAttribute('aria-labelledby', 'dd-alarm-heading');

    backdrop.innerHTML = `
      <div class="dd-modal-card" style="border-top:5px solid #D97706;">
        <div style="display:flex;align-items:center;gap:0.85rem;margin-bottom:1rem;">
          <div class="dd-icon-tile dd-tile-amber">${app.getSvgIcon('bell', 22)}</div>
          <div>
            <h2 id="dd-alarm-heading" style="margin:0;font-size:1.15rem;font-weight:800;color:var(--dd-navy);">${esc(app.t('rem_alarm_title'))}</h2>
            <div style="font-size:0.8rem;color:var(--dd-text-muted);">${esc(app.t(freqKey))}</div>
          </div>
        </div>

        <div style="padding:0.9rem 1rem;border-radius:0.75rem;border:1px solid var(--dd-border);background:var(--dd-bg);margin-bottom:1.1rem;">
          <div style="font-size:1rem;font-weight:700;color:var(--dd-navy);">${esc(reminder.vaccineName)}</div>
          <div style="font-size:0.875rem;color:var(--dd-text-secondary);margin-top:0.2rem;">${esc(reminder.dose)}</div>
          <div style="font-size:0.8rem;color:var(--dd-text-muted);margin-top:0.4rem;">
            ${esc(app.formatDisplayDate(reminder.date))} · ${esc(reminder.time)}
          </div>
        </div>

        <div style="display:grid;grid-template-columns:1fr 1fr;gap:0.55rem;margin-bottom:0.65rem;">
          <button type="button" class="dd-btn dd-btn-secondary dd-btn-sm" id="dd-snooze-5">${esc(app.t('rem_snooze_5'))}</button>
          <button type="button" class="dd-btn dd-btn-secondary dd-btn-sm" id="dd-snooze-10">${esc(app.t('rem_snooze_10'))}</button>
        </div>

        <div style="display:grid;grid-template-columns:1fr 1fr;gap:0.55rem;">
          <button type="button" class="dd-btn dd-btn-success dd-btn-sm" id="dd-alarm-done">${esc(app.t('rem_mark_done'))}</button>
          <button type="button" class="dd-btn dd-btn-primary dd-btn-sm" id="dd-alarm-dismiss">${esc(app.t('rem_dismiss'))}</button>
        </div>
      </div>
    `;

    document.body.appendChild(backdrop);

    backdrop.querySelector('#dd-snooze-5').addEventListener('click', () => snoozeReminder(reminder.id, 5));
    backdrop.querySelector('#dd-snooze-10').addEventListener('click', () => snoozeReminder(reminder.id, 10));
    backdrop.querySelector('#dd-alarm-done').addEventListener('click', () => markReminderDoneFromModal(reminder.id));
    backdrop.querySelector('#dd-alarm-dismiss').addEventListener('click', () => {
      // Clear snooze if dismissed after snoozing
      const reminders = app.getReminders();
      const idx = reminders.findIndex((r) => r.id === reminder.id);
      if (idx !== -1 && reminders[idx].snoozeUntil) {
        reminders[idx].snoozeUntil = null;
        app.saveReminders(reminders);
        window.dispatchEvent(new CustomEvent('dosedex:remindersupdated'));
      }
      closeAlarmModal();
    });
    backdrop.querySelector('#dd-snooze-5').focus();
  }

  function fireReminderAlert(reminder) {
    const title = `DoseDex Reminder: ${reminder.vaccineName}`;
    const body = `${reminder.dose} — Scheduled for ${reminder.time}.`;

    if (isSupported() && Notification.permission === 'granted') {
      try {
        new Notification(title, { body, tag: `dosedex-${reminder.id}` });
      } catch {
        // Fallback to dialog box below
      }
    }

    showAlarmModal(reminder);
  }

  function checkDueReminders() {
    if (!window.DoseDexApp || typeof window.DoseDexApp.getReminders !== 'function') return;
    const reminders = window.DoseDexApp.getReminders();
    if (!Array.isArray(reminders) || reminders.length === 0) return;

    const now = new Date();
    const notified = getNotifiedMap();
    let changed = false;

    for (const reminder of reminders) {
      if (isDueNow(reminder, now)) {
        const key = computeWindowKey(reminder, now);
        if (!notified[key]) {
          fireReminderAlert(reminder);
          notified[key] = now.toISOString();
          changed = true;
          break; // Show one dialogue box at a time cleanly
        }
      }
    }

    if (changed) saveNotifiedMap(notified);
  }

  function startRuntimeChecker() {
    if (checkerTimer) return;
    setTimeout(checkDueReminders, 1000);
    checkerTimer = setInterval(checkDueReminders, 10000);
  }

  function clearNotificationHistory() {
    try {
      localStorage.removeItem(NOTIFIED_KEY);
    } catch {
      // Ignore
    }
  }

  window.DoseDexNotifications = {
    isSupported,
    isSecureForNotifications,
    getPermissionStatus,
    requestPermission,
    snoozeReminder,
    showAlarmModal,
    closeAlarmModal,
    checkDueReminders,
    startRuntimeChecker,
    clearNotificationHistory
  };
})();