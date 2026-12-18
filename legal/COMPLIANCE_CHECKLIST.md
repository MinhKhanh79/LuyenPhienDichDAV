# Compliance Implementation Checklist

**Application:** Luyện Phiên dịch (Beta) — Open Beta 0.1  
This checklist identifies technical and operational gaps found during the source-code audit of `index.html`.

## Priority 1 — High Priority (Before Broad Public Release)
- [ ] **Defer microphone permission request:** Currently `autoInitTtsOnOpen()` calls `requestMicPermissionOnOpen()` immediately on page load. Change this so `getUserMedia()` is requested **only after** the user clicks "Bắt đầu" (or enables mic) and sees the consent notice.
- [ ] **Add pre-mic Audio Recording Consent modal:** Display [AUDIO_RECORDING_CONSENT.md](AUDIO_RECORDING_CONSENT.md) with unchecked checkboxes before starting recording.
- [ ] **Add footer links to legal docs:** Link `TERMS_OF_USE.md`, `PRIVACY_POLICY.md`, `COOKIE_AND_LOCAL_STORAGE_NOTICE.md`, `COPYRIGHT_AND_IP.md`, and `THIRD_PARTY_NOTICES.md` from the app UI.
- [x] **Complete all `[PLACEHOLDER]` fields:** Filled in `Bùi Minh Khánh`, `2026`, `buiminhkhanh.work@gmail.com`, `https://github.com/MinhKhanh79/LuyenPhienDichDAV`, and `https://luyenphiendichdav.netlify.app/`.
- [ ] **Verify third-party licenses:** Confirm exact licenses for `kokoro-js@1.2.0`, `Kokoro-82M-v1.0-ONNX`, `@diffusionstudio/vits-web@1.0.3`, `vi_VN-vais1000-medium`, `vi_VN-25hours_single-low`, and `Inter` font.
- [ ] **Add clear warning for `interp_whisper_key`:** Remind users directly next to the password input not to enter sensitive API keys on shared devices (since keys persist in plaintext `localStorage`).

## Priority 2 — Transparency & User Control
- [ ] **Add local-vs-remote processing indicator:** Show a clear badge when audio/text will be sent externally (e.g., Web Speech API or Cloud Whisper active vs. local recording only).
- [ ] **Add "Xóa toàn bộ dữ liệu local" button:** One click to clear `localStorage` keys (`interp_*`) plus `Cache API` (`interp-trainer-audio-v1`).
- [ ] **Add optional session transcript export (JSON/TXT/CSV):** Complement the existing audio download link (`Tải bản ghi`).
- [ ] **Separate consent for optional Cloud Whisper:** Require an explicit user toggle/checkbox before sending recorded audio blobs to `interp_whisper_url`.
- [ ] **Add consent-state timestamping:** If logging consent becomes necessary for future server features, record timestamp + policy version.

## Priority 3 — If User Accounts / Supabase Are Added Later
- [ ] **Update Privacy Policy, Terms & Retention Policy** before enabling cloud accounts.
- [ ] **Enable Row Level Security (RLS)** on every Supabase table so users can only read/write/delete their own rows.
- [ ] **Never store user API keys in client-side tables** without encryption or server-side proxy.
- [ ] **Implement self-service account & data deletion** endpoint/workflow.
- [ ] **Confirm cross-border data transfer compliance** under Vietnam's Law on Personal Data Protection No. 91/2025/QH15 and any applicable implementing decrees.
