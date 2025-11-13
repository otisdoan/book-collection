# TÀI LIỆU DỰ ÁN – SDN302 PRACTICAL EXAM (FALL 2025)

## Đề tài: Book Collection Manager Web App

---

## 1. GIỚI THIỆU DỰ ÁN

### 1.1. Tổng quan
Ứng dụng **Book Collection Manager** là một web app giúp người dùng quản lý bộ sưu tập sách cá nhân.

### 1.2. Chức năng chính
Người dùng có thể:
- ✅ Xem danh sách tất cả các sách
- 🔍 Tìm kiếm, lọc và sắp xếp sách
- ➕ Thêm, chỉnh sửa và xóa thông tin sách

### 1.3. Kiến trúc
Ứng dụng bao gồm cả:
- **Frontend & Backend**: Next.js Full-Stack Framework
  - Next.js App Router cho routing
  - API Routes cho backend endpoints
  - Server Components và Client Components
- **Database**: Supabase (PostgreSQL)
  - Real-time capabilities
  - Built-in authentication
  - RESTful API tự động
- **Deployment**: Vercel (Frontend) + Supabase (Database)

---

## 2. MỤC TIÊU

| STT | Mục tiêu | Mô tả |
|-----|----------|-------|
| 1 | **CRUD Operations** | Xây dựng ứng dụng quản lý sách có đầy đủ CRUD (Create, Read, Update, Delete) |
| 2 | **Database Integration** | Thực hiện kết nối cơ sở dữ liệu để lưu trữ thông tin sách |
| 3 | **User Interface** | Hoàn thiện giao diện thân thiện, dễ sử dụng |
| 4 | **Deployment** | Deploy ứng dụng online và nộp link GitHub kèm báo cáo |

---

## 3. YÊU CẦU CHỨC NĂNG

### 3.1. Trang chính (Danh sách sách)

#### 3.1.1. Hiển thị thông tin sách
Danh sách tất cả sách với các thông tin:

| Trường | Loại | Bắt buộc | Mô tả |
|--------|------|----------|-------|
| **Title** (Tiêu đề) | String | ✅ Bắt buộc | Tên sách |
| **Author** (Tác giả) | String | ✅ Bắt buộc | Tên tác giả |
| **Tags** (Thẻ) | Array[String] | ⭕ Tùy chọn | Ví dụ: IT, Programming, Fiction, v.v. |
| **Cover Image** (Ảnh bìa) | String/URL | ⭕ Tùy chọn | URL hoặc path đến ảnh bìa |

#### 3.1.2. Chức năng trên trang chính
1. **Tìm kiếm sách theo tiêu đề**
   - Input search box
   - Real-time filtering
   - Case-insensitive search

2. **Lọc sách theo thẻ (Tags)**
   - Dropdown hoặc checkbox filters
   - Multi-select tags
   - Dynamic filtering

3. **Sắp xếp sách theo tiêu đề**
   - A → Z (Ascending)
   - Z → A (Descending)

---

### 3.2. Tạo sách mới (Create)

#### 3.2.1. Form thêm sách mới
Người dùng có thể thêm sách mới với các trường:

```
📝 Form Fields:
├── Title (bắt buộc) *
├── Author (bắt buộc) *
├── Tags (tùy chọn)
└── Cover Image (tùy chọn)
```

#### 3.2.2. Validation Rules
- **Title**: Không được để trống, min 1 ký tự
- **Author**: Không được để trống, min 1 ký tự
- **Tags**: Có thể để trống hoặc nhiều tags
- **Cover Image**: URL hợp lệ hoặc upload file

#### 3.2.3. User Flow
```
[Button "Add New Book"] 
    ↓
[Form Modal/Page]
    ↓
[Fill Information]
    ↓
[Validation]
    ↓
[Save to Database]
    ↓
[Redirect to Book List]
```

---

### 3.3. Chỉnh sửa sách (Update)

#### 3.3.1. Truy cập chỉnh sửa
- Nhấn vào một cuốn sách để mở trang/modal chỉnh sửa
- Hoặc nút "Edit" trên mỗi book card

#### 3.3.2. Chức năng
- Cho phép cập nhật: **Title**, **Author**, **Tags**, **Cover Image**
- Pre-fill dữ liệu hiện tại vào form
- Validation tương tự form tạo mới

#### 3.3.3. User Flow
```
[Click on Book Card / Edit Button]
    ↓
[Edit Form (Pre-filled)]
    ↓
[Modify Information]
    ↓
[Validation]
    ↓
[Update Database]
    ↓
[Redirect to Book List]
```

---

### 3.4. Xóa sách (Delete)

#### 3.4.1. Chức năng
- Cho phép xóa sách khỏi danh sách
- **Hiển thị hộp thoại xác nhận trước khi xóa** (quan trọng!)

#### 3.4.2. User Flow
```
[Click Delete Button]
    ↓
[Confirmation Dialog]
    ├── "Are you sure?" message
    ├── [Cancel] button
    └── [Confirm Delete] button
        ↓
    [Delete from Database]
        ↓
    [Update UI / Refresh List]
```

#### 3.4.3. UX Considerations
- ⚠️ Warning message rõ ràng
- 🔄 Có thể undo (optional but recommended)
- ✅ Feedback sau khi xóa thành công

---

## 4. CÔNG NGHỆ SỬ DỤNG

### 4.1. Frontend & Backend Stack
```json
{
  "framework": "Next.js 16.0.2 (Full-Stack)",
  "language": "TypeScript",
  "ui-library": "React 19.2.0",
  "styling": "Tailwind CSS 4.x",
  "database": "Supabase (PostgreSQL)",
  "orm": "Supabase Client JS"
}
```

### 4.2. Supabase Features
- **PostgreSQL Database**: Relational database với schema management
- **Auto-generated APIs**: RESTful API tự động từ schema
- **Real-time subscriptions**: Live data updates
- **Storage**: File/image upload cho book covers
- **Authentication**: Built-in user auth (optional cho project này)
- **Row Level Security**: Database security policies

### 4.3. Cấu trúc thư mục đề xuất
```
book-collection/
├── app/
│   ├── api/                 # Next.js API Routes (Backend)
│   │   └── books/
│   │       ├── route.ts     # GET all, POST create
│   │       └── [id]/
│   │           └── route.ts # GET, PUT, DELETE by ID
│   ├── books/               # Book pages
│   │   ├── [id]/
│   │   │   └── page.tsx     # Book detail/edit page
│   │   └── new/
│   │       └── page.tsx     # Add new book page
│   ├── components/          # React components
│   │   ├── BookCard.tsx
│   │   ├── BookForm.tsx
│   │   ├── SearchBar.tsx
│   │   └── FilterSort.tsx
│   ├── globals.css          # Global styles
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Home page (Book list)
├── lib/
│   ├── supabase.ts          # Supabase client config
│   └── types.ts             # TypeScript types
├── public/                  # Static assets
├── .env.local               # Environment variables
├── eslint.config.mjs        # ESLint configuration
├── next.config.ts           # Next.js configuration
├── package.json             # Dependencies
├── postcss.config.mjs       # PostCSS configuration
├── tsconfig.json            # TypeScript configuration
└── README.md                # Project documentation
```

### 4.4. Dependencies
```json
{
  "dependencies": {
    "react": "19.2.0",
    "react-dom": "19.2.0",
    "next": "16.0.2",
    "@supabase/supabase-js": "^2.39.0",
    "@supabase/ssr": "^0.0.10"
  },
  "devDependencies": {
    "typescript": "^5",
    "tailwindcss": "^4",
    "@types/node": "^20",
    "@types/react": "^19",
    "@types/react-dom": "^19"
  }
}
```

### 4.5. Cài đặt Supabase
```bash
npm install @supabase/supabase-js
```

---

## 5. SUPABASE DATABASE SETUP

### 5.1. Book Table Schema (SQL)
```sql
-- Create books table in Supabase
CREATE TABLE books (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  author TEXT NOT NULL,
  tags TEXT[],                    -- Array of strings
  cover_image TEXT,               -- URL to image
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create index for faster search
CREATE INDEX idx_books_title ON books(title);
CREATE INDEX idx_books_tags ON books USING GIN(tags);

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Create trigger
CREATE TRIGGER update_books_updated_at 
  BEFORE UPDATE ON books
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();
```

### 5.2. TypeScript Interface
```typescript
export interface Book {
  id: string;              // UUID from Supabase
  title: string;           // Required
  author: string;          // Required
  tags?: string[];         // Optional array
  cover_image?: string;    // Optional (Supabase Storage URL)
  created_at: string;      // ISO timestamp
  updated_at: string;      // ISO timestamp
}

export interface CreateBookDTO {
  title: string;
  author: string;
  tags?: string[];
  cover_image?: string;
}

export interface UpdateBookDTO {
  title?: string;
  author?: string;
  tags?: string[];
  cover_image?: string;
}
```

### 5.3. Supabase Client Configuration
```typescript
// lib/supabase.ts
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
```

---

## 6. API ROUTES (Next.js + Supabase)

### 6.1. RESTful API Design với Next.js App Router

| Method | Endpoint | Description | Implementation |
|--------|----------|-------------|----------------|
| `GET` | `/api/books` | Lấy tất cả sách (có search, filter, sort) | `app/api/books/route.ts` |
| `POST` | `/api/books` | Tạo sách mới | `app/api/books/route.ts` |
| `GET` | `/api/books/[id]` | Lấy sách theo ID | `app/api/books/[id]/route.ts` |
| `PUT` | `/api/books/[id]` | Cập nhật sách | `app/api/books/[id]/route.ts` |
| `DELETE` | `/api/books/[id]` | Xóa sách | `app/api/books/[id]/route.ts` |

### 6.2. Query Parameters
```
GET /api/books?search=clean&tag=Programming&sort=asc
```

### 6.3. Sample API Implementation

#### GET & POST `/api/books`
```typescript
// app/api/books/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const search = searchParams.get('search');
  const tag = searchParams.get('tag');
  const sort = searchParams.get('sort') || 'asc';

  let query = supabase.from('books').select('*');

  // Search by title
  if (search) {
    query = query.ilike('title', `%${search}%`);
  }

  // Filter by tag
  if (tag) {
    query = query.contains('tags', [tag]);
  }

  // Sort by title
  query = query.order('title', { ascending: sort === 'asc' });

  const { data, error } = await query;

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data);
}

export async function POST(request: NextRequest) {
  const body = await request.json();

  const { data, error } = await supabase
    .from('books')
    .insert([body])
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data, { status: 201 });
}
```

#### GET, PUT, DELETE `/api/books/[id]`
```typescript
// app/api/books/[id]/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const { data, error } = await supabase
    .from('books')
    .select('*')
    .eq('id', params.id)
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 404 });
  }

  return NextResponse.json(data);
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const body = await request.json();

  const { data, error } = await supabase
    .from('books')
    .update(body)
    .eq('id', params.id)
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data);
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const { error } = await supabase
    .from('books')
    .delete()
    .eq('id', params.id);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}
```

---

## 7. UI/UX REQUIREMENTS

### 7.1. Layout Components
1. **Header/Navigation**
   - Logo/Brand name
   - Search bar
   - "Add New Book" button

2. **Filters & Sort Section**
   - Tag filters (dropdown/checkboxes)
   - Sort dropdown (A-Z, Z-A)

3. **Book Grid/List**
   - Card-based layout
   - Responsive grid (1-4 columns)
   - Book cover, title, author, tags

4. **Book Card Actions**
   - Edit button
   - Delete button
   - Click to view details

### 7.2. Responsive Design
- 📱 Mobile: 1 column
- 📱 Tablet: 2-3 columns
- 💻 Desktop: 3-4 columns

### 7.3. UI States
- ⏳ Loading state
- ✅ Success messages
- ❌ Error handling
- 📭 Empty state (no books)

---

## 8. DEPLOYMENT

### 8.1. Hosting Options
1. **Vercel** (Recommended for Next.js)
   - Automatic deployments
   - Zero configuration
   - Free tier available

2. **Netlify**
   - Easy setup
   - Continuous deployment
   - Free tier

3. **Railway/Render**
   - Full-stack support
   - Database hosting

### 8.2. Environment Variables
Tạo file `.env.local` trong root project:
```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key

# Optional: Supabase Storage for images
NEXT_PUBLIC_SUPABASE_STORAGE_BUCKET=book-covers
```

**Lấy thông tin từ Supabase:**
1. Đăng nhập vào [supabase.com](https://supabase.com)
2. Chọn project của bạn
3. Vào Settings → API
4. Copy `URL` và `anon/public` key

---

## 9. DEVELOPMENT ROADMAP

### Phase 1: Setup & Basic Structure ✅
- [x] Initialize Next.js project
- [x] Setup Tailwind CSS
- [x] Create basic layout

### Phase 2: Supabase Setup & API
- [ ] Tạo Supabase project
- [ ] Tạo `books` table với SQL schema
- [ ] Cấu hình environment variables
- [ ] Cài đặt `@supabase/supabase-js`
- [ ] Tạo Supabase client config
- [ ] Implement Next.js API routes
- [ ] Test CRUD operations với Supabase

### Phase 3: Frontend Features
- [ ] Create Book List page
- [ ] Implement Add Book form
- [ ] Implement Edit Book form
- [ ] Implement Delete confirmation
- [ ] Add Search functionality
- [ ] Add Filter by tags
- [ ] Add Sort functionality

### Phase 4: UI/UX Polish
- [ ] Responsive design
- [ ] Loading states
- [ ] Error handling
- [ ] Form validation
- [ ] Toast notifications

### Phase 5: Deployment
- [ ] Setup deployment pipeline
- [ ] Configure environment variables
- [ ] Deploy to production
- [ ] Test production build

### Phase 6: Documentation
- [ ] Update README
- [ ] Create user guide
- [ ] Write technical documentation
- [ ] Prepare GitHub repository

---

## 10. TESTING CHECKLIST

### 10.1. Functional Testing
- [ ] ✅ Create new book
- [ ] ✅ Read/Display all books
- [ ] ✅ Update existing book
- [ ] ✅ Delete book with confirmation
- [ ] 🔍 Search by title
- [ ] 🏷️ Filter by tags
- [ ] 📊 Sort A-Z and Z-A

### 10.2. UI/UX Testing
- [ ] Responsive on mobile
- [ ] Responsive on tablet
- [ ] Responsive on desktop
- [ ] Form validation works
- [ ] Error messages clear
- [ ] Loading states visible

### 10.3. Edge Cases
- [ ] Empty database
- [ ] Very long titles/authors
- [ ] Special characters in input
- [ ] Invalid image URLs
- [ ] Network errors

---

## 11. SUBMISSION REQUIREMENTS

### 11.1. GitHub Repository
- ✅ Clean code structure
- ✅ Meaningful commit messages
- ✅ Updated README.md
- ✅ .gitignore configured
- ✅ No sensitive data committed

### 11.2. Documentation
- 📄 Project overview
- 🚀 Setup instructions
- 📝 API documentation (if applicable)
- 🖼️ Screenshots/Demo
- 🔗 Live deployment link

### 11.3. Demo
- 🌐 Working live URL
- 📹 Video walkthrough (optional)
- 📊 All features functional

---

## 12. RESOURCES & REFERENCES

### 12.1. Official Documentation
- [Next.js Documentation](https://nextjs.org/docs)
- [Supabase Documentation](https://supabase.com/docs)
- [React Documentation](https://react.dev/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)

### 12.2. Tutorials
- [Next.js App Router Tutorial](https://nextjs.org/learn)
- [Supabase with Next.js](https://supabase.com/docs/guides/getting-started/quickstarts/nextjs)
- [Supabase JavaScript Client](https://supabase.com/docs/reference/javascript/introduction)
- [Tailwind CSS Tutorial](https://tailwindcss.com/docs/installation)

---

## 13. GETTING STARTED

### 13.1. Installation
```bash
# Clone repository
git clone https://github.com/yourusername/book-collection.git

# Navigate to project
cd book-collection

# Install dependencies
npm install

# Install Supabase client
npm install @supabase/supabase-js

# Create .env.local file and add Supabase credentials
# NEXT_PUBLIC_SUPABASE_URL=your-url
# NEXT_PUBLIC_SUPABASE_ANON_KEY=your-key

# Run development server
npm run dev
```

### 13.2. Supabase Setup
```bash
# 1. Tạo account tại https://supabase.com
# 2. Tạo new project
# 3. Vào SQL Editor và chạy schema từ phần 5.1
# 4. Copy URL và anon key vào .env.local
# 5. Test connection
```

### 13.3. Development
```bash
# Open http://localhost:3000 in browser
# Edit app/page.tsx to start development
```

### 13.4. Build & Deploy
```bash
# Build for production
npm run build

# Start production server
npm start

# Deploy to Vercel (automatic if connected to GitHub)
# Vercel will auto-detect Next.js and deploy
# Don't forget to add environment variables in Vercel dashboard
```

---

## 14. CONTACT & SUPPORT

- 📧 Email: your.email@example.com
- 🐙 GitHub: https://github.com/yourusername/book-collection
- 🌐 Live Demo: https://your-app.vercel.app

---

## 15. LICENSE

This project is created for SDN302 Practical Exam - Fall 2025

---

**Last Updated**: November 13, 2025
**Version**: 1.0.0
**Status**: ✅ In Development

---

## APPENDIX A: Sample Book Data

```json
[
  {
    "id": "1",
    "title": "Clean Code",
    "author": "Robert C. Martin",
    "tags": ["Programming", "Software Engineering"],
    "coverImage": "https://example.com/clean-code.jpg"
  },
  {
    "id": "2",
    "title": "The Pragmatic Programmer",
    "author": "Andrew Hunt, David Thomas",
    "tags": ["Programming", "Best Practices"],
    "coverImage": "https://example.com/pragmatic.jpg"
  },
  {
    "id": "3",
    "title": "Introduction to Algorithms",
    "author": "Thomas H. Cormen",
    "tags": ["Algorithms", "Computer Science"],
    "coverImage": "https://example.com/algorithms.jpg"
  }
]
```

---

## APPENDIX B: Code Snippets

### Supabase Client Setup
```typescript
// lib/supabase.ts
import { createClient } from '@supabase/supabase-js';
import { Database } from './database.types';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey);
```

### Sample Book Component with Supabase
```typescript
// app/components/BookCard.tsx
'use client';

import { Book } from '@/lib/types';
import { useState } from 'react';

interface BookCardProps {
  book: Book;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function BookCard({ book, onEdit, onDelete }: BookCardProps) {
  const [showConfirm, setShowConfirm] = useState(false);

  const handleDelete = () => {
    setShowConfirm(true);
  };

  const confirmDelete = async () => {
    await onDelete(book.id);
    setShowConfirm(false);
  };

  return (
    <>
      <div className="border rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow">
        {book.cover_image && (
          <img 
            src={book.cover_image} 
            alt={book.title} 
            className="w-full h-48 object-cover rounded-md mb-3" 
          />
        )}
        <h3 className="text-xl font-bold mt-2">{book.title}</h3>
        <p className="text-gray-600">{book.author}</p>
        {book.tags && book.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-2">
            {book.tags.map(tag => (
              <span 
                key={tag} 
                className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
        <div className="flex gap-2 mt-4">
          <button 
            onClick={() => onEdit(book.id)} 
            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded transition-colors"
          >
            Edit
          </button>
          <button 
            onClick={handleDelete} 
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded transition-colors"
          >
            Delete
          </button>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {showConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-xl">
            <h3 className="text-lg font-bold mb-4">Xác nhận xóa</h3>
            <p className="mb-6">Bạn có chắc chắn muốn xóa sách "{book.title}"?</p>
            <div className="flex gap-2 justify-end">
              <button 
                onClick={() => setShowConfirm(false)}
                className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
              >
                Hủy
              </button>
              <button 
                onClick={confirmDelete}
                className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
              >
                Xóa
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
```

### Fetch Books from Supabase (Client Component)
```typescript
// app/page.tsx
'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { Book } from '@/lib/types';
import BookCard from './components/BookCard';

export default function Home() {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    const { data, error } = await supabase
      .from('books')
      .select('*')
      .order('title', { ascending: true });

    if (data) {
      setBooks(data);
    }
    setLoading(false);
  };

  const handleDelete = async (id: string) => {
    await supabase.from('books').delete().eq('id', id);
    fetchBooks(); // Refresh list
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6">Book Collection</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {books.map(book => (
          <BookCard 
            key={book.id} 
            book={book}
            onEdit={(id) => console.log('Edit', id)}
            onDelete={handleDelete}
          />
        ))}
      </div>
    </div>
  );
}
```

---

**End of Documentation**
