// TypeScript types for Book Collection Manager

export interface Book {
  id: string;              // UUID from Supabase
  title: string;           // Required
  author: string;          // Required
  tags: string[] | null;   // Optional array
  cover_image: string | null;  // Optional (Supabase Storage URL)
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

export type SortOrder = 'asc' | 'desc';
