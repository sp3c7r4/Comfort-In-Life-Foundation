import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Add token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('admin_token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Handle token expiration
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('admin_token')
      localStorage.removeItem('admin_user')
      window.location.href = '/admin/login'
    }
    return Promise.reject(error)
  }
)

// Mock data for development (replace with real API calls)
const mockPosts = [
  {
    _id: '1',
    title: 'Empowering 50 Women Through Skills Training',
    slug: 'empowering-50-women-through-skills-training',
    excerpt: 'Last month, we completed our tailoring and fashion design program...',
    content: '<p>Full content here...</p>',
    featuredImage: {
      url: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1200&h=630&fit=crop',
      alt: 'Women empowerment program',
    },
    categories: [{ _id: '1', name: 'Women Empowerment', slug: 'women-empowerment' }],
    tags: ['training', 'empowerment'],
    author: { name: 'Dr. Sarah Johnson', id: '1' },
    status: 'published',
    publishDate: '2024-01-15',
    createdAt: '2024-01-15',
    updatedAt: '2024-01-15',
    views: 150,
  },
  {
    _id: '2',
    title: 'Youth Mentorship Program Success Stories',
    slug: 'youth-mentorship-program-success-stories',
    excerpt: 'Meet James and Sarah, two of our youth mentorship program graduates...',
    content: '<p>Full content here...</p>',
    featuredImage: {
      url: 'https://images.unsplash.com/photo-1529390079861-591de354faf5?w=1200&h=630&fit=crop',
      alt: 'Youth development program',
    },
    categories: [{ _id: '2', name: 'Youth Development', slug: 'youth-development' }],
    tags: ['mentorship', 'youth'],
    author: { name: 'Michael Adebayo', id: '2' },
    status: 'published',
    publishDate: '2024-01-10',
    createdAt: '2024-01-10',
    updatedAt: '2024-01-10',
    views: 120,
  },
  {
    _id: '3',
    title: 'Breaking Barriers: Our Poverty Alleviation Impact',
    slug: 'breaking-barriers-our-poverty-alleviation-impact',
    excerpt: 'Through our community support initiatives, we\'ve helped 200 families...',
    content: '<p>Full content here...</p>',
    featuredImage: {
      url: 'https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=1200&h=630&fit=crop',
      alt: 'Community support',
    },
    categories: [{ _id: '3', name: 'Impact Stories', slug: 'impact-stories' }],
    tags: ['poverty', 'community'],
    author: { name: 'Amina Hassan', id: '3' },
    status: 'draft',
    publishDate: null,
    createdAt: '2024-01-05',
    updatedAt: '2024-01-05',
    views: 0,
  },
]

const mockCategories = [
  { _id: '1', name: 'Women Empowerment', slug: 'women-empowerment', description: 'Programs focused on empowering women', color: '#b79458', postCount: 5 },
  { _id: '2', name: 'Youth Development', slug: 'youth-development', description: 'Youth programs and mentorship', color: '#47a5af', postCount: 3 },
  { _id: '3', name: 'Impact Stories', slug: 'impact-stories', description: 'Success stories and impact reports', color: '#13362e', postCount: 4 },
  { _id: '4', name: 'News', slug: 'news', description: 'Foundation news and updates', color: '#47a5af', postCount: 2 },
]

// Authentication
const login = async (email, password) => {
  // Mock login - replace with real API call
  if (email === 'admin@comfortinlight.org' && password === 'admin123') {
    const token = 'mock-jwt-token-' + Date.now()
    const user = {
      _id: '1',
      email: 'admin@comfortinlight.org',
      name: 'Admin User',
      role: 'admin',
    }
    return { data: { token, user } }
  }
  throw { response: { data: { message: 'Invalid email or password' } } }
}

const verifyAuth = async () => {
  // Mock verify - replace with real API call
  const token = localStorage.getItem('admin_token')
  if (token) {
    return { data: { valid: true } }
  }
  throw new Error('Not authenticated')
}

// Posts
const getPosts = async (filters = {}) => {
  // Mock - replace with real API call
  let filteredPosts = [...mockPosts]
  
  if (filters.status && filters.status !== 'all') {
    filteredPosts = filteredPosts.filter(p => p.status === filters.status)
  }
  
  if (filters.search) {
    const searchLower = filters.search.toLowerCase()
    filteredPosts = filteredPosts.filter(p => 
      p.title.toLowerCase().includes(searchLower) ||
      p.excerpt.toLowerCase().includes(searchLower)
    )
  }
  
  return { data: filteredPosts }
}

const getPost = async (id) => {
  // Mock - replace with real API call
  const post = mockPosts.find(p => p._id === id)
  if (!post) throw { response: { status: 404 } }
  return { data: post }
}

const createPost = async (postData) => {
  // Mock - replace with real API call
  const newPost = {
    _id: Date.now().toString(),
    ...postData,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    views: 0,
  }
  mockPosts.unshift(newPost)
  return { data: newPost }
}

const updatePost = async (id, postData) => {
  // Mock - replace with real API call
  const index = mockPosts.findIndex(p => p._id === id)
  if (index === -1) throw { response: { status: 404 } }
  mockPosts[index] = { ...mockPosts[index], ...postData, updatedAt: new Date().toISOString() }
  return { data: mockPosts[index] }
}

const deletePost = async (id) => {
  // Mock - replace with real API call
  const index = mockPosts.findIndex(p => p._id === id)
  if (index === -1) throw { response: { status: 404 } }
  mockPosts.splice(index, 1)
  return { data: { success: true } }
}

// Categories
const getCategories = async () => {
  // Mock - replace with real API call
  return { data: mockCategories }
}

const getCategory = async (id) => {
  // Mock - replace with real API call
  const category = mockCategories.find(c => c._id === id)
  if (!category) throw { response: { status: 404 } }
  return { data: category }
}

const createCategory = async (categoryData) => {
  // Mock - replace with real API call
  const newCategory = {
    _id: Date.now().toString(),
    ...categoryData,
    postCount: 0,
  }
  mockCategories.push(newCategory)
  return { data: newCategory }
}

const updateCategory = async (id, categoryData) => {
  // Mock - replace with real API call
  const index = mockCategories.findIndex(c => c._id === id)
  if (index === -1) throw { response: { status: 404 } }
  mockCategories[index] = { ...mockCategories[index], ...categoryData }
  return { data: mockCategories[index] }
}

const deleteCategory = async (id) => {
  // Mock - replace with real API call
  const index = mockCategories.findIndex(c => c._id === id)
  if (index === -1) throw { response: { status: 404 } }
  mockCategories.splice(index, 1)
  return { data: { success: true } }
}

// File Upload
const uploadImage = async (file) => {
  // Mock - replace with real API call
  return new Promise((resolve) => {
    const reader = new FileReader()
    reader.onload = () => {
      setTimeout(() => {
        resolve({
          data: {
            url: reader.result,
            filename: file.name,
          },
        })
      }, 500)
    }
    reader.readAsDataURL(file)
  })
}

// Export default API object
const apiService = {
  login,
  verifyAuth,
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
}

export default apiService

