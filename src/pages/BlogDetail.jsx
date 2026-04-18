import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import AnimatedSection from '../components/common/AnimatedSection'
import Card from '../components/common/Card'
import { supabase } from '../lib/supabase'
import { Calendar, User, Tag, Facebook, Twitter, Linkedin, Loader } from 'lucide-react'

const BlogDetail = () => {
  const { id } = useParams()
  const [post, setPost] = useState(null)
  const [loading, setLoading] = useState(true)
  const [recentPosts, setRecentPosts] = useState([])

  useEffect(() => {
    const fetchPost = async () => {
      setLoading(true)
      try {
        let query = supabase.from('posts').select('*, post_categories(categories(*))')
        const isUUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id)
        if (isUUID) {
          query = query.eq('id', id)
        } else {
          query = query.eq('slug', id)
        }

        const { data, error } = await query.single()
        if (!error && data) {
          setPost({
            title: data.title,
            category: data.post_categories?.[0]?.categories?.name || 'Uncategorized',
            author: data.author_name || 'Admin',
            date: data.publish_date || data.created_at,
            image: data.featured_image_url,
            content: data.content,
          })

          const { data: recent } = await supabase
            .from('posts')
            .select('id, title, slug')
            .eq('status', 'published')
            .neq('id', data.id)
            .order('publish_date', { ascending: false })
            .limit(3)

          if (recent?.length) {
            setRecentPosts(recent.map((p) => ({ id: p.slug || p.id, title: p.title })))
          }
        }
      } catch {
        // Failed to fetch post
      } finally {
        setLoading(false)
      }
    }
    fetchPost()
  }, [id])

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
  }

  if (loading) {
    return (
      <div className="bg-white pt-32 min-h-screen flex items-center justify-center">
        <Loader className="animate-spin" size={32} style={{ color: '#47a5af' }} />
      </div>
    )
  }

  if (!post) {
    return (
      <div className="bg-white pt-32 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-heading font-bold mb-4" style={{ color: '#13362e' }}>Post Not Found</h2>
          <Link to="/blog" className="text-teal hover:text-gold transition-colors">Back to Blog</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white pt-32">
      {/* Hero Image */}
      {post.image && (
        <section className="relative">
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-96 object-cover"
          />
        </section>
      )}

      {/* Content */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <AnimatedSection>
              <nav className="text-sm text-gray-600 mb-6">
                <Link to="/" className="hover:text-gold transition-colors">Home</Link>
                <span className="mx-2">/</span>
                <Link to="/blog" className="hover:text-gold transition-colors">Blog</Link>
                <span className="mx-2">/</span>
                <span className="text-gray-800">{post.title}</span>
              </nav>

              <div className="mb-6">
                <span
                  className="px-3 py-1 rounded-full text-sm font-semibold text-white inline-block mb-4"
                  style={{ backgroundColor: '#47a5af' }}
                >
                  {post.category}
                </span>
              </div>

              <h1 className="text-4xl md:text-5xl font-heading font-bold mb-6" style={{ color: '#13362e' }}>
                {post.title}
              </h1>

              <div className="flex flex-wrap items-center gap-4 mb-8 text-gray-600">
                <div className="flex items-center space-x-2">
                  <User size={18} />
                  <span>{post.author}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Calendar size={18} />
                  <span>{formatDate(post.date)}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Tag size={18} />
                  <span>{post.category}</span>
                </div>
              </div>

              <div className="flex items-center space-x-4 mb-8 pb-8 border-b border-gray-200">
                <span className="text-gray-700 font-semibold">Share:</span>
                <div className="flex space-x-3">
                  <a href="#" className="w-10 h-10 rounded-full bg-teal flex items-center justify-center hover:bg-gold transition-colors duration-300" aria-label="Share on Facebook">
                    <Facebook size={18} className="text-white" />
                  </a>
                  <a href="#" className="w-10 h-10 rounded-full bg-teal flex items-center justify-center hover:bg-gold transition-colors duration-300" aria-label="Share on Twitter">
                    <Twitter size={18} className="text-white" />
                  </a>
                  <a href="#" className="w-10 h-10 rounded-full bg-teal flex items-center justify-center hover:bg-gold transition-colors duration-300" aria-label="Share on LinkedIn">
                    <Linkedin size={18} className="text-white" />
                  </a>
                </div>
              </div>

              <div
                className="prose prose-lg max-w-none mb-12"
                dangerouslySetInnerHTML={{ __html: post.content }}
                style={{ color: '#333333' }}
              />
            </AnimatedSection>
          </div>

          {/* Sidebar */}
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2" />
              <div className="lg:col-span-1">
                <AnimatedSection delay={0.2}>
                  <Card>
                    <h3 className="text-xl font-heading font-bold mb-4" style={{ color: '#13362e' }}>
                      Recent Posts
                    </h3>
                    <ul className="space-y-4">
                      {recentPosts.map((recentPost) => (
                        <li key={recentPost.id}>
                          <Link
                            to={`/blog/${recentPost.id}`}
                            className="text-gray-700 hover:text-gold transition-colors duration-300"
                          >
                            {recentPost.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </Card>
                </AnimatedSection>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default BlogDetail
