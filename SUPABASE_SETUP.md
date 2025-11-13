# 🚀 Hướng dẫn Setup Supabase cho Book Collection Manager

## Bước 1: Tạo Supabase Account

1. Truy cập [https://supabase.com](https://supabase.com)
2. Click "Start your project"
3. Sign up với GitHub hoặc email

## Bước 2: Tạo Project Mới

1. Click "New Project"
2. Điền thông tin:
   - **Name**: book-collection (hoặc tên bạn muốn)
   - **Database Password**: Chọn mật khẩu mạnh (lưu lại để sau này dùng)
   - **Region**: Chọn gần bạn nhất (ví dụ: Southeast Asia)
   - **Pricing Plan**: Free
3. Click "Create new project"
4. Đợi 1-2 phút để Supabase khởi tạo database

## Bước 3: Tạo Table `books`

1. Trong Supabase Dashboard, click vào **SQL Editor** (bên trái)
2. Click "New query"
3. Copy toàn bộ code từ file `supabase-schema.sql` và paste vào editor
4. Click "Run" hoặc nhấn Ctrl+Enter
5. Kiểm tra kết quả - phải thấy thông báo thành công

## Bước 4: Lấy API Keys

1. Click vào **Settings** (icon bánh răng) ở sidebar trái
2. Click **API** trong menu Settings
3. Copy 2 giá trị sau:
   - **Project URL** (ví dụ: https://abcdefgh.supabase.co)
   - **anon public** key (key dài, bắt đầu với "eyJ...")

⚠️ **Chú ý**: Đừng lấy nhầm `service_role` key!

## Bước 5: Cấu hình Environment Variables

1. Mở file `.env.local` trong project
2. Thay thế các giá trị:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGc...your-actual-key-here
```

3. Save file

## Bước 6: Test Connection

1. Restart dev server:
```bash
# Dừng server (Ctrl+C)
npm run dev
```

2. Mở browser tại http://localhost:3000
3. Nếu thấy trang chủ và không có lỗi => Setup thành công! 🎉

## Bước 7: Thêm dữ liệu mẫu (Optional)

### Cách 1: Qua SQL Editor

1. Vào SQL Editor
2. Chạy câu lệnh:

```sql
INSERT INTO books (title, author, tags) VALUES
  ('Clean Code', 'Robert C. Martin', ARRAY['Programming', 'Software Engineering']),
  ('The Pragmatic Programmer', 'Andrew Hunt', ARRAY['Programming', 'Best Practices']);
```

### Cách 2: Qua Web App

1. Truy cập http://localhost:3000
2. Click "Thêm sách mới"
3. Điền thông tin và submit

## Troubleshooting

### ❌ Lỗi: "Invalid API key"
- Kiểm tra lại key trong `.env.local`
- Đảm bảo không có khoảng trắng thừa
- Restart dev server

### ❌ Lỗi: "Table does not exist"
- Chạy lại SQL schema trong SQL Editor
- Kiểm tra tên table phải là `books` (chữ thường)

### ❌ Không kết nối được
- Kiểm tra internet
- Kiểm tra Project URL đúng
- Restart Supabase project trong dashboard

## Kiểm tra Database

### Xem dữ liệu trong Supabase

1. Click **Table Editor** ở sidebar
2. Click vào table `books`
3. Xem tất cả records

### Query thủ công

SQL Editor:
```sql
-- Xem tất cả sách
SELECT * FROM books;

-- Xem số lượng sách
SELECT COUNT(*) FROM books;

-- Tìm sách theo tag
SELECT * FROM books WHERE 'Programming' = ANY(tags);
```

## 🎯 Checklist Setup

- [ ] Tạo Supabase account
- [ ] Tạo project mới
- [ ] Chạy SQL schema (tạo table books)
- [ ] Copy Project URL
- [ ] Copy anon key
- [ ] Update .env.local
- [ ] Restart dev server
- [ ] Test ứng dụng tại localhost:3000
- [ ] Thêm sách mẫu
- [ ] Test CRUD operations

## 📚 Resources

- [Supabase Documentation](https://supabase.com/docs)
- [Supabase JavaScript Client](https://supabase.com/docs/reference/javascript/introduction)
- [PostgreSQL Array Functions](https://www.postgresql.org/docs/current/functions-array.html)

---

**Nếu gặp vấn đề, hãy kiểm tra:**
1. Console trong browser (F12) để xem lỗi
2. Terminal nơi chạy `npm run dev`
3. Supabase Logs trong Dashboard
