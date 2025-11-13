# 📚 Book Collection Manager

Book Collection Manager - Web app quản lý bộ sưu tập sách cá nhân

## 🚀 Features

- ✅ **CRUD Operations**: Create, Read, Update, Delete books
- 🔍 **Search**: Tìm kiếm sách theo tiêu đề
- 🏷️ **Filter**: Lọc sách theo thẻ (tags)
- 📊 **Sort**: Sắp xếp sách A→Z hoặc Z→A
- 📱 **Responsive**: Giao diện thân thiện trên mọi thiết bị

## 🛠️ Tech Stack

- **Frontend & Backend**: Next.js 16.0.2 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4.x
- **Database**: Supabase (PostgreSQL)
- **Deployment**: Vercel

## 📋 Prerequisites

- Node.js 18+ 
- npm hoặc yarn
- Supabase account (free tier)

## 🔧 Installation

### 1. Clone repository
```bash
git clone <your-repo-url>
cd book-collection
```

### 2. Install dependencies
```bash
npm install
```

### 3. Setup Supabase

a. Đăng ký tài khoản tại [supabase.com](https://supabase.com)

b. Tạo project mới

c. Vào SQL Editor và chạy script sau:

```sql
-- Create books table
CREATE TABLE books (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  author TEXT NOT NULL,
  tags TEXT[],
  cover_image TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create indexes
CREATE INDEX idx_books_title ON books(title);
CREATE INDEX idx_books_tags ON books USING GIN(tags);

-- Create trigger for updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_books_updated_at 
  BEFORE UPDATE ON books
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();
```

### 4. Configure environment variables

Tạo file `.env.local` trong root folder:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

Lấy thông tin từ: **Supabase Dashboard → Settings → API**

### 5. Run development server
```bash
npm run dev
```

### 6. Open browser

Truy cập [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
book-collection/
├── app/
│   ├── api/
│   │   └── books/
│   │       ├── route.ts           # GET all, POST create
│   │       └── [id]/route.ts      # GET, PUT, DELETE by ID
│   ├── books/
│   │   ├── new/page.tsx           # Add new book
│   │   └── [id]/page.tsx          # Edit book
│   ├── components/
│   │   ├── BookCard.tsx           # Book display card
│   │   ├── BookForm.tsx           # Reusable form
│   │   ├── SearchBar.tsx          # Search component
│   │   └── FilterSort.tsx         # Filter & sort
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx                   # Home page (Book list)
├── lib/
│   ├── supabase.ts                # Supabase client
│   └── types.ts                   # TypeScript types
├── .env.local                     # Environment variables
└── package.json
```

## 🎯 Usage

### Thêm sách mới
1. Click nút "Thêm sách mới"
2. Điền thông tin (Title và Author là bắt buộc)
3. Click "Thêm sách"

### Tìm kiếm sách
- Gõ từ khóa vào ô tìm kiếm
- Kết quả hiển thị real-time

### Lọc theo thẻ
- Chọn tag từ dropdown "Lọc theo thẻ"
- Chỉ hiển thị sách có tag đó

### Sắp xếp
- Chọn A→Z hoặc Z→A từ dropdown "Sắp xếp"

### Chỉnh sửa sách
1. Click nút "Chỉnh sửa" trên card sách
2. Cập nhật thông tin
3. Click "Cập nhật sách"

### Xóa sách
1. Click nút "Xóa" trên card sách
2. Xác nhận trong dialog
3. Sách sẽ bị xóa vĩnh viễn

## 🚀 Deployment

### Deploy to Vercel

1. Push code lên GitHub
2. Truy cập [vercel.com](https://vercel.com)
3. Import repository
4. Add environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
5. Deploy!

## 📝 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/books` | Lấy tất cả sách (có search, filter, sort) |
| POST | `/api/books` | Tạo sách mới |
| GET | `/api/books/[id]` | Lấy chi tiết sách |
| PUT | `/api/books/[id]` | Cập nhật sách |
| DELETE | `/api/books/[id]` | Xóa sách |

### Query Parameters

```
GET /api/books?search=clean&tag=Programming&sort=asc
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is for educational purposes (SDN302 Practical Exam - Fall 2025)

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org)
- [Supabase](https://supabase.com)
- [Vercel](https://vercel.com)
- [Tailwind CSS](https://tailwindcss.com)

