# Phan Hoang Nam · portfolio

Personal portfolio site: genomics, single-cell and spatial transcriptomics, molecular dynamics, and virtual cell models of cancer.

Live site: https://129namworkkk.github.io

## Files

| File | What it holds |
| --- | --- |
| `content.js` | **All the text on the site.** Edit this to update anything. |
| `index.html` | Page layout and the title/description shown in Google and link previews. |
| `assets/css/style.css` | Colours, fonts, spacing. |
| `assets/js/main.js` | Draws the page from `content.js`, plus the particle and DNA-helix effects. |
| `assets/img/` | Your photo and any images. |
| `assets/cv/` | Your CV as a PDF. |

No build step: open `index.html` in a browser to preview it on your computer.

## Cách cập nhật portfolio (tiếng Việt)

**Sửa chữ (dự án, bài báo, kinh nghiệm, liên hệ…)**
1. Trên GitHub, mở file `content.js` và bấm biểu tượng bút chì (Edit).
2. Sửa nội dung giữa các dấu nháy `"..."`. Mỗi mục trong danh sách cách nhau bằng dấu phẩy.
3. Bấm **Commit changes**. Khoảng 1–2 phút sau, trang web tự cập nhật.

**Paper notes (blog):** mỗi bài là một file Markdown trong `notes/posts/`. Đầu file có khối giữa hai dòng `---` (title, authors, journal, year, date, doi, link, tags, summary): đó là thẻ ngoài trang chủ. Phần bên dưới là bài viết (dùng `## ` cho tiêu đề mục).
- Sửa bài: mở file trên GitHub, bấm bút chì, sửa, **Commit changes**.
- Thêm bài: vào `notes/posts`, **Add file → Create new file**, đặt tên kiểu `ten-bai.md`, chép khối đầu của một bài có sẵn rồi viết. Bài có `date` mới nhất hiện đầu tiên.
- Sau khi commit, GitHub tự dựng lại danh sách (`notes/index.json`) trong khoảng một phút; trang cập nhật thêm 1–2 phút nữa.

**Thêm bài báo mới (bài bạn là tác giả):** chép một khối `{ year: ..., title: ..., authors: ..., venue: ..., doi: ... }` trong `publications`, dán lên đầu danh sách rồi sửa. Tên bạn tự được in đậm.

**Đổi ảnh chân dung:** vào thư mục `assets/img`, chọn **Add file → Upload files**, tải ảnh PNG đã tách nền lên (ví dụ `portrait.png`). Sau đó trong `content.js` sửa thành `photo: "assets/img/portrait.png"`.

**Gắn file CV:** tải file PDF vào `assets/cv`, rồi sửa `cv: "assets/cv/ten-file.pdf"`. Khi chưa có CV, nút Download CV tự ẩn.

**Nếu trang bị trắng sau khi sửa:** thường là do thiếu một dấu phẩy hoặc dấu nháy trong `content.js`. Mở tab **History** của file để xem lần sửa gần nhất, hoặc nhờ Claude sửa giúp.

## Thêm giải thưởng

Trong `content.js`, mục `awards`: chép một khối `{ ... }` có sẵn lên đầu danh sách rồi sửa `rank` (chữ trên huy hiệu, ví dụ "2nd"), `title`, `org`, `when`, `text`. Ảnh để trong `assets/img/` rồi ghi đường dẫn vào `image` (để `""` nếu không có ảnh). `link` là tuỳ chọn.
