# Music Talent — Lộ Trình Học Đàn Guitar Cho Người Mới Bắt Đầu

Website tĩnh xây dựng bằng **Astro** giúp người mới học đàn Guitar đi từ con số 0 đến tự tin đệm hát và độc lập chơi nhạc trong 16 tuần (~20 phút/ngày).

🌐 **Live Demo (GitHub Pages):** `https://luan1982000.github.io/music-talent/`

## Tính năng chính

- **Lộ trình 4 giai đoạn — 12 bài học chuẩn hóa** (lấy cảm hứng từ giáo trình JustinGuitar kết hợp đệm hát Acoustic V-Pop & US-UK):
  1. *Giai đoạn 1 (Tuần 1–3):* Làm quen đàn, lên dây chuẩn E-A-D-G-B-E, hợp âm mở đầu tiên (Em, Am, E, A, D) & nhịp 4/4.
  2. *Giai đoạn 2 (Tuần 4–7):* Bộ tứ hợp âm G-C-D-Em, điệu quạt "quốc dân" `D - D U - U D U`, Dm, Capo & nhịp 6/8.
  3. *Giai đoạn 3 (Tuần 8–12):* Rải dây Fingerstyle P-I-M-A, đọc Guitar TAB, lộ trình 3 bậc chinh phục hợp âm F chặn, chặt dây & Dynamic.
  4. *Giai đoạn 4 (Tuần 13–16):* Power Chords, Legato (Hammer-On / Pull-Off / Slide), âm giai Am Pentatonic solo & nhạc lý thực chiến trong tông.
- **Nhạc lý Guitar căn bản (`/theory`)**: 7 nốt nhạc & 12 nửa cung kèm bản đồ cần đàn 12 ngăn bấm nghe trực tiếp, trường độ nốt (tròn/trắng/đen/móc đơn/móc kép) + dấu lặng, phách & số chỉ nhịp (`4/4`, `3/4`, `6/8`, `2/4`) có âm thanh minh họa, công thức âm giai, cấu tạo hợp âm trưởng/thứ & bảng quy đổi Capo.
- **Thư viện 16 Hợp âm tương tác (`/chords`)**: Sơ đồ SVG sắc nét kèm nút **Nghe** phát âm thanh hợp âm mô phỏng bằng Web Audio API.
- **Kho 14 bài hát thực hành (`/songs`)**: Chọn lọc cả nhạc Việt và US-UK theo từng giai đoạn, kèm vòng hợp âm, mẫu quạt, Capo và liên kết mở nhanh Metronome đúng BPM.
- **Phòng tập tích hợp (`/tools`)**:
  - Máy đếm nhịp (Metronome 40–200 BPM, nhịp 4/4, 3/4, 6/8, Tap Tempo).
  - Bộ âm chuẩn lên dây 6 dây E-A-D-G-B-E (có chế độ tự lặp rảnh tay).
  - Đồng hồ luyện chuyển hợp âm 1 phút (One-Minute Changes) có lưu kỷ lục cá nhân.
- **Lưu tiến độ học tập cục bộ (`localStorage`)**: Đánh dấu bài học và bài tập thực hành đã xong trực tiếp trên trình duyệt.

## Chạy thử trên máy cá nhân

```bash
npm install
npm run dev
```

Mở trình duyệt tại `http://localhost:4321/music-talent/`.

## Deploy tự động lên GitHub Pages

Workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) sẽ tự động build và deploy mỗi khi push lên nhánh `main`.

> **Lưu ý bật GitHub Pages lần đầu:**
> Vào repo GitHub → **Settings** → **Pages** → mục **Build and deployment / Source**, chọn **GitHub Actions**.
