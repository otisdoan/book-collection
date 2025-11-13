// FilterSort Component - Filter by tags and sort books
'use client';

import { SortOrder } from '@/lib/types';

interface FilterSortProps {
  availableTags: string[];
  selectedTag: string;
  sortOrder: SortOrder;
  onTagChange: (tag: string) => void;
  onSortChange: (sort: SortOrder) => void;
}

export default function FilterSort({
  availableTags,
  selectedTag,
  sortOrder,
  onTagChange,
  onSortChange,
}: FilterSortProps) {
  return (
    <div className="flex flex-col sm:flex-row gap-4">
      {/* Tag Filter */}
      <div className="flex-1">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Lọc theo thẻ
        </label>
        <select
          value={selectedTag}
          onChange={(e) => onTagChange(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
        >
          <option value="">Tất cả thẻ</option>
          {availableTags.map((tag) => (
            <option key={tag} value={tag}>
              {tag}
            </option>
          ))}
        </select>
      </div>

      {/* Sort Order */}
      <div className="flex-1">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Sắp xếp theo tiêu đề
        </label>
        <select
          value={sortOrder}
          onChange={(e) => onSortChange(e.target.value as SortOrder)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
        >
          <option value="asc">A → Z</option>
          <option value="desc">Z → A</option>
        </select>
      </div>
    </div>
  );
}
