// BookCard Component - Display individual book with edit/delete actions
'use client';

import { Book } from '@/lib/types';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

interface BookCardProps {
  book: Book;
  onDelete: (id: string) => void;
}

export default function BookCard({ book, onDelete }: BookCardProps) {
  const [showConfirm, setShowConfirm] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const router = useRouter();

  const handleDelete = () => {
    setShowConfirm(true);
  };

  const confirmDelete = async () => {
    setIsDeleting(true);
    await onDelete(book.id);
    setShowConfirm(false);
    setIsDeleting(false);
  };

  const handleEdit = () => {
    router.push(`/books/${book.id}`);
  };

  return (
    <>
      <div className="border border-gray-200 rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow bg-white">
        {book.cover_image && (
          <div className="relative w-full h-48 mb-3">
            <Image
              src={book.cover_image}
              alt={book.title}
              fill
              className="object-cover rounded-md"
            />
          </div>
        )}
        {!book.cover_image && (
          <div className="w-full h-48 bg-linear-to-br from-blue-100 to-purple-100 rounded-md mb-3 flex items-center justify-center">
            <span className="text-gray-400 text-4xl">📚</span>
          </div>
        )}
        <h3 className="text-xl font-bold mt-2 text-gray-900 line-clamp-2">
          {book.title}
        </h3>
        <p className="text-gray-600 mt-1">{book.author}</p>
        {book.tags && book.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-3">
            {book.tags.map((tag, index) => (
              <span
                key={index}
                className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs font-medium"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
        <div className="flex gap-2 mt-4">
          <button
            onClick={handleEdit}
            className="flex-1 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md transition-colors font-medium"
          >
            Chỉnh sửa
          </button>
          <button
            onClick={handleDelete}
            className="flex-1 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md transition-colors font-medium"
          >
            Xóa
          </button>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {showConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white p-6 rounded-lg shadow-xl max-w-md w-full">
            <h3 className="text-lg font-bold mb-4 text-gray-900">
              Xác nhận xóa sách
            </h3>
            <p className="mb-6 text-gray-700">
              Bạn có chắc chắn muốn xóa sách{' '}
              <span className="font-semibold">&ldquo;{book.title}&rdquo;</span>?
            </p>
            <div className="flex gap-3 justify-end">
              <button
                onClick={() => setShowConfirm(false)}
                disabled={isDeleting}
                className="px-4 py-2 bg-gray-300 hover:bg-gray-400 rounded-md transition-colors font-medium disabled:opacity-50"
              >
                Hủy
              </button>
              <button
                onClick={confirmDelete}
                disabled={isDeleting}
                className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-md transition-colors font-medium disabled:opacity-50"
              >
                {isDeleting ? 'Đang xóa...' : 'Xóa'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
