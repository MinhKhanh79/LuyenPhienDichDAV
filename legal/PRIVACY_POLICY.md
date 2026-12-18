# Privacy Policy

**Application:** Luyện Phiên dịch (Beta) (formerly Interp-Trainer)  
**Version:** Open Beta 0.1  
**Effective Date:** December 18, 2026  
**Data Controller / Maintainer:** Bùi Minh Khánh  
**Contact:** buiminhkhanh.work@gmail.com

> **Scope & Transparency Statement:** This Privacy Policy reflects the actual source code inspected in `index.html` (`Open Beta 0.1`). It clearly distinguishes between **data processed locally on your device** and **data transmitted externally**. No security or compliance document guarantees immunity from legal claims. Placeholders in `[BRACKETS]` must be completed before publication.

## 1. Data-Flow Inventory (Verified from Source Code)

| Data Category | Where Generated / Stored | Leaves Device? | Verification Status |
|---|---|---|---|
| Practice text / prompt entered by user | Browser RAM (`items`, `units`) | No (unless sent to a custom TTS endpoint you configure) | Verified from `index.html` |
| Theme preference (`interp_theme`) | Browser `localStorage` | No | Verified from `index.html` |
| Custom VI TTS URL (`interp_vi_url`) | Browser `localStorage` | Used to send `GET ?text=...&lang=vi` only if configured | Verified from `index.html` |
| Cloud Whisper URL, API key & model (`interp_whisper_url`, `interp_whisper_key`, `interp_whisper_model`) | Browser `localStorage` | Used in `POST` request with `Authorization: Bearer` only if both URL and API key are configured | Verified from `index.html` |
| Synthesized TTS audio blobs | Browser Cache API (`interp-trainer-audio-v1`) & RAM | No | Verified from `index.html` |
| Microphone audio stream | Browser `getUserMedia` / `MediaRecorder` (`Blob`, `audio/webm` or `audio/ogg`) | **Only if** (a) Web Speech API sends audio to browser vendor servers, or (b) Cloud Whisper is configured | Verified from `index.html` |
| Transcripts & timing metrics (reaction time, speaking time) | Browser RAM (`sessionRecords`) | No (not uploaded to maintainer server) | Verified from `index.html` |
| Font & model requests (CSS, JS, WASM/ONNX weights) | External CDNs (`fonts.googleapis.com`, `fonts.gstatic.com`, `cdn.jsdelivr.net`) | Standard HTTP request metadata (IP address, User-Agent) | Verified from `index.html` |
| Cookies / IndexedDB / Analytics / Telemetry | **Not used** by Application code | N/A | Verified from `index.html` |
| User accounts / Cloud database (e.g., Supabase) | **Not implemented** | N/A | Verified from `index.html` |

## 2. Data Controller Identity
The Application is maintained by:  
- **Name:** Bùi Minh Khánh  
- **Address / Location:** Hanoi, Vietnam  
- **Email:** buiminhkhanh.work@gmail.com

## 3. Categories of Personal Data Processed
Depending on how you use the Application, processing may involve:
- **Voice / Audio Data:** Captured via microphone when you grant permission and run a speaking turn.
- **Speech Transcripts:** Text recognized from your voice by the browser's Web Speech API or your configured Cloud Whisper endpoint.
- **User-Entered Text:** Dialogues or passages pasted into the practice editor.
- **Configuration Data:** Theme choice and optional third-party API URLs/keys stored in `localStorage`.
- **Technical Request Metadata:** IP address, browser User-Agent, and request headers exposed to hosting providers (e.g., Netlify) and CDNs when loading the site and TTS assets.

## 4. Processing Purposes and Legal Bases
- **Delivering core practice features** (TTS generation, local audio caching, microphone recording, timing metrics): performed at your request / consent.
- **Speech transcription via Web Speech API or optional Cloud Whisper:** performed based on your explicit action and configuration.
- **Remembering UI preferences and optional settings:** legitimate interest / user convenience on your own device.

> **Legal Reference Note:** Under Vietnam's Law on Personal Data Protection No. 91/2025/QH15 (and applicable implementing decrees — **exact decree numbers and effective dates require independent verification against official gazettes / legal counsel**), consent and transparent notice are central obligations when processing personal data, including voice/audio data. For users in the EEA/UK, GDPR (Regulation (EU) 2016/679) principles of consent (Art. 6(1)(a)), contract/requested service (Art. 6(1)(b)), and data minimization (Art. 5(1)(c)) may apply if the Application falls within territorial scope.

## 5. Local Processing vs. Third-Party Services
- **Remains on Your Device:** Practice text, generated TTS audio cached in `interp-trainer-audio-v1`, local `MediaRecorder` blobs (unless you download or configure Whisper), timing metrics, and `localStorage` values.
- **May Be Transmitted Externally:**
  1. **Hosting & CDNs:** Requests to your hosting provider (e.g., Netlify), Google Fonts (`fonts.googleapis.com`, `fonts.gstatic.com`), and jsDelivr (`cdn.jsdelivr.net`) expose standard network metadata (IP address, browser type).
  2. **Browser Web Speech API:** Depending on your browser (for example, Google Chrome), audio captured by `SpeechRecognition` may be transmitted to the browser vendor's cloud servers for speech-to-text processing.
  3. **Optional Cloud Whisper Endpoint (BYOK):** If you enter both `interp_whisper_url` and `interp_whisper_key`, the Application sends your recorded audio blob (`turn.webm` / `turn.ogg`), language code, and model name directly from your browser to that endpoint.
  4. **Optional Custom Vietnamese TTS Endpoint:** If you enter `interp_vi_url`, the Application sends your Vietnamese prompt text as a URL query parameter (`?text=...&lang=vi`) to that endpoint.

## 6. International Data Transfers
The maintainer does **not** operate a central database. However, loading fonts/models from global CDNs, using a browser's cloud-backed Web Speech API, or configuring external APIs (such as Groq or OpenAI-compatible endpoints) may transfer data across international borders outside Vietnam. Users are responsible for evaluating the data-transfer disclosures of any third-party endpoint they choose to connect.

## 7. Storage Locations & Retention Periods
- **Browser `localStorage`:** Persists on your device until you clear site data or delete the values manually.
- **Browser Cache API (`interp-trainer-audio-v1`):** Persists until you click **"Xóa cache audio"** or clear browser storage.
- **Session Memory (RAM):** Practice transcripts, timing metrics, and recorded audio blobs are cleared when you start a new session or close/reload the tab (unless you manually download a recording).
- **Third-Party / Hosting Logs:** Governed by each provider's own retention policy (**unknown to maintainer; confirm for hosting provider**).

## 8. Data Security Practices & Limitations
- The Application uses HTTPS requirement checks (`window.isSecureContext`) for microphone access.
- **Important Security Limitation:** Optional API keys entered in `interp_whisper_key` are stored in plaintext in browser `localStorage` on your device. Do **not** enter sensitive API keys on shared or public computers.

## 9. User Rights & How to Exercise Them
Because data is stored locally in your browser rather than on a maintainer database, you can directly exercise access, correction, export, and deletion on your own device:
- **Access & Correction:** View and edit practice text, transcripts (in the Results screen textarea), and settings directly in the interface.
- **Export:** Click **"Tải bản ghi"** on the Results screen to download your audio recordings (`.webm`).
- **Deletion:** Click **"Xóa"** for prompt text, **"Xóa cache audio"** for cached TTS blobs, and clear site data in browser settings to remove all `localStorage` entries.
- **Withdrawal of Consent:** Revoke microphone permission in your browser's site settings at any time.
- **Privacy Requests:** For questions or requests directed to the maintainer, email buiminhkhanh.work@gmail.com.

## 10. Children's Data
The Application is not directed at children without parental or guardian consent. If you believe a child has submitted personal data through an external endpoint configured with the Application, contact the relevant service provider and/or buiminhkhanh.work@gmail.com.

## 11. Data Breach Handling
Because the maintainer does not store user audio or transcripts on a central server, a compromise of the static frontend would generally not expose previously recorded user files. If a security vulnerability affecting the hosted Application is discovered, the maintainer will investigate, patch the site, and notify users through https://github.com/MinhKhanh79/LuyenPhienDichDAV/issues and https://luyenphiendichdav.netlify.app/ as appropriate and required by applicable law.

## 12. Policy Updates
This Privacy Policy may be updated when new features (such as optional authentication or cloud storage) are introduced. The updated version will carry a revised Effective Date.
