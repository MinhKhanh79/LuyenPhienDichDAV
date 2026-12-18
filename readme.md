[README.md](https://github.com/user-attachments/files/36538751/README.md)
# Luyện Phiên dịch (Beta)

**Phiên bản:** Open Beta 0.6

Ứng dụng web tĩnh giúp luyện **phiên dịch nối tiếp** và **phiên dịch song song** hai chiều **Anh – Việt (EN ↔ VI)** ngay trên trình duyệt. Không cần backend riêng hay Python local. Phần tài khoản và lịch sử luyện dùng Supabase, và chỉ hoạt động khi người dùng tự đồng ý (xem mục 5).

Dự án phục vụ mục đích tự luyện và nghiên cứu khoa học (NCKH), cố ý giữ gọn nhẹ: không paywall, không phân quyền admin, không CMS.

---

## 1. Tính năng chính

**Luyện tập**
- **4 chế độ:**
  - **Thi thật (`exam`):** nghe toàn bài một lần để ghi chú, sau đó dịch lần lượt từng chunk.
  - **Từng chunk (`chunk`):** nghe một đoạn ngắn rồi dịch ngay.
  - **Chỉ nghe Full (`full`):** nghe liền mạch toàn bài rồi dịch một lượt.
  - **Dịch nối tiếp / Simultaneous (`simul`):** ghi âm và nhận diện giọng nói song song trong lúc âm thanh đề đang phát.
- **Tự tách đoạn và nhận diện ngôn ngữ:** phân tích theo người nói (`A:`, `B:`), tự phát hiện EN/VI, cho phép bấm đổi chiều dịch từng chunk ở tab **Chunk**.
- **Tốc độ đọc:** mặc định `0.80x`, chỉnh từ `0.70x` đến `1.30x`, giữ nguyên cao độ giọng.
- **Ghi âm và sóng âm trực tiếp:** waveform thời gian thực, cảnh báo im lặng quá 3 giây, nghe lại và tải bản ghi từng lượt.
- **Kết quả chi tiết:** thời gian phản ứng, thời gian nói so với thời gian nghe, transcript có thể sửa tay.
- **Phím tắt:** `Space` để kết thúc lượt nói, `Esc` để dừng buổi luyện (có hỏi xác nhận).

**Đề luyện**
- **Kho đề (`prompts.json`):** đề có sẵn, lọc theo chủ đề, chọn một lần là đưa vào khung soạn thảo.
- **Đề mẫu** để test nhanh và **template prompt** để nhờ AI sinh đề mới.

**Tài khoản và dữ liệu**
- Đăng nhập bằng Supabase, menu tài khoản có *Xem lịch sử luyện* và *Đăng xuất*.
- **Dashboard lịch sử:** thống kê, lọc, tìm kiếm, sửa transcript, xóa buổi hoặc lượt.
- Đồng bộ cài đặt cá nhân lên tài khoản (không bao gồm API key).
- **Hộp consent có khóa cuộn** trước khi ghi âm (mục 5).

**Giao diện**
- Sáng/tối, hiệu ứng chuyển động mượt (tự tắt khi hệ thống bật "giảm chuyển động").
- Mọi hành động có thể mất dữ liệu đều có popup xác nhận.
- Chỉ báo trạng thái TTS (`WebGPU` hoặc `WASM`) và STT (`Whisper Cloud`, `Web Speech` hoặc chỉ ghi âm) ở màn Setup.
- Nút **Giới thiệu** (tác giả và liên kết), footer pháp lý thu gọn, nút ủng hộ tự nguyện.

---

## 2. Cấu trúc thư mục

```
.
├── index.html        # Giao diện và toàn bộ logic luyện tập
├── dashboard.js      # Đăng nhập, lịch sử, đồng bộ (Supabase)
├── prompts.json      # Kho đề công khai
├── legal/            # Các tài liệu pháp lý (Terms, Privacy, Consent, ...)
├── LICENSE
└── README.md
```

`index.html`, `dashboard.js` và `prompts.json` phải nằm **cùng thư mục** khi triển khai (ứng dụng gọi `./dashboard.js` và `./prompts.json` bằng đường dẫn tương đối).

---

## 3. Cơ chế hoạt động

Phần luyện tập chạy phía client. Chỉ phần tài khoản và lịch sử gọi Supabase.

1. **Phân tích đề và chuẩn hóa văn bản**
   - Tách theo người nói, tách câu có bảo vệ viết tắt (`Mr.`, `Dr.`, ...).
   - Nhận diện tiếng Việt bằng dấu, gom câu cùng người nói và ngôn ngữ theo số câu mỗi chunk.
   - Chuẩn hóa số, phần trăm, tiền tệ, đơn vị trước khi đọc (`normVi`, `normEn`).

2. **Tổng hợp giọng nói (TTS) và cache**
   - **Tiếng Anh:** `kokoro-js` (`Kokoro-82M-v1.0-ONNX`) chạy trong Web Worker, ưu tiên `webgpu`, tự rơi về `wasm`.
   - **Tiếng Việt:** Custom VI TTS URL (nếu có) → Piper qua `@diffusionstudio/vits-web` (`vais1000` / `25hours`) → Web Speech tiếng Việt → hiển thị chữ nếu không có giọng.
   - **Cache:** audio lưu trong bộ nhớ và Cache Storage (`interp-trainer-audio-v2`). Hàng đợi nền tự tạo trước các đoạn, nút **Bắt đầu** mở khóa khi sẵn sàng 2 đoạn đầu. Có thể xóa cache trong Cài đặt.

3. **Ghi âm và nhận diện giọng nói (STT)**
   - Micro **chỉ được xin sau khi người dùng bấm "Bắt đầu" và xác nhận consent**, không xin ngay khi mở trang.
   - Dùng `AudioContext` + `AnalyserNode` để vẽ sóng âm và đo thời gian phản ứng.
   - Transcript tạm thời qua **Web Speech API**. Nếu người dùng tự cấu hình **Whisper Cloud** (URL + API key), bản ghi mỗi lượt được gửi lên endpoint đó để thay bằng transcript chính xác hơn.

4. **Đồng bộ lên Dashboard**
   - Chỉ tạo phiên và lưu lượt khi người dùng đã chọn ô đồng ý đồng bộ. Phiên chỉ được tạo sau khi micro được cấp quyền thành công.
   - Dashboard lưu transcript và số liệu thời gian. **Bản ghi âm không được tải lên Dashboard.**

---

## 4. Triển khai

Micro trên trình duyệt yêu cầu ngữ cảnh bảo mật (HTTPS hoặc `http://localhost`).

### Cloudflare Workers Static Assets

Đặt `index.html`, `dashboard.js`, `prompts.json`, `legal/` vào một thư mục tài sản tĩnh, ví dụ `public/`, rồi khai báo trong `wrangler.jsonc`:

```jsonc
{
  "name": "luyen-phien-dich",
  "compatibility_date": "2026-12-01",
  "assets": { "directory": "./public" }
}
```

Triển khai:

```bash
npx wrangler deploy
```

Có thể dùng bất kỳ dịch vụ host tĩnh nào khác (Netlify, GitHub Pages, ...) với cùng cấu trúc thư mục.

### Chạy thử cục bộ

```bash
python3 -m http.server 8080
```

Mở `http://localhost:8080`. Không mở trực tiếp bằng `file://`: trình duyệt sẽ chặn micro và việc đọc `prompts.json`.

### Cấu hình Supabase

Phần đăng nhập và lịch sử cần một dự án Supabase riêng của bạn. Điền thông tin kết nối trong `dashboard.js` và tạo các bảng mà file này sử dụng (`practice_sessions`, `practice_turns` và bảng cài đặt người dùng). Chỉ dùng khóa **anon/public** ở phía client, **không bao giờ** đưa khóa `service_role` vào mã nguồn. Hãy bật Row Level Security để mỗi người chỉ đọc và ghi dữ liệu của chính mình.

---

## 5. Quyền riêng tư và consent

- Trước lần ghi âm đầu tiên, hộp **Quyền dữ liệu** hiện ra. Hai ô lựa chọn bị khóa cho tới khi người dùng cuộn hết nội dung.
  - **Ô 1 (bắt buộc):** hiểu rằng micro ghi âm và âm thanh có thể được xử lý qua Web Speech hoặc Whisper Cloud để tạo transcript.
  - **Ô 2 (tùy chọn):** đồng ý lưu transcript và số liệu thời gian lên Dashboard, cho phép dùng ẩn danh phục vụ NCKH. Bỏ trống vẫn luyện cục bộ bình thường.
- Lựa chọn lưu trong `localStorage` (`interp_consent_v1`), xem lại hoặc đổi bất cứ lúc nào qua nút **Quyền dữ liệu** ở cuối trang.
- API key Whisper và các URL tùy chọn chỉ lưu trong `localStorage` của trình duyệt, **không** được đồng bộ lên tài khoản.
- Nếu không cấu hình Whisper Cloud hay Custom TTS URL, âm thanh không rời khỏi thiết bị, ngoài cơ chế nhận diện của trình duyệt khi dùng Web Speech API.
- Chi tiết xem các tài liệu trong thư mục `legal/` (Terms of Use, Privacy Policy, Audio Recording Consent, Data Retention & Deletion, ...).

---

## 6. Kho đề (`prompts.json`)

Định dạng:

```json
{
  "version": 1,
  "note": "...",
  "prompts": [
    {
      "id": "gd-trai-nghiem-01",
      "title": "Tên đề",
      "topic": "Giáo dục",
      "level": "Trung bình",
      "phase": "practice",
      "note": "Mục tiêu luyện của đề",
      "turns": ["A: ...", "B: ..."]
    }
  ]
}
```

- Mỗi lượt bắt đầu bằng `A: ` hoặc `B: `, xen kẽ Việt và Anh.
- Chỉ các đề có `phase = "practice"` được hiển thị.
- **Đề pre-test và post-test dùng cho NCKH không được đưa vào file công khai này.**
- Số liệu trong các đề chỉ mang tính minh họa để luyện ghi chú, không phải số liệu thống kê chính thức.

---

## 7. Cấu hình tùy chọn

**Whisper Cloud:** mở **Cài đặt → Tùy chọn nâng cao (Online)**, nhập endpoint tương thích OpenAI (ví dụ `https://api.groq.com/openai/v1/audio/transcriptions`), API key và tên model (mặc định `whisper-large-v3-turbo`), rồi bấm **Lưu & kiểm tra**.

**Nút ủng hộ:** mở `index.html`, tìm `DONATE_CONFIG` ở đầu khối JS và tự điền `coffeeUrl` (link trang ủng hộ thật), `qrImage` (đường dẫn ảnh QR thật) và `transferNote`. Để trống thì phần tương ứng sẽ không hiện.

---

## 8. Hạn chế

- Lần đầu mở trang cần thời gian tải model TTS qua CDN, các lần sau nhanh hơn nhờ cache.
- Chất lượng giọng phụ thuộc giới hạn của các model nhẹ chạy trên trình duyệt (`Kokoro-82M`, `Piper`).
- Web Speech API ổn định nhất trên Chrome và Edge, Firefox và Safari có thể bị hạn chế.
- Whisper Cloud là dịch vụ bên thứ ba do người dùng tự chọn, có thể phát sinh chi phí và có chính sách dữ liệu riêng.

---

## 9. Tác giả và giấy phép

**Bùi Minh Khánh (Mika)**
[Facebook](https://www.facebook.com/BuiMinhKhanhAksnes/) · [Instagram](https://www.instagram.com/b.mkhanh_/) · [GitHub](https://github.com/MinhKhanh79/LuyenPhienDichDAV)

Phát hành theo [MIT License](LICENSE). Các thư viện bên thứ ba xem tại `legal/THIRD_PARTY_NOTICES.md`.
