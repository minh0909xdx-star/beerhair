# Kết nối AI tư vấn cơ bản cho HIKARI HAIR STUDIO

## Đã chuẩn bị
- `worker.js`: backend Cloudflare Worker gọi OpenAI Responses API; API key chỉ nằm trong secret của Cloudflare.
- Widget `chat-widget.js`: gửi câu hỏi tới backend, giữ tối đa 8 lượt hội thoại gần nhất.
- Dữ liệu bảng giá lấy từ `hikari-knowledge.json` trên GitHub.

## Cần hoàn tất trên tài khoản Cloudflare (không thể làm thay khi chưa được cấp quyền)
1. Đăng nhập https://dash.cloudflare.com/ và mở Workers & Pages.
2. Tạo Worker tên `hikari-chat-api`.
3. Dán toàn bộ nội dung file `worker.js`, rồi Deploy.
4. Vào Settings > Variables and Secrets, thêm:
   - Secret: `OPENAI_API_KEY` = API key tạo tại https://platform.openai.com/api-keys
   - Variable: `ALLOWED_ORIGIN` = `https://minh0909xdx-star.github.io`
   - Variable (tuỳ chọn): `OPENAI_MODEL` = `gpt-4.1-mini`
5. Redeploy Worker sau khi thêm biến. Sao chép URL dạng `https://hikari-chat-api.<ten-tai-khoan>.workers.dev`.
6. Trong `index.html`, thêm dòng sau trước script chat-widget.js:
   `<script>window.HIKARI_CHAT_API_URL="https://hikari-chat-api.<ten-tai-khoan>.workers.dev";</script>`
   Thay bằng URL Worker thật.
7. Commit/push, đợi GitHub Pages cập nhật và thử hỏi: “Nhuộm tóc giá bao nhiêu?”, “Salon mở cửa mấy giờ?”, “Tôi muốn đặt lịch”.

## Bảo mật và giới hạn
- Tuyệt đối không đặt OpenAI API key trong HTML/JS hoặc gửi key qua chat.
- Tạo API key và bật billing/credit phù hợp trong OpenAI Platform; ChatGPT Plus/Free không bao gồm API usage.
- Bản đầu là tư vấn AI cơ bản, chưa có hộp thư nhân viên, thông báo Telegram/Zalo, lưu lịch sử trên máy chủ hoặc chống spam nâng cao.
- Khi khách cần tư vấn chuyên sâu, AI hướng dẫn liên hệ số 0356.778.663 hoặc đặt lịch tại https://salonso.net/hikari-salon.
