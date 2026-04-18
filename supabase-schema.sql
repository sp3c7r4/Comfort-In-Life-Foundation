-- Supabase schema for Comfort in Light Foundation
-- Run this in your Supabase SQL Editor (Dashboard > SQL Editor > New Query)

-- Categories table
CREATE TABLE IF NOT EXISTS categories (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  description TEXT,
  color TEXT DEFAULT '#47a5af',
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Posts table
CREATE TABLE IF NOT EXISTS posts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  excerpt TEXT,
  content TEXT,
  featured_image_url TEXT,
  tags TEXT[] DEFAULT '{}',
  status TEXT DEFAULT 'draft' CHECK (status IN ('draft', 'published')),
  publish_date TIMESTAMPTZ,
  author_id UUID REFERENCES auth.users(id),
  author_name TEXT DEFAULT 'Admin',
  views INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Post-Category junction table
CREATE TABLE IF NOT EXISTS post_categories (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  post_id UUID REFERENCES posts(id) ON DELETE CASCADE,
  category_id UUID REFERENCES categories(id) ON DELETE CASCADE,
  UNIQUE(post_id, category_id)
);

-- Gallery images table
CREATE TABLE IF NOT EXISTS gallery_images (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  url TEXT NOT NULL,
  public_id TEXT,
  caption TEXT,
  category TEXT DEFAULT 'Programs',
  width INT,
  height INT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE post_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE gallery_images ENABLE ROW LEVEL SECURITY;

-- Public read policies (anyone can read published content)
CREATE POLICY "Public can read categories" ON categories FOR SELECT USING (true);
CREATE POLICY "Public can read published posts" ON posts FOR SELECT USING (status = 'published' OR auth.uid() IS NOT NULL);
CREATE POLICY "Public can read post_categories" ON post_categories FOR SELECT USING (true);
CREATE POLICY "Public can read gallery_images" ON gallery_images FOR SELECT USING (true);

-- Authenticated user write policies (admin operations)
CREATE POLICY "Authenticated users can insert categories" ON categories FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "Authenticated users can update categories" ON categories FOR UPDATE USING (auth.uid() IS NOT NULL);
CREATE POLICY "Authenticated users can delete categories" ON categories FOR DELETE USING (auth.uid() IS NOT NULL);

CREATE POLICY "Authenticated users can insert posts" ON posts FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "Authenticated users can update posts" ON posts FOR UPDATE USING (auth.uid() IS NOT NULL);
CREATE POLICY "Authenticated users can delete posts" ON posts FOR DELETE USING (auth.uid() IS NOT NULL);

CREATE POLICY "Authenticated users can insert post_categories" ON post_categories FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "Authenticated users can delete post_categories" ON post_categories FOR DELETE USING (auth.uid() IS NOT NULL);

CREATE POLICY "Authenticated users can insert gallery_images" ON gallery_images FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "Authenticated users can update gallery_images" ON gallery_images FOR UPDATE USING (auth.uid() IS NOT NULL);
CREATE POLICY "Authenticated users can delete gallery_images" ON gallery_images FOR DELETE USING (auth.uid() IS NOT NULL);

-- Seed default categories
INSERT INTO categories (name, slug, description, color) VALUES
  ('Women Empowerment', 'women-empowerment', 'Programs focused on empowering women', '#b79458'),
  ('Youth Development', 'youth-development', 'Youth programs and mentorship', '#47a5af'),
  ('Impact Stories', 'impact-stories', 'Success stories and impact reports', '#13362e'),
  ('News', 'news', 'Foundation news and updates', '#47a5af')
ON CONFLICT (slug) DO NOTHING;
