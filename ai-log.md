# Nhật ký giao việc

## 1. Lời giao đã dùng

| Lần | Lời giao (chép nguyên văn) | Agent trả về gì | Bạn kiểm thế nào |
|---|---|---|---|
| 1 | "Review starter-booking-app (server/index.js, src/date.js, tests). Chỉ đọc, không sửa. Liệt kê ít nhất 5 phát hiện kèm mức độ và cách tái hiện." | 6 phát hiện: thiếu giới hạn độ dài, đặt lịch quá khứ, owner rỗng lộ dữ liệu, roomId chuỗi, handler POST khó đọc, không giới hạn body | Viết `evidence/repro.mjs` gọi API thật trên DB tạm, xác nhận #1–#4 |
| 2 | "Viết test trượt cho lỗi title/owner quá dài, chưa sửa code." | `tests/review.api.test.js` | Chạy `node --test`: 27 pass, 1 fail |
| 3 | "Sửa lỗi trên, giới hạn 100 ký tự." | Sửa `isFilled` trong `server/index.js` | `node --test`: 28/28 pass |
| 4 | "Refactor khối kiểm tra hợp lệ của POST /api/bookings, không sửa test." | Tách các hàm `isValidBookingInput`, `isFilledText`, `roomExists`, `isValidDate` | 28/28 pass, chạy lại repro |

## 2. Một chỗ agent làm lệch hoặc làm thiếu

- Lệch gì: Agent đề xuất sửa lỗi "đặt lịch quá khứ" trước, nhưng bản sửa làm trượt 3 test cũ (huỷ/đổi lịch đã qua cần tạo lịch quá khứ qua API).
- Phát hiện bằng cách nào: Chạy toàn bộ `node --test` sau khi sửa: 25 pass, 3 fail.
- Đã xử lý và kiểm lại ra sao: Hoàn tác, ghi lỗi này vào biên bản là "cần thống nhất nghiệp vụ", chuyển sang sửa lỗi độ dài; chạy lại 28/28 pass.
