# Cookie & Local Storage Notice

**Application:** Luyện Phiên dịch (Beta) — Open Beta 0.1  
**Effective Date:** December 18, 2026

## 1. Cookies
Based on the inspected source code (`index.html`), Luyện Phiên dịch (Beta) does **not** set any first-party cookies, tracking cookies, advertising cookies, or analytics scripts. *(Note: Third-party CDNs or hosting providers such as Netlify may apply their own standard technical/security handling when serving files.)*

## 2. Browser `localStorage` Items
The Application stores the following key–value pairs in your browser's `localStorage`:

| Key | Purpose | Persists After Closing Browser? | Transmitted Externally? |
|---|---|---|---|
| `interp_theme` | Saves your Light/Dark UI theme choice (`light` or `dark`). | Yes | No |
| `interp_vi_url` | Stores an optional custom Vietnamese TTS endpoint URL entered by you. | Yes | Used as fetch destination only when generating VI audio |
| `interp_whisper_url` | Stores an optional Cloud Whisper transcription endpoint URL entered by you. | Yes | Used as POST destination only if URL + API key are set |
| `interp_whisper_key` | Stores your optional Cloud Whisper API key locally (plaintext). | Yes | Sent in `Authorization: Bearer` header only to your configured Whisper URL |
| `interp_whisper_model` | Stores the optional Whisper model name (default: `whisper-large-v3-turbo`). | Yes | Sent in Whisper POST body only if configured |

## 3. Browser Cache API
| Cache Name | Purpose | Persists After Closing Browser? | How to Clear |
|---|---|---|---|
| `interp-trainer-audio-v1` | Stores synthesized TTS audio blobs so repeated practice chunks play faster without re-generating. | Yes | Click **"Xóa cache audio"** under **Tùy chọn nâng cao (Online)**, or clear site data in your browser. |

## 4. IndexedDB & Other Storage
The Application code does **not** directly use `IndexedDB` or `sessionStorage`. *(Note: Third-party libraries such as `@diffusionstudio/vits-web` or `onnxruntime-web` may internally cache downloaded model files in browser storage/OPFS/Cache — confirm behavior per browser.)*

## 5. How to Clear All Stored Data
- **Audio cache:** Open **Tùy chọn nâng cao (Online)** → click **"Xóa cache audio"**.
- **All site data (`localStorage`, Cache API, permissions):** Open browser Settings → Site Settings / Privacy → delete data for `luyenphiendichdav.netlify.app`.
