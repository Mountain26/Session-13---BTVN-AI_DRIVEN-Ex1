# Answers – Session 13 Ex13 (CNTT2)

Dự án: `starter-booking-app` (đặt phòng họp). Review chạy ở hội thoại mới, chỉ đọc mã + chạy thử API trên DB tạm.

## 1. Biên bản review

Phạm vi review: `server/index.js`, `server/db.js`, `src/date.js`, `tests/`
Ngày review: 2026-12-30

| # | Phát hiện | Mức agent xếp | Đã kiểm bằng cách nào | Phân loại | Quyết định và lý do |
|---|---|---|---|---|---|
| 1 | `title`/`owner` không giới hạn độ dài, gửi 10000 ký tự vẫn 201 | Trung bình | Tự tái hiện bằng `evidence/repro.mjs` → 201 (`evidence/02-manual-repro.txt`) | đã xác nhận | Sửa: giới hạn 100 ký tự, có test trượt trước |
| 2 | Cho đặt lịch ở ngày quá khứ (2020-01-01 → 201) | Trung bình | Tự tái hiện bằng `evidence/repro.mjs` → 201 | đã xác nhận | Chưa sửa: test hiện có dùng lịch quá khứ để kiểm tra chặn huỷ/đổi lịch; thêm chặn làm trượt 3 test (đã thử) → cần thống nhất nghiệp vụ trước |
| 3 | `GET /api/bookings?owner=` (owner rỗng) trả toàn bộ lịch của mọi người | Thấp | Tự tái hiện → 200, trả hết danh sách | đã xác nhận | Ghi nhận; app chưa có đăng nhập nên đây là hành vi đã biết |
| 4 | `roomId` gửi dạng chuỗi `"1"` vẫn được nhận | Thấp | Tự tái hiện → 201 | tùy bối cảnh | Giữ: SQLite ép kiểu INTEGER nên dữ liệu vẫn đúng |
| 5 | Hàm xử lý POST `/api/bookings` dài, kiểm tra hợp lệ viết lẫn trong handler khó đọc | Thấp | Đọc mã | đã xác nhận | Refactor: tách `isValidBookingInput` và các hàm con |
| 6 | Không có giới hạn kích thước body request (đọc hết vào bộ nhớ) | Trung bình | Đọc mã vòng `for await` | chưa kiểm | Để sau, ngoài phạm vi bài |

## 2. Đầu vào sai đã thử tay

| Đầu vào | Kết quả |
|---|---|
| Owner chỉ có khoảng trắng | 400 (đúng) |
| Ngày không tồn tại 2031-02-30 | 400 (đúng) |
| Sai dạng ngày 10/01/2031 | 400 (đúng) |
| Giờ sai dạng 9:00 | 400 (đúng) |
| Body `null` | 400 (đúng) |
| Tiêu đề 10000 ký tự | 201 trước sửa → 400 sau sửa |
| Ngày quá khứ | 201 (phát hiện #2) |

## 3. Sửa lỗi

- Test trượt: `tests/review.api.test.js` – commit `test: failing test for overlong title/owner` (28 test, 27 pass, 1 fail – `evidence/01-tests-before-fix.txt`).
- Nguyên nhân: `isFilled` trong POST `/api/bookings` chỉ kiểm chuỗi không rỗng, không kiểm độ dài.
- Sửa: thêm điều kiện `value.length <= 100` – commit `fix: ...` (28/28 pass – `evidence/03-tests-after-fix.txt`).

## 4. Refactor

- Chỗ refactor: khối kiểm tra hợp lệ trong handler POST `/api/bookings` (`server/index.js`), tách thành `isValidDate`, `isFilledText`, `roomExists`, `isValidBookingInput`, hằng `MAX_TEXT_LENGTH`.
- Không sửa file test.
- Số test trước: 28 (28 pass). Số test sau: 28 (28 pass) – `evidence/04-tests-after-refactor.txt`.
- Bấm thử đường chính: chạy lại `evidence/repro.mjs` (đặt lịch hợp lệ 201, đầu vào sai 400, huỷ 404) – `evidence/05-main-path-after-refactor.txt`.
