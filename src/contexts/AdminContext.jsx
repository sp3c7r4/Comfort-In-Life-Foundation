import { createContext, useContext, useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../services/api'

const AdminContext = createContext()

export const useAdmin = () => {
  const context = useContext(AdminContext)
  if (!context) {
    throw new Error('useAdmin must be used within AdminProvider')
  }
  return context
}

export const AdminProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [posts, setPosts] = useState([])
  const [categories, setCategories] = useState([])
  const navigate = useNavigate()

  // Check for existing session on mount
  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem('admin_token')
      const userData = localStorage.getItem('admin_user')
      
      if (token && userData) {
        try {
          setUser(JSON.parse(userData))
          // Verify token is still valid
          await api.verifyAuth()
        } catch (error) {
          // Token invalid, clear storage
          localStorage.removeItem('admin_token')
          localStorage.removeItem('admin_user')
          setUser(null)
        }
      }
      setLoading(false)
    }
    
    checkAuth()
  }, [])

  const login = async (email, password) => {
    try {
      const response = await api.login(email, password)
      const { token, user } = response.data
      
      localStorage.setItem('admin_token', token)
      localStorage.setItem('admin_user', JSON.stringify(user))
      setUser(user)
      
      return { success: true }
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || error.message || 'Login failed. Please check your credentials.'
      }
    }
  }

  const logout = () => {
    localStorage.removeItem('admin_token')
    localStorage.removeItem('admin_user')
    setUser(null)
    navigate('/admin/login')
  }

  const fetchPosts = async (filters = {}) => {
    try {
      const response = await api.getPosts(filters)
      setPosts(response.data)
      return response.data
    } catch (error) {
      console.error('Error fetching posts:', error)
      throw error
    }
  }

  const fetchCategories = async () => {
    try {
      const response = await api.getCategories()
      setCategories(response.data)
      return response.data
    } catch (error) {
      console.error('Error fetching categories:', error)
      throw error
    }
  }

  const value = {
    user,
    loading,
    posts,
    categories,
    login,
    logout,
    fetchPosts,
    fetchCategories,
    setPosts,
    setCategories,
  }

  return <AdminContext.Provider value={value}>{children}</AdminContext.Provider>
}

