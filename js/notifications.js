/* ==========================================================================
   DoseDex — Browser Notification & Active-Tab Reminder Checker
   ========================================================================== */

(function () {
  'use strict';

  const NOTIFIED_KEY = 'dosedex_v2_notified';
  let checkerTimer = null;

  function isSupported() {
    return typeof window !== 'undefined' && 'Notification' in window;
  }

  function isSecureForNotifications() {
    if (typeof window === 'undefined') return false;
    return window.isSecureContext || window.location.protocol === 'https:' || window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
  }

  function getPermissionStatus() {
    if (!isSupported()) return 'unsupported';
    if (!isSecureForNotifications() && Notification.permission === 'default') return 'insecure';
    return Notification.permission; // 'default' | 'granted' | 'denied'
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
    if (reminder.frequency === 'yearly') {
      return `${reminder.id}::yearly::${now.getFullYear()}`;
    }
    return `${reminder.id}::monthly::${now.getFullYear()}-${pad(now.getMonth() + 1)}`;
  }

  function isDueNow(reminder, now) {
    if (!reminder || reminder.completed || !reminder.date || !reminder.time) return false;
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
    // Monthly
    return now.getDate() === scheduled.getDate();
  }

  function fireReminderAlert(reminder) {
    const title = `DoseDex Reminder: ${reminder.vaccineName}`;
    const body = `${reminder.dose} — Scheduled for ${reminder.time} (${reminder.frequency}).`;

    if (isSupported() && Notification.permission === 'granted') {
      try {
        new Notification(title, { body, tag: `dosedex-${reminder.id}` });
      } catch {
        // Fallback to toast
      }
    }

    if (window.DoseDexApp && typeof window.DoseDexApp.showToast === 'function') {
      window.DoseDexApp.showToast(`${title} (${reminder.dose})`, 'info', 7000);
    }
  }

  function checkDueReminders() {
    if (!window.DoseDexApp || typeof window.DoseDexApp.getReminders !== 'function') return;
    const reminders = window.DoseDexApp.getReminders();
    if (!Array.isArray(reminders) || reminders.length === 0) return;

    const now = new Date();
    const notified = getNotifiedMap();
    let changed = false;

    reminders.forEach((reminder) => {
      if (isDueNow(reminder, now)) {
        const key = computeWindowKey(reminder, now);
        if (!notified[key]) {
          fireReminderAlert(reminder);
          notified[key] = now.toISOString();
          changed = true;
        }
      }
    });

    if (changed) saveNotifiedMap(notified);
  }

  function startRuntimeChecker() {
    if (checkerTimer) return;
    setTimeout(checkDueReminders, 1500);
    checkerTimer = setInterval(checkDueReminders, 30000);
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
    checkDueReminders,
    startRuntimeChecker,
    clearNotificationHistory
  };
})();
