import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAdmin } from '../../contexts/AdminContext'
import api from '../../services/api'
import { Plus, Search, Edit, Trash2, Eye, Filter } from 'lucide-react'
import { toast } from 'react-toastify'
import Card from '../../components/common/Card'

const AllPosts = () => {
  const { posts, fetchPosts } = useAdmin()
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [filteredPosts, setFilteredPosts] = useState([])
  const [deleteModal, setDeleteModal] = useState(null)

  useEffect(() => {
    fetchPosts()
  }, [])

  useEffect(() => {
    filterPosts()
  }, [posts, searchTerm, statusFilter])

  const filterPosts = () => {
    let filtered = [...(posts || [])]

    if (statusFilter !== 'all') {
      filtered = filtered.filter((p) => p.status === statusFilter)
    }

    if (searchTerm) {
      const searchLower = searchTerm.toLowerCase()
      filtered = filtered.filter(
        (p) =>
          p.title.toLowerCase().includes(searchLower) ||
          p.excerpt?.toLowerCase().includes(searchLower)
      )
    }

    setFilteredPosts(filtered)
  }

  const handleDelete = async (id) => {
    try {
      await api.deletePost(id)
      toast.success('Post deleted successfully')
      fetchPosts()
      setDeleteModal(null)
    } catch (error) {
      toast.error('Failed to delete post')
    }
  }

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A'
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
  }

  return (
    <div>
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
        <div>
          <h1 className="text-3xl font-heading font-bold mb-2" style={{ color: '#13362e' }}>
            All Blog Posts
          </h1>
          <p className="text-gray-600">Manage and organize your blog posts</p>
        </div>
        <Link
          to="/admin/posts/new"
          className="mt-4 sm:mt-0 px-6 py-3 rounded-lg font-semibold text-white transition-all duration-300 hover:shadow-lg inline-flex items-center"
          style={{ backgroundColor: '#b79458' }}
        >
          <Plus size={20} className="mr-2" />
          Add New Post
        </Link>
      </div>

      {/* Filters */}
      <Card className="mb-6">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search posts..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-teal"
            />
          </div>
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="pl-10 pr-8 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-teal appearance-none bg-white"
            >
              <option value="all">All Status</option>
              <option value="published">Published</option>
              <option value="draft">Draft</option>
            </select>
          </div>
        </div>
      </Card>

      {/* Posts Table */}
      <Card>
        {filteredPosts.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Thumbnail</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Title</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Category</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Author</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Date</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Status</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredPosts.map((post) => (
                  <tr key={post._id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4">
                      {post.featuredImage?.url ? (
                        <img
                          src={post.featuredImage.url}
                          alt={post.featuredImage.alt || post.title}
                          className="w-16 h-16 object-cover rounded"
                        />
                      ) : (
                        <div className="w-16 h-16 bg-gray-200 rounded flex items-center justify-center">
                          <span className="text-gray-400 text-xs">No Image</span>
                        </div>
                      )}
                    </td>
                    <td className="py-3 px-4">
                      <p className="font-medium text-gray-800">{post.title}</p>
                      {post.excerpt && (
                        <p className="text-sm text-gray-500 mt-1 line-clamp-1">{post.excerpt}</p>
                      )}
                    </td>
                    <td className="py-3 px-4">
                      {post.categories && post.categories.length > 0 ? (
                        <div className="flex flex-wrap gap-1">
                          {post.categories.slice(0, 2).map((cat, idx) => (
                            <span
                              key={idx}
                              className="px-2 py-1 rounded-full text-xs font-semibold text-white"
                              style={{ backgroundColor: cat.color || '#47a5af' }}
                            >
                              {cat.name}
                            </span>
                          ))}
                          {post.categories.length > 2 && (
                            <span className="text-xs text-gray-500">+{post.categories.length - 2}</span>
                          )}
                        </div>
                      ) : (
                        <span className="text-gray-400 text-sm">Uncategorized</span>
                      )}
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-600">
                      {post.author?.name || 'Unknown'}
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-600">
                      {formatDate(post.publishDate || post.createdAt)}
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
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-2">
                        <Link
                          to={`/admin/posts/edit/${post._id}`}
                          className="text-teal hover:text-gold transition-colors"
                          title="Edit"
                        >
                          <Edit size={18} />
                        </Link>
                        <a
                          href={`/blog/${post.slug}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-gray-600 hover:text-teal transition-colors"
                          title="View"
                        >
                          <Eye size={18} />
                        </a>
                        <button
                          onClick={() => setDeleteModal(post._id)}
                          className="text-red-500 hover:text-red-700 transition-colors"
                          title="Delete"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-600 mb-4">No posts found</p>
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

      {/* Delete Confirmation Modal */}
      {deleteModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 max-w-md w-full mx-4">
            <h3 className="text-xl font-heading font-bold mb-4" style={{ color: '#13362e' }}>
              Delete Post?
            </h3>
            <p className="text-gray-600 mb-6">
              Are you sure you want to delete this post? This action cannot be undone.
            </p>
            <div className="flex justify-end space-x-4">
              <button
                onClick={() => setDeleteModal(null)}
                className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDelete(deleteModal)}
                className="px-4 py-2 rounded-lg text-white hover:bg-red-600 transition-colors"
                style={{ backgroundColor: '#ef4444' }}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default AllPosts

