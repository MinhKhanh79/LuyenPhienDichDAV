# Security & Vulnerability Disclosure Policy

**Application:** Luyện Phiên dịch (Beta) — Open Beta 0.1  
**Security Contact:** buiminhkhanh.work@gmail.com

## 1. Responsible Disclosure
If you discover a security vulnerability in Luyện Phiên dịch (Beta) (such as XSS, unsafe handling of user-configured endpoints, or supply-chain issues), please report it privately to **buiminhkhanh.work@gmail.com** before public disclosure.

## 2. Expected Report Information
Please include:
- A clear description of the vulnerability and potential impact;
- Steps to reproduce or a minimal proof of concept;
- Affected file/line or browser version.

## 3. Vulnerability Handling
Because this is an independent open-source Open Beta project:
- The maintainer will make best-effort attempts to acknowledge reports within **[E.G., 7 BUSINESS DAYS]** and triage valid issues.
- There is no formal bug bounty program unless explicitly announced by Bùi Minh Khánh.

## 4. Known Security Limitations (Verified from Source Code)
- **Plaintext `localStorage` API Keys:** If a user enters a Cloud Whisper API key (`interp_whisper_key`), it is stored unencrypted in browser `localStorage`. Avoid using API keys on shared devices.
- **Third-Party CDN Integrity:** External ES modules (`kokoro-js`, `vits-web`) and fonts are loaded from public CDNs without Subresource Integrity (SRI) hashes.
- **No Formal Certifications:** This project holds no SOC 2, ISO 27001, or equivalent security certification.
- **No Guarantee of Absolute Security:** No software or web service can guarantee complete protection against all cyber threats.
