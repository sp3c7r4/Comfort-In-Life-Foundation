import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAdmin } from '../../contexts/AdminContext'
import { supabase } from '../../lib/supabase'
import api from '../../services/api'
import { FileText, CheckCircle, Edit, FolderTree, Image, Plus, Eye, ArrowRight } from 'lucide-react'
import Card from '../../components/common/Card'

const Dashboard = () => {
  const { posts, categories, fetchPosts, fetchCategories } = useAdmin()
  const [stats, setStats] = useState({
    totalPosts: 0,
    publishedPosts: 0,
    draftPosts: 0,
    totalCategories: 0,
    totalImages: 0,
  })

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    await fetchPosts()
    await fetchCategories()
  }

  useEffect(() => {
    const fetchGalleryCount = async () => {
      try {
        const { count } = await supabase
          .from('gallery_images')
          .select('*', { count: 'exact', head: true })
        setStats((prev) => ({ ...prev, totalImages: count || 0 }))
      } catch {
        // Gallery table may not exist yet
      }
    }
    if (posts && categories) {
      setStats((prev) => ({
        ...prev,
        totalPosts: posts.length,
        publishedPosts: posts.filter((p) => p.status === 'published').length,
        draftPosts: posts.filter((p) => p.status === 'draft').length,
        totalCategories: categories.length,
      }))
    }
    fetchGalleryCount()
  }, [posts, categories])

  const recentPosts = posts.slice(0, 5)

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A'
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
  }

  return (
    <div>
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-heading font-bold mb-2" style={{ color: '#13362e' }}>
          Dashboard
        </h1>
        <p className="text-gray-600">Welcome back! Here's what's happening with your blog.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
        <Card className="border-l-4" style={{ borderLeftColor: '#47a5af' }}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Total Posts</p>
              <p className="text-3xl font-bold" style={{ color: '#13362e' }}>
                {stats.totalPosts}
              </p>
            </div>
            <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: '#47a5af20' }}>
              <FileText size={24} style={{ color: '#47a5af' }} />
            </div>
          </div>
        </Card>

        <Card className="border-l-4" style={{ borderLeftColor: '#b79458' }}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Published</p>
              <p className="text-3xl font-bold" style={{ color: '#13362e' }}>
                {stats.publishedPosts}
              </p>
            </div>
            <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: '#b7945820' }}>
              <CheckCircle size={24} style={{ color: '#b79458' }} />
            </div>
          </div>
        </Card>

        <Card className="border-l-4 border-gray-400">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Drafts</p>
              <p className="text-3xl font-bold" style={{ color: '#13362e' }}>
                {stats.draftPosts}
              </p>
            </div>
            <div className="w-12 h-12 rounded-full flex items-center justify-center bg-gray-100">
              <Edit size={24} className="text-gray-600" />
            </div>
          </div>
        </Card>

        <Card className="border-l-4" style={{ borderLeftColor: '#13362e' }}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Categories</p>
              <p className="text-3xl font-bold" style={{ color: '#13362e' }}>
                {stats.totalCategories}
              </p>
            </div>
            <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: '#13362e20' }}>
              <FolderTree size={24} style={{ color: '#13362e' }} />
            </div>
          </div>
        </Card>

        <Card className="border-l-4" style={{ borderLeftColor: '#47a5af' }}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Gallery Images</p>
              <p className="text-3xl font-bold" style={{ color: '#13362e' }}>
                {stats.totalImages}
              </p>
            </div>
            <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: '#47a5af20' }}>
              <Image size={24} style={{ color: '#47a5af' }} />
            </div>
          </div>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="mb-8 flex flex-wrap gap-4">
        <Link
          to="/admin/posts/new"
          className="px-6 py-3 rounded-lg font-semibold text-white transition-all duration-300 hover:shadow-lg"
          style={{ backgroundColor: '#b79458' }}
        >
          <Plus size={20} className="inline mr-2" />
          Create New Post
        </Link>
        <Link
          to="/admin/categories"
          className="px-6 py-3 rounded-lg font-semibold border-2 transition-all duration-300 hover:shadow-lg"
          style={{ borderColor: '#13362e', color: '#13362e' }}
        >
          Manage Categories
        </Link>
        <Link
          to="/admin/gallery"
          className="px-6 py-3 rounded-lg font-semibold border-2 transition-all duration-300 hover:shadow-lg"
          style={{ borderColor: '#47a5af', color: '#47a5af' }}
        >
          Manage Gallery
        </Link>
      </div>

      {/* Recent Posts */}
      <Card>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-heading font-bold" style={{ color: '#13362e' }}>
            Recent Posts
          </h2>
          <Link
            to="/admin/posts"
            className="text-teal hover:text-gold transition-colors flex items-center"
          >
            View All <ArrowRight size={16} className="ml-1" />
          </Link>
        </div>

        {recentPosts.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Title</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Category</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Status</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Date</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody>
                {recentPosts.map((post) => (
                  <tr key={post._id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4">
                      <p className="font-medium text-gray-800">{post.title}</p>
                    </td>
                    <td className="py-3 px-4">
                      {post.categories && post.categories.length > 0 ? (
                        <span
                          className="px-2 py-1 rounded-full text-xs font-semibold text-white"
                          style={{ backgroundColor: post.categories[0].color || '#47a5af' }}
                        >
                          {post.categories[0].name}
                        </span>
                      ) : (
                        <span className="text-gray-400 text-sm">Uncategorized</span>
                      )}
                    </td>
                    <td className="py-3 px-4">
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-semibold ${
                          post.status === 'published'
                            ? 'bg-green-100 text-green-800'
                            : 'bg-orange-100 text-orange-800'
                        }`}
                      >
                        {post.status === 'published' ? 'Published' : 'Draft'}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-600">
                      {formatDate(post.publishDate || post.createdAt)}
                    </td>
                    <td className="py-3 px-4">
                      <Link
                        to={`/admin/posts/edit/${post._id}`}
                        className="text-teal hover:text-gold transition-colors"
                      >
                        <Edit size={18} />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-center py-12">
            <FileText size={48} className="mx-auto text-gray-300 mb-4" />
            <p className="text-gray-600 mb-4">No posts yet</p>
            <Link
              to="/admin/posts/new"
              className="inline-flex items-center px-4 py-2 rounded-lg font-semibold text-white"
              style={{ backgroundColor: '#b79458' }}
            >
              <Plus size={18} className="mr-2" />
              Create Your First Post
            </Link>
          </div>
        )}
      </Card>
    </div>
  )
}

export default Dashboard

