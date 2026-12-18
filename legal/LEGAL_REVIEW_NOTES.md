# Legal Review Notes & Audit Summary

**Application:** Luyện Phiên dịch (Beta) — Open Beta 0.1  
**Audit Method:** Direct static inspection of `index.html`.  
**External Legal Verification Status:** No live web search was performed during this session. Exact decree numbers, effective dates, and upstream third-party license texts **must be independently verified** against official sources before formal publication.

## 1. Ready for Maintainer Completion (Low Risk)
- `LICENSE` (standard unmodified MIT License — fill `2026` and `Bùi Minh Khánh`).
- `ACCEPTABLE_USE_POLICY.md` (draft ready; fill date).
- `EDUCATIONAL_AND_RESEARCH_DISCLAIMER.md` (draft ready).
- `COOKIE_AND_LOCAL_STORAGE_NOTICE.md` (accurately reflects `index.html`; confirm whether hosting/CDN adds anything).
- `DATA_RETENTION_AND_DELETION.md` (accurately reflects client-side behavior; confirm external provider retention).

## 2. Requires Developer Decisions / Code Alignment
- `AUDIO_RECORDING_CONSENT.md`: Must align UI so microphone access is **not** requested on page load before consent.
- `THIRD_PARTY_NOTICES.md`: Confirm upstream license texts for Kokoro, `vits-web`, Piper Vietnamese voices, and Google Fonts.
- `SECURITY_POLICY.md`: Confirm response timeline and dedicated security email.
- `PRIVACY_POLICY.md`: Confirm whether Netlify/hosting logs, contact address, and any future Supabase roadmap should be documented.

## 3. Requires Qualified Lawyer Review (Especially for Public/Commercial Scale)
- Jurisdiction-specific enforceability of limitation of liability & indemnification clauses in `TERMS_OF_USE.md`.
- Compliance with **Vietnam Law on Personal Data Protection No. 91/2025/QH15** and its effective implementing decrees (verify exact official decree numbers, effective dates, and voice/biometric data classifications).
- Applicability of Vietnam's cybersecurity and intellectual property laws to AI-synthesized audio and user-uploaded texts.
- GDPR applicability (if the site actively targets or monitors users in the EEA/UK).
- Copyright & dataset licensing risk of `vi_VN-vais1000-medium` and `Kokoro-82M-v1.0-ONNX` if used commercially.

## 4. Known Contradiction Checks Performed
- No document claims Supabase authentication or cloud database storage is currently live.
- No document claims all processing is 100% local (Web Speech API, CDNs, and optional Cloud Whisper / custom VI TTS endpoints are accurately disclosed).
- No document claims cookies, analytics, or telemetry exist.
- No document claims the MIT License covers third-party AI models or voice datasets.
- No document guarantees immunity from legal liability or overrides non-waivable statutory rights.
