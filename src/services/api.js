import { supabase } from '../lib/supabase'
import { uploadToCloudinary } from '../lib/cloudinary'

// Authentication
const login = async (email, password) => {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password })
  if (error) throw { response: { data: { message: error.message } } }
  return {
    data: {
      token: data.session.access_token,
      user: {
        _id: data.user.id,
        email: data.user.email,
        name: data.user.user_metadata?.name || data.user.email.split('@')[0],
        role: 'admin',
      },
    },
  }
}

const verifyAuth = async () => {
  const { data: { session } } = await supabase.auth.getSession()
  if (!session) throw new Error('Not authenticated')
  return { data: { valid: true } }
}

const logout = async () => {
  await supabase.auth.signOut()
}

// Posts
const getPosts = async (filters = {}) => {
  let query = supabase
    .from('posts')
    .select('*, post_categories(categories(*))')
    .order('created_at', { ascending: false })

  if (filters.status && filters.status !== 'all') {
    query = query.eq('status', filters.status)
  }

  if (filters.search) {
    query = query.or(`title.ilike.%${filters.search}%,excerpt.ilike.%${filters.search}%`)
  }

  const { data, error } = await query
  if (error) throw error

  const posts = (data || []).map((post) => ({
    _id: post.id,
    title: post.title,
    slug: post.slug,
    excerpt: post.excerpt,
    content: post.content,
    featuredImage: post.featured_image_url ? { url: post.featured_image_url, alt: post.title } : null,
    categories: post.post_categories?.map((pc) => ({
      _id: pc.categories.id,
      name: pc.categories.name,
      slug: pc.categories.slug,
      color: pc.categories.color,
    })) || [],
    tags: post.tags || [],
    author: { name: post.author_name || 'Admin', id: post.author_id },
    status: post.status,
    publishDate: post.publish_date,
    createdAt: post.created_at,
    updatedAt: post.updated_at,
    views: post.views || 0,
  }))

  return { data: posts }
}

const getPost = async (id) => {
  const { data, error } = await supabase
    .from('posts')
    .select('*, post_categories(categories(*))')
    .eq('id', id)
    .single()

  if (error) throw { response: { status: 404 } }

  const post = {
    _id: data.id,
    title: data.title,
    slug: data.slug,
    excerpt: data.excerpt,
    content: data.content,
    featuredImage: data.featured_image_url ? { url: data.featured_image_url, alt: data.title } : null,
    categories: data.post_categories?.map((pc) => ({
      _id: pc.categories.id,
      name: pc.categories.name,
      slug: pc.categories.slug,
      color: pc.categories.color,
    })) || [],
    tags: data.tags || [],
    author: { name: data.author_name || 'Admin', id: data.author_id },
    status: data.status,
    publishDate: data.publish_date,
    createdAt: data.created_at,
    updatedAt: data.updated_at,
    views: data.views || 0,
  }

  return { data: post }
}

const createPost = async (postData) => {
  const { data: { session } } = await supabase.auth.getSession()

  const { data, error } = await supabase
    .from('posts')
    .insert({
      title: postData.title,
      slug: postData.slug,
      excerpt: postData.excerpt,
      content: postData.content,
      featured_image_url: postData.featuredImage?.url || null,
      tags: typeof postData.tags === 'string' ? postData.tags.split(',').map((t) => t.trim()) : postData.tags,
      status: postData.status || 'draft',
      publish_date: postData.status === 'published' ? postData.publishDate || new Date().toISOString() : null,
      author_id: session?.user?.id,
      author_name: postData.author?.name || 'Admin',
    })
    .select()
    .single()

  if (error) throw error

  if (postData.categories?.length) {
    const categoryLinks = postData.categories.map((catId) => ({
      post_id: data.id,
      category_id: catId,
    }))
    await supabase.from('post_categories').insert(categoryLinks)
  }

  return { data: { _id: data.id, ...postData } }
}

const updatePost = async (id, postData) => {
  const { error } = await supabase
    .from('posts')
    .update({
      title: postData.title,
      slug: postData.slug,
      excerpt: postData.excerpt,
      content: postData.content,
      featured_image_url: postData.featuredImage?.url || null,
      tags: typeof postData.tags === 'string' ? postData.tags.split(',').map((t) => t.trim()) : postData.tags,
      status: postData.status || 'draft',
      publish_date: postData.status === 'published' ? postData.publishDate || new Date().toISOString() : null,
      author_name: postData.author?.name || 'Admin',
      updated_at: new Date().toISOString(),
    })
    .eq('id', id)

  if (error) throw error

  await supabase.from('post_categories').delete().eq('post_id', id)
  if (postData.categories?.length) {
    const categoryLinks = postData.categories.map((catId) => ({
      post_id: id,
      category_id: catId,
    }))
    await supabase.from('post_categories').insert(categoryLinks)
  }

  return { data: { _id: id, ...postData } }
}

const deletePost = async (id) => {
  await supabase.from('post_categories').delete().eq('post_id', id)
  const { error } = await supabase.from('posts').delete().eq('id', id)
  if (error) throw error
  return { data: { success: true } }
}

// Categories
const getCategories = async () => {
  const { data, error } = await supabase
    .from('categories')
    .select('*, post_categories(count)')
    .order('name')

  if (error) throw error

  const categories = (data || []).map((cat) => ({
    _id: cat.id,
    name: cat.name,
    slug: cat.slug,
    description: cat.description,
    color: cat.color,
    postCount: cat.post_categories?.[0]?.count || 0,
  }))

  return { data: categories }
}

const getCategory = async (id) => {
  const { data, error } = await supabase.from('categories').select('*').eq('id', id).single()
  if (error) throw { response: { status: 404 } }
  return {
    data: {
      _id: data.id,
      name: data.name,
      slug: data.slug,
      description: data.description,
      color: data.color,
    },
  }
}

const createCategory = async (categoryData) => {
  const { data, error } = await supabase
    .from('categories')
    .insert({
      name: categoryData.name,
      slug: categoryData.slug || categoryData.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      description: categoryData.description,
      color: categoryData.color,
    })
    .select()
    .single()

  if (error) throw error
  return { data: { _id: data.id, ...categoryData } }
}

const updateCategory = async (id, categoryData) => {
  const { error } = await supabase
    .from('categories')
    .update({
      name: categoryData.name,
      slug: categoryData.slug,
      description: categoryData.description,
      color: categoryData.color,
    })
    .eq('id', id)

  if (error) throw error
  return { data: { _id: id, ...categoryData } }
}

const deleteCategory = async (id) => {
  const { error } = await supabase.from('categories').delete().eq('id', id)
  if (error) throw error
  return { data: { success: true } }
}

// File Upload via Cloudinary
const uploadImage = async (file) => {
  const result = await uploadToCloudinary(file)
  return { data: { url: result.url, filename: file.name } }
}

// Gallery
const getGalleryImages = async (category = null) => {
  let query = supabase
    .from('gallery_images')
    .select('*')
    .order('created_at', { ascending: false })

  if (category && category !== 'All') {
    query = query.eq('category', category)
  }

  const { data, error } = await query
  if (error) throw error
  return { data: data || [] }
}

// Published blog posts for public pages
const getPublishedPosts = async () => {
  const { data, error } = await supabase
    .from('posts')
    .select('*, post_categories(categories(*))')
    .eq('status', 'published')
    .order('publish_date', { ascending: false })

  if (error) throw error

  return (data || []).map((post) => ({
    id: post.id,
    title: post.title,
    slug: post.slug,
    excerpt: post.excerpt,
    content: post.content,
    category: post.post_categories?.[0]?.categories?.name || 'Uncategorized',
    author: post.author_name || 'Admin',
    date: post.publish_date || post.created_at,
    image: post.featured_image_url,
  }))
}

const apiService = {
  login,
  verifyAuth,
  logout,
  getPosts,
  getPost,
  createPost,
  updatePost,
  deletePost,
  getCategories,
  getCategory,
  createCategory,
  updateCategory,
  deleteCategory,
  uploadImage,
  getGalleryImages,
  getPublishedPosts,
}

export default apiService
