# Third-Party Licenses & Attribution

**Application:** Luyện Phiên dịch (Beta) — Open Beta 0.1  
**Audit Basis:** Directly inspected from `index.html`

> **Verification Warning:** Do **not** assume that AI models, pretrained voice weights, or external libraries all use MIT-compatible licenses. Items marked **UNVERIFIED — DEVELOPER MUST CONFIRM** were not externally verified in this audit session and must be checked against each upstream repository before commercial redistribution.

| Name | Version | Author / Organization | Source URL (from `index.html`) | License | Restrictions / Notes |
|---|---|---|---|---|---|
| `kokoro-js` | `1.2.0` | Kokoro / jsDelivr package | `https://cdn.jsdelivr.net/npm/kokoro-js@1.2.0/+esm` | **UNVERIFIED — CONFIRM UPSTREAM** | Check package `LICENSE` file in npm/GitHub repo before redistribution. |
| `Kokoro-82M-v1.0-ONNX` | `v1.0` | `onnx-community` / hexgrad (Kokoro) | Loaded via `KokoroTTS.from_pretrained('onnx-community/Kokoro-82M-v1.0-ONNX')` | **UNVERIFIED — CONFIRM UPSTREAM** | Model weights and training dataset terms must be verified separately from JS wrapper. |
| `@diffusionstudio/vits-web` | `1.0.3` | Diffusion Studio | `https://cdn.jsdelivr.net/npm/@diffusionstudio/vits-web@1.0.3/+esm` | **UNVERIFIED — CONFIRM UPSTREAM** | Check library license and notice requirements. |
| Piper VI voice: `vi_VN-vais1000-medium` | As served by `vits-web` | Piper / VAIS1000 dataset contributors | Downloaded at runtime via `vits.download()` | **UNVERIFIED — CONFIRM UPSTREAM** | Verify both voice model license and underlying VAIS1000 dataset terms (non-commercial vs. commercial). |
| Piper VI voice: `vi_VN-25hours_single-low` | As served by `vits-web` | Piper / dataset contributors | Downloaded at runtime via `vits.download()` | **UNVERIFIED — CONFIRM UPSTREAM** | Verify voice dataset and redistribution terms. |
| Google Fonts — `Inter` | Dynamic Google Fonts API | Rasmus Andersson / Google Fonts | `https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap` | **UNVERIFIED IN THIS SESSION** (commonly SIL OFL 1.1 — confirm upstream) | Loaded remotely from Google Fonts CDN. |
| Browser Web Speech API & `speechSynthesis` | Browser built-in | Browser vendor (Google, Apple, Microsoft, Mozilla, etc.) | Browser runtime API | Vendor browser terms | Behavior and server-side processing vary by browser vendor. |
| Optional Cloud Whisper API (e.g., Groq) | User-configured (`whisper-large-v3-turbo` default label) | Third-party provider chosen by user | User-entered `interp_whisper_url` | Provider's own Terms & API license | Not bundled with the Application. |

## Required Actions Before Formal Release
1. Open each upstream repository/model card listed above and copy the exact SPDX license identifier and required copyright notice into this file.
2. Confirm whether `vi_VN-vais1000-medium` or `vi_VN-25hours_single-low` carries non-commercial or attribution restrictions.
3. Add full license texts if any bundled or redistributed asset requires it.
