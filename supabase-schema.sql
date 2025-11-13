# SQL Schema for Supabase
# Run this in Supabase SQL Editor to create the books table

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

-- Insert sample data (optional)
INSERT INTO books (title, author, tags, cover_image) VALUES
  ('Clean Code', 'Robert C. Martin', ARRAY['Programming', 'Software Engineering'], 'https://images-na.ssl-images-amazon.com/images/I/51E2055ZGUL._SX376_BO1,204,203,200_.jpg'),
  ('The Pragmatic Programmer', 'Andrew Hunt, David Thomas', ARRAY['Programming', 'Best Practices'], 'https://m.media-amazon.com/images/I/51W1sBPO7tL.jpg'),
  ('Design Patterns', 'Gang of Four', ARRAY['Programming', 'Design'], 'https://m.media-amazon.com/images/I/51szD9HC9pL.jpg');
