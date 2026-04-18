import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import AnimatedSection from '../components/common/AnimatedSection'
import Card from '../components/common/Card'
import { supabase } from '../lib/supabase'
import { Search, Calendar, User, ArrowRight, Loader, FileText } from 'lucide-react'

const Blog = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [blogPosts, setBlogPosts] = useState([])
  const [loading, setLoading] = useState(true)

  const categories = ['All', 'Women Empowerment', 'Youth Development', 'Impact Stories', 'News']

  useEffect(() => {
    const fetchPosts = async () => {
      setLoading(true)
      try {
        const { data, error } = await supabase
          .from('posts')
          .select('*, post_categories(categories(*))')
          .eq('status', 'published')
          .order('publish_date', { ascending: false })

        if (!error && data) {
          setBlogPosts(data.map((post) => ({
            id: post.id,
            title: post.title,
            slug: post.slug,
            excerpt: post.excerpt,
            category: post.post_categories?.[0]?.categories?.name || 'Uncategorized',
            author: post.author_name || 'Admin',
            date: post.publish_date || post.created_at,
            image: post.featured_image_url,
          })))
        }
      } catch {
        // Supabase query failed
      } finally {
        setLoading(false)
      }
    }
    fetchPosts()
  }, [])

  const filteredPosts = blogPosts.filter((post) => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
  }

  return (
    <div className="bg-white pt-32">
      {/* Header */}
      <section className="py-12 bg-white">
        <div className="container-custom">
          <AnimatedSection>
            <nav className="text-sm text-gray-600 mb-4">
              <Link to="/" className="hover:text-gold transition-colors">Home</Link>
              <span className="mx-2">/</span>
              <span className="text-gray-800">Blog</span>
            </nav>
            <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4" style={{ color: '#13362e' }}>
              Our Blog
            </h1>
            <p className="text-lg text-gray-700 max-w-3xl">
              Stay updated with our latest stories, impact reports, and news from the field
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Search and Filter */}
      <section className="py-8 bg-light-gray">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="relative flex-1 max-w-md w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search blog posts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-teal"
              />
            </div>
            <div className="flex gap-2 flex-wrap">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                    selectedCategory === category
                      ? 'bg-teal text-white'
                      : 'bg-white text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          {loading ? (
            <div className="flex items-center justify-center py-20">
              <Loader className="animate-spin" size={32} style={{ color: '#47a5af' }} />
            </div>
          ) : filteredPosts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPosts.map((post, index) => (
                <AnimatedSection key={post.id} delay={index * 0.1} direction="up">
                  <Card className="overflow-hidden p-0">
                    <Link to={`/blog/${post.slug || post.id}`}>
                      <div className="relative h-48 overflow-hidden">
                        <img
                          src={post.image}
                          alt={post.title}
                          className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                        />
                        <div className="absolute top-4 left-4">
                          <span
                            className="px-3 py-1 rounded-full text-xs font-semibold text-white"
                            style={{ backgroundColor: '#47a5af' }}
                          >
                            {post.category}
                          </span>
                        </div>
                      </div>
                      <div className="p-6">
                        <h3
                          className="text-xl font-heading font-bold mb-3 hover:text-gold transition-colors duration-300"
                          style={{ color: '#13362e' }}
                        >
                          {post.title}
                        </h3>
                        <p className="text-gray-600 text-sm mb-4 line-clamp-3">{post.excerpt}</p>
                        <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                          <div className="flex items-center space-x-2">
                            <User size={16} />
                            <span>{post.author}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Calendar size={16} />
                            <span>{formatDate(post.date)}</span>
                          </div>
                        </div>
                        <div className="flex items-center text-teal font-semibold hover:text-gold transition-colors duration-300">
                          Read More <ArrowRight size={18} className="ml-2" />
                        </div>
                      </div>
                    </Link>
                  </Card>
                </AnimatedSection>
              ))}
            </div>
          ) : (
            <AnimatedSection>
              <div className="text-center py-12">
                <FileText size={48} className="mx-auto text-gray-300 mb-4" />
                <p className="text-gray-600 text-lg">
                  {searchTerm || selectedCategory !== 'All'
                    ? 'No blog posts found matching your criteria.'
                    : 'No blog posts yet. Check back soon!'}
                </p>
              </div>
            </AnimatedSection>
          )}
        </div>
      </section>
    </div>
  )
}

export default Blog
