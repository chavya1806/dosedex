# DoseDex

**Vaccination, Made Easier for Everyone.**

DoseDex is a modern, responsive, multilingual healthcare education and local vaccination-management web application aligned with India's National Immunization Schedule (UIP / MoHFW / NHM). It was co-created by **Sravya** and **Charme** as a polished, trustworthy platform suitable for exhibition and educational demonstrations.

---

## Key Features

- **10-Page Multi-File Architecture** — Clean separation of HTML, CSS, JavaScript, and images with a consistent, single-line desktop navigation bar (`More` dropdown for secondary pages) and a responsive mobile menu labeled **Menu**.
- **Homepage Hero & Image Slider** — Uses the three supplied photographs (`images/slide1.png`, `images/slide2.png`, `images/slide3.png`) with 3.5-second auto-advance, smooth fade transitions, clickable indicators, previous/next controls, pause on hover/focus, and keyboard arrow support.
- **Local Profile Registration (`register.html`)** — Optional display name, date of birth, sex, conditional optional pregnancy prompt (with explanation), and cascading Indian **State → District → Locality** dropdowns with manual-entry fallback. Uses a fresh storage namespace (`dosedex_v2_*`) and includes a **Clear All DoseDex Data** control that removes only DoseDex data.
- **Personal Dashboard (`dashboard.html`)** — Calculated age, profile summary, total/completed/pending record counts, upcoming reminders, progress bar, quick actions, and a clean empty state (no invented records).
- **Vaccination Guide (`vaccinations.html`)** — Reference schedule based on India's official **Universal Immunization Programme (UIP)** / MoHFW / NHM guidelines (including the 3rd fIPV dose at 9 months and the national voluntary single-dose HPV campaign for 14-year-old girls launched on 28 February 2026), clearly separated from optional/adult private-sector vaccines (IAP-ACVIP / API). Includes source links, last-verified dates, regional caveats, search, age-group filter tabs, and personalised highlights based on the saved local profile.
- **Vaccination Centres (`centres.html`)** — Manual State/District/Locality search, optional **Use My Location** GPS lookup (requested only on click; coordinates are not stored), genuine Google Maps search links, and a link to the official **U-WIN** portal. No fake centre names, ratings, or phone numbers.
- **Immunisation Tracker (`tracker.html`)** — Add, edit, delete, filter, and mark records as completed with dynamic vaccine-to-dose dropdowns, duplicate prevention, status badges, and completion progress bar.
- **Reminders & Notifications (`reminders.html`)** — Create multiple reminders with dynamic dose dropdowns, date, time, Morning/Afternoon/Evening preference, and frequency (Once, Daily, Weekly, Monthly, Yearly). Includes duplicate prevention and explicit browser notification permission handling.
- **Statistics (`statistics.html`)** — Responsive **Chart.js** dashboards built strictly from genuine local browser data, clearly labeled as **Local Demonstration Statistics** with proper empty states. No fabricated nationwide totals.
- **Developers Page (`developers.html`)** — Signature split-panel animated reveal introducing **Sravya** and **Charme** around the central DoseDex emblem, plus the story behind the project.
- **Contact & Share (`contact.html`)** — Copy Website Link, native Web Share API integration, Email, WhatsApp, LinkedIn share actions, and general Instagram/YouTube links (no invented handles or email addresses).
- **Full Multilingual Support (`en`, `hi`, `te`)** — Instant switching between **English**, **Hindi**, and **Telugu** across navigation, forms, labels, buttons, empty states, messages, and footers. Language preference persists across pages.
- **Light & Dark Mode** — Accessible high-contrast theme toggle persisted across every page with live Chart.js theme updates.
- **Accessibility** — WCAG 2.2 AA-oriented practices including skip link, semantic landmarks, keyboard navigation, visible focus rings, descriptive alt text, and `prefers-reduced-motion` support.

---

## Project Structure

```text
DoseDex/
├── index.html
├── register.html
├── dashboard.html
├── vaccinations.html
├── centres.html
├── tracker.html
├── reminders.html
├── statistics.html
├── developers.html
├── contact.html
├── css/
│   └── style.css
├── js/
│   ├── data.js
│   ├── translations.js
│   ├── notifications.js
│   └── app.js
├── images/
│   ├── slide1.png
│   ├── slide2.png
│   └── slide3.png
└── README.md
```

---

## How to Run in VS Code (Live Server)

1. Extract the `DoseDex` folder anywhere on your computer (if downloaded as a ZIP).
2. Open **Visual Studio Code**.
3. Click **File → Open Folder…** and select the `DoseDex` folder.
4. Open the **Extensions** panel (`Ctrl+Shift+X` / `Cmd+Shift+X`), search for **Live Server** (by Ritwick Dey), and click **Install** if not already installed.
5. Right-click `index.html` in the Explorer sidebar and choose **Open with Live Server**.
6. Your browser will open `http://127.0.0.1:5500/index.html` (or similar local port).

Alternatively, you can serve the folder with Python:

```bash
cd DoseDex
python -m http.server 8000
```

Then open `http://localhost:8000`.

> **Note:** Running through a local server (Live Server or Python HTTP server) is recommended over `file://` so browser Notification APIs, Clipboard APIs, and Geolocation behave reliably.

---

## Technical Notes & Limitations

### 1. Local Storage & Privacy
DoseDex stores demonstration data solely in your browser's `localStorage` under the fresh namespace `dosedex_v2_*`:
- `dosedex_v2_profile`
- `dosedex_v2_records`
- `dosedex_v2_reminders`
- `dosedex_v2_theme`
- `dosedex_v2_lang`
- `dosedex_v2_notified`

This is **not** a secure medical database and **not** an official vaccination certificate. Do not store sensitive personal identifiers. Use the **Clear All DoseDex Data** button on the Register page to remove all DoseDex keys without affecting other websites.

### 2. Notifications While Browser Is Closed
DoseDex runs purely client-side without a backend server. Reminders are therefore checked **only while a DoseDex tab is open** in the browser (`js/notifications.js`).

To support true background push notifications after the browser is closed, you would need to add:
1. **HTTPS hosting** (required for Service Workers and Web Push).
2. A **Service Worker** (`sw.js`) registered from the frontend to handle `push` events.
3. **VAPID key pair** generated on the server (keep the **private key** strictly in backend environment variables — never in frontend code).
4. A **backend API + database** to store user `PushSubscription` objects and reminder schedules.
5. A **scheduled job / cron worker** using a library such as `web-push` (Node.js) or `pywebpush` (Python) to send notifications when due.

### 3. Curated Indian Location Dataset
`js/data.js` contains a curated subset of authentic Indian States/UTs, Districts, and real Localities. It does **not** claim to list every town or locality in India. Whenever a locality is not listed, users can select **Enter locality manually (not listed)** and type it directly.

### 4. External Resources
- **Google Fonts** (`Inter`), **Tailwind CSS CDN**, and **Chart.js CDN** load over the internet. Core layout styles, CSS custom properties, light/dark themes, and JavaScript features continue working cleanly even offline (with system font fallbacks).
- **Vaccination Centres** uses genuine Google Maps search links rather than fabricated listings or an exposed API key.

---

## Medical Disclaimer

DoseDex is an **educational reference and local demonstration platform**. It is not a medical device, does not provide medical advice, and does not replace consultation with qualified healthcare professionals. Always verify individual vaccination timing, catch-up doses, and eligibility against your official **Mother and Child Protection (MCP) Card**, **U-WIN portal**, or a licensed doctor.

---

## Credits

- **Brand:** DoseDex (`DD`)
- **Tagline:** Vaccination, Made Easier for Everyone.
- **Co-Creators:** Sravya & Charme
