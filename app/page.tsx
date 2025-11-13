// Home Page - Book Collection List with Search, Filter, and Sort
'use client';

import { useEffect, useState, useCallback } from 'react';
import { Book, SortOrder } from '@/lib/types';
import BookCard from './components/BookCard';
import SearchBar from './components/SearchBar';
import FilterSort from './components/FilterSort';
import Link from 'next/link';

export default function Home() {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTag, setSelectedTag] = useState('');
  const [sortOrder, setSortOrder] = useState<SortOrder>('asc');
  const [availableTags, setAvailableTags] = useState<string[]>([]);

  const fetchBooks = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (searchTerm) params.append('search', searchTerm);
      if (selectedTag) params.append('tag', selectedTag);
      params.append('sort', sortOrder);

      const response = await fetch(`/api/books?${params.toString()}`);
      const data = await response.json();
      
      if (response.ok) {
        setBooks(data);
        
        // Extract unique tags from all books
        const tags = new Set<string>();
        data.forEach((book: Book) => {
          book.tags?.forEach(tag => tags.add(tag));
        });
        setAvailableTags(Array.from(tags).sort());
      }
    } catch (error) {
      console.error('Error fetching books:', error);
    } finally {
      setLoading(false);
    }
  }, [searchTerm, selectedTag, sortOrder]);

  useEffect(() => {
    fetchBooks();
  }, [fetchBooks]);

  const handleDelete = async (id: string) => {
    try {
      const response = await fetch(`/api/books/${id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        fetchBooks(); // Refresh the list
      }
    } catch (error) {
      console.error('Error deleting book:', error);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-6">
          <div className="flex justify-between items-center">
            <h1 className="text-3xl font-bold text-gray-900">
              📚 Book Collection Manager
            </h1>
            <Link
              href="/books/new"
              className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-medium transition-colors"
            >
              ➕ Thêm sách mới
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 container mx-auto px-4 py-8">
        {/* Search and Filter Section */}
        <div className="bg-white p-6 rounded-lg shadow-sm mb-8 space-y-4">
          <SearchBar
            onSearch={setSearchTerm}
            initialValue={searchTerm}
          />
          <FilterSort
            availableTags={availableTags}
            selectedTag={selectedTag}
            sortOrder={sortOrder}
            onTagChange={setSelectedTag}
            onSortChange={setSortOrder}
          />
        </div>

        {/* Books Grid */}
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
              <p className="text-gray-600">Đang tải sách...</p>
            </div>
          </div>
        ) : books.length === 0 ? (
          <div className="bg-white rounded-lg shadow-sm p-12 text-center">
            <div className="text-6xl mb-4">📚</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Chưa có sách nào
            </h3>
            <p className="text-gray-600 mb-6">
              {searchTerm || selectedTag
                ? 'Không tìm thấy sách nào phù hợp với tiêu chí tìm kiếm.'
                : 'Bắt đầu xây dựng bộ sưu tập của bạn bằng cách thêm sách mới.'}
            </p>
            {!searchTerm && !selectedTag && (
              <Link
                href="/books/new"
                className="inline-block bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-medium transition-colors"
              >
                Thêm sách đầu tiên
              </Link>
            )}
          </div>
        ) : (
          <>
            <div className="mb-4 text-gray-600">
              Tìm thấy {books.length} cuốn sách
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {books.map((book) => (
                <BookCard
                  key={book.id}
                  book={book}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          </>
        )}
      </main>
    </div>
  );
}
