# Luyện Phiên dịch (Beta)

**Phiên bản:** Open Beta 0.1

Ứng dụng web một file (`index.html`) hỗ trợ luyện **phiên dịch nối tiếp (Consecutive)** và **phiên dịch song song (Simultaneous)** hai chiều **Anh – Việt (EN ↔ VI)** ngay trên trình duyệt, không yêu cầu cài đặt backend hay Python local.

---

## 1. Tính năng chính

- **4 chế độ luyện tập:**
  - **Thi thật (`exam`):** Nghe toàn bộ bài 1 lần để nắm ý/ghi chú, sau đó dịch lần lượt từng chunk.
  - **Chunk (`chunk`):** Nghe từng đoạn ngắn và dịch ngay sau mỗi đoạn.
  - **Full (`full`):** Nghe liền mạch toàn bộ bài rồi dịch một lượt.
  - **Simultaneous (`simul`):** Ghi âm và nhận diện giọng nói song song ngay trong lúc âm thanh đề đang phát.
- **Tự động tách đoạn & nhận diện ngôn ngữ:** Phân tích theo dòng người nói (`A:`, `B:`), tự phát hiện EN/VI và cho phép bấm đổi chiều dịch thủ công ngay trên tab **Chunk**.
- **Tốc độ đọc tự nhiên:** Mặc định `0.80x` (tùy chỉnh `0.70x – 1.30x`), bật `preservesPitch` để giữ nguyên cao độ giọng khi đọc chậm.
- **Ghi âm & sóng âm trực tiếp:** Hiển thị waveform kiểu Voice Memos theo thời gian thực, cảnh báo khi im lặng quá 3 giây, cho phép nghe lại và tải bản ghi `.webm`.
- **Chép lời (STT) linh hoạt:** Hỗ trợ **Web Speech API** có sẵn trên trình duyệt và tùy chọn **Whisper Cloud API** (BYOK – người dùng tự nhập endpoint và API key).
- **Template prompt gen đề:** Tích hợp sẵn mẫu prompt để tạo hội thoại luyện dịch bằng AI.

---

## 2. Cơ chế hoạt động (Architecture)

Toàn bộ ứng dụng chạy 100% phía client (trình duyệt người dùng):

1. **Phân tích đề & chuẩn hóa văn bản**
   - Tách theo người nói (`A:`, `B:`) và tách câu có bảo vệ viết tắt (`Mr.`, `Dr.`, ...).
   - Nhận diện tiếng Việt qua regex dấu tiếng Việt; gom các câu cùng người nói/ngôn ngữ theo số câu mỗi chunk (`n`).
   - Chuẩn hóa số, phần trăm, tiền tệ, đơn vị đo trước khi đưa vào bộ đọc TTS (`normVi`, `normEn`).

2. **Tổng hợp giọng nói (TTS) & Caching**
   - **Tiếng Anh (EN):** Chạy `kokoro-js` (`onnx-community/Kokoro-82M-v1.0-ONNX`) trong **Web Worker** riêng để không khóa giao diện chính. Tự động chọn `webgpu` nếu trình duyệt hỗ trợ, fallback về `wasm`. Xuất WAV PCM 16-bit đối xứng, chỉ hạ biên độ nhẹ khi vượt ngưỡng `0.98` để hạn chế méo tiếng.
   - **Tiếng Việt (VI):** Ưu tiên Custom VI TTS URL (nếu cấu hình) → `@diffusionstudio/vits-web` (Piper `vais1000` / `25hours`) → `Web Speech API` tiếng Việt → hiển thị chữ nếu không có giọng.
   - **Cache & Hàng đợi nền:** Audio đã tạo được lưu vào bộ nhớ (`Map`) và **Cache Storage API** (`luyen-phien-dich-audio-v1`). Khi bạn nhập đề, hàng đợi nền tự tạo trước từng đoạn; nút **Bắt đầu** mở khóa ngay khi sẵn sàng 2 đoạn đầu.

3. **Ghi âm & Nhận diện giọng nói (STT)**
   - Xin quyền và tái sử dụng một `MediaStream` duy nhất (`getUserMedia`) với `echoCancellation`, `noiseSuppression`, `autoGainControl`.
   - Dùng `AudioContext` + `AnalyserNode` để vẽ sóng âm và đo thời gian phản ứng (thời gian từ khi bắt đầu nói đến khi có tín hiệu âm thanh).
   - `SpeechRecognition` chạy nền cho transcript tạm thời trực tiếp.
   - Nếu cấu hình **Whisper Cloud** (URL + API key), ngay sau khi kết thúc lượt nói, file `.webm`/`.ogg` sẽ được gửi trực tiếp từ trình duyệt lên API đó để thay thế bản transcript chính xác hơn.

4. **Quyền riêng tư**
   - API key và các URL tùy chọn chỉ lưu cục bộ trong `localStorage` của trình duyệt người dùng.
   - Nếu không cấu hình Whisper Cloud hoặc Custom TTS URL, không có dữ liệu âm thanh nào rời khỏi thiết bị (ngoài cơ chế nhận diện của trình duyệt khi dùng Web Speech API).

---

## 3. Cách setup & Triển khai (Online)

### Cách 1: Deploy nhanh lên Netlify (Khuyên dùng – 1 phút)
1. Đặt các file `index.html`, `README.md`, `LICENSE`, `.gitignore` vào một thư mục.
2. Đăng nhập [Netlify](https://app.netlify.com/), vào **Sites**.
3. Kéo thả thư mục chứa `index.html` vào vùng **Deploy manually**.
4. Gửi đường link `https://<ten-site>.netlify.app` (đã có sẵn HTTPS để trình duyệt cấp quyền micro).

### Cách 2: Deploy qua GitHub + Netlify / GitHub Pages
1. Tạo repository mới trên GitHub và đẩy code lên:
   ```bash
   git init
   git add .
   git commit -m "Release Open Beta 0.1"
   git branch -M main
   git remote add origin https://github.com/<username>/<repo>.git
   git push -u origin main
   ```
2. **Với GitHub Pages:** Vào **Settings → Pages → Branch: `main` → Save**.
3. **Với Netlify:** Chọn **Add new site → Import an existing project**, chọn repo GitHub vừa tạo và bấm **Deploy**. Mỗi lần `git push`, bản online sẽ tự động cập nhật.

### Chạy thử cục bộ (không cần cài package)
Micro trên trình duyệt yêu cầu ngữ cảnh bảo mật (`HTTPS` hoặc `http://localhost`). Có thể mở nhanh bằng:
```bash
python3 -m http.server 8080
```
Sau đó truy cập `http://localhost:8080`.

---

## 4. Cấu hình Whisper Cloud (Tùy chọn)

Mặc định app đã hoạt động với **Web Speech API**. Nếu muốn độ chính xác cao hơn:
1. Mở mục **Tùy chọn nâng cao (Online)** ở cột phải.
2. Nhập **Cloud Whisper URL** (ví dụ tương thích OpenAI API: `https://api.groq.com/openai/v1/audio/transcriptions`).
3. Nhập **API Key** và tên **Model** (mặc định `whisper-large-v3-turbo`).
4. Bấm **Lưu & kiểm tra**.

---

## 5. Hạn chế của bản Open Beta 0.1

- Lần đầu mở trang cần thời gian tải model TTS qua CDN (các lần sau nhanh hơn nhờ Cache Storage).
- Chất lượng giọng VI/EN phụ thuộc vào giới hạn của model nhẹ chạy trực tiếp trên trình duyệt (`Kokoro-82M` và `Piper`).
- `Web Speech API` hoạt động ổn định nhất trên Chrome/Edge; Firefox/Safari có thể bị hạn chế hoặc không hỗ trợ nhận diện trực tiếp.

---

## 6. Giấy phép

Dự án phát hành theo giấy phép [MIT License](LICENSE).