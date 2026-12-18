# Data Retention & Deletion Policy

**Application:** Luyện Phiên dịch (Beta) — Open Beta 0.1  
**Effective Date:** December 18, 2026

## 1. Retention Schedule

| Data Category | Storage Location | Retention Period | Deletion Method |
|---|---|---|---|
| Practice text / dialogue input | Browser RAM (`items`) | Until tab reload or clicking **"Xóa"** | Click **"Xóa"** or close tab |
| Session recordings (`MediaRecorder` blobs) | Browser RAM (`sessionRecords`) | Until new session starts or tab closes | Close tab / start new session; delete downloaded `.webm` files from your device manually |
| Session transcripts & metrics | Browser RAM (`sessionRecords`) | Until new session starts or tab closes | Close tab / start new session |
| Cached TTS audio blobs | Browser Cache API (`interp-trainer-audio-v1`) | Until user clears cache or browser evicts storage | Click **"Xóa cache audio"** or clear site data |
| UI theme & optional API settings (`localStorage`) | Browser `localStorage` | Indefinite on user's device until cleared | Clear input fields / browser site data |
| Downloaded voice/model weights (external libraries) | Browser cache / storage | Managed by browser & library | Clear site data in browser |
| Hosting / CDN access logs | External providers (e.g., Netlify, jsDelivr, Google Fonts) | **[UNKNOWN — CONFIRM PROVIDER RETENTION]** | Governed by provider's policy |
| Audio sent to optional Cloud Whisper API | User-selected third-party provider | **[UNKNOWN — SET BY USER'S CHOSEN PROVIDER]** | Manage directly in provider dashboard |

## 2. Practical Deletion Procedure for Users
1. Click **"Xóa"** in the editor to clear current prompt text.
2. Open **Tùy chọn nâng cao (Online)**, clear any API URL/key fields, and click **"Xóa cache audio"**.
3. Open your browser's site settings for `luyenphiendichdav.netlify.app` and choose **Clear Data / Reset Permissions**.
4. Delete any manually downloaded `luot-*.webm` files from your device's Downloads folder.

## 3. Future Changes
If user accounts or cloud storage (e.g., Supabase) are added later, this policy must be updated with concrete server-side retention periods, automated purge schedules, and account-deletion workflows before launch.
