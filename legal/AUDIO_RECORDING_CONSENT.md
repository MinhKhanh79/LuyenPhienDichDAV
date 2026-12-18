# Audio Recording & Microphone Consent Notice

**Application:** Luyện Phiên dịch (Beta) — Open Beta 0.1  
**Effective Date:** December 18, 2026

> **Implementation Requirement:** Display this notice in a modal/dialog **before** calling `navigator.mediaDevices.getUserMedia(...)`. Do **not** pre-check any consent box. Currently, `index.html` calls `requestMicPermissionOnOpen()` automatically on page load — see [COMPLIANCE_CHECKLIST.md](COMPLIANCE_CHECKLIST.md) for the recommended code fix.

## What Happens When You Enable Your Microphone
1. **Why microphone access is needed:** To capture your spoken interpretation during practice turns, display a live waveform, measure speaking/reaction times, and let you play back or download your own recording.
2. **When recording starts and stops:**
   - Recording starts when a speaking turn begins (or immediately in `simul` mode).
   - Recording stops when you click **"Dịch xong (Space)"**, click **"Dừng (Esc)"**, or close the tab.
3. **Where your audio is stored:**
   - Recorded audio stays in temporary browser memory (`Blob`) during your session so you can replay or manually download it (`luot-X.webm`).
   - It is **not** uploaded to any server operated by the maintainer.
4. **Possible external transmission for transcription:**
   - **Browser Web Speech API:** If enabled/supported by your browser, your voice audio may be sent to your browser vendor's servers (e.g., Google, Microsoft, Apple) for speech-to-text recognition.
   - **Optional Cloud Whisper API:** If you voluntarily enter both an endpoint URL and an API key in **Tùy chọn nâng cao (Online)**, your recorded audio clip is transmitted directly from your browser to that third-party endpoint.
5. **How to stop or use the app without recording:**
   - You may deny or revoke microphone permission at any time in your browser's site settings.
   - You can still use the Application to generate TTS prompts and practice aloud **without** granting microphone access (recording, live waveform, and transcripts will simply be disabled).

## Consent Choices (Must NOT Be Pre-Selected)
- [ ] I understand that my microphone will be used to record my practice turns in my browser and may be processed by my browser's Web Speech API (if supported).
- [ ] *(Optional — only if Cloud Whisper is configured)* I explicitly consent to sending my recorded audio clip to the third-party Whisper endpoint I configured (`[ENDPOINT URL]`).

**Buttons:** `[Decline / Practice Without Mic]` · `[Allow Microphone & Continue]`

## How to Withdraw Consent
Click the padlock/settings icon next to the browser address bar, set **Microphone** to **Block** or **Ask**, and reload the page. You can also clear any configured Whisper API key under **Tùy chọn nâng cao (Online)** or clear site data in your browser.
