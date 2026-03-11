# DISC Training Game cho Chăm Sóc Khách Hàng

Đây là một tựa game tương tác trên nền tảng Web được xây dựng bằng Vanilla HTML, CSS, JavaScript nhằm giúp nhân viên Chăm Sóc Khách Hàng thực hành kỹ năng nhận diện tính cách khách hàng theo mô hình DISC.

## Tính Năng Nổi Bật
- **Ngân hàng câu hỏi Ngẫu nhiên**: Câu hỏi được xáo trộn luân phiên mỗi lần làm bài, chống ghi nhớ đáp án học vẹt.
- **Hệ thống Cảm xúc Khách hàng**: Trạng thái cảm xúc của khách được trực quan hóa (😄 -> 😡). Khách hàng sẽ phản ứng rung lắc và trở nên tức giận hơn mỗi khi nhân viên chọn sai cách giao tiếp.
- **Giao diện hiện đại**: Sử dụng Glassmorphism, CSS Variables, Animations mượt mà không cần Framework.
- **Hệ thống Tầng (Level)**: Game chia làm 4 độ khó tăng dần. Lên tầng cao sẽ có giới hạn thời gian (Timebomb).
- **Kỹ năng hỗ trợ (Skills)**: Người chơi có thể sử dụng các kỹ năng như:
  - 💡 **Gợi ý phân tích**: Đọc hướng dẫn tâm lý của khách.
  - ✂️ **Loại trừ 50/50**: Ẩn bớt các nhóm DISC sai.
  - ⏳ **Thêm thời gian**: Có thêm thời gian suy nghĩ ở các câu hỏi khó.

## Cách chạy dự án

Dự án không yêu cầu cài đặt Node.js hay Build tool (chạy Offline được do sử dụng Vanilla).

1. Clone repository này về máy tính của bạn.
2. Mở file `index.html` trực tiếp bằng bất kỳ trình duyệt nào (Chrome, Edge, Safari...).
3. HOẶC chạy một HTTP Server đơn giản từ thư mục giả định:
   ```bash
   python -m http.server 8000
   ```
   Sau đó truy cập `http://localhost:8000`

## Cách chia sẻ siêu nhanh (Không cần GitHub)
Trò chơi được code bằng Vanilla HTML/JS nên chạy trực tiếp độc lập không cần internet và có thể nén gửi đi nguyên bộ một cách dễ dàng.

1. Tìm file `disc-training-game_SOURCE.zip` trong ổ đĩa máy tính (mặc định tại `C:\Users\Administrator\.gemini\antigravity\scratch`).
2. Gửi thẳng file `.zip` này qua Zalo, Email, hoặc tải lên Google Drive cho đồng nghiệp / sếp.
3. Người nhận chỉ cần giải nén file `.zip` và click đúp chuột vào file `index.html` là ngay lập tức có thể chơi toàn màn hình trên máy của họ.

---

## Cách đưa dự án lên GitHub (Dành cho Lập trình viên)
1. Đăng nhập vào [GitHub](https://github.com/) và tạo một Repository mới (New Repo).
2. Thiết lập Repo Name (ví dụ: `disc-training-game`), để chế độ Public/Private và **KHÔNG** click chọn "Add a README file" hay ".gitignore".
3. Mở Terminal (Command Prompt / PowerShell) tại thư mục chứa code và chạy các lệnh sau:
   ```bash
   git branch -M main
   git remote add origin https://github.com/<tên-user-của-bạn>/<tên-repo-của-bạn>.git
   git push -u origin main
   ```
