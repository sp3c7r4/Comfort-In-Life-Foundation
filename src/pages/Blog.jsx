import { useState } from 'react'
import { Link } from 'react-router-dom'
import AnimatedSection from '../components/common/AnimatedSection'
import Card from '../components/common/Card'
import { Search, Calendar, User, ArrowRight } from 'lucide-react'

const Blog = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')

  const categories = ['All', 'Women Empowerment', 'Youth Development', 'Impact Stories', 'News']

  const blogPosts = [
    {
      id: 1,
      title: 'Empowering 50 Women Through Skills Training',
      excerpt: 'Last month, we completed our tailoring and fashion design program, equipping 50 women with marketable skills that have already started transforming their lives...',
      category: 'Women Empowerment',
      author: 'Dr. Sarah Johnson',
      date: '2024-01-15',
      image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1200&h=630&fit=crop',
    },
    {
      id: 2,
      title: 'Youth Mentorship Program Success Stories',
      excerpt: 'Meet James and Sarah, two of our youth mentorship program graduates who are now thriving in their chosen careers and giving back to their communities...',
      category: 'Youth Development',
      author: 'Michael Adebayo',
      date: '2024-01-10',
      image: 'https://images.unsplash.com/photo-1529390079861-591de354faf5?w=1200&h=630&fit=crop',
    },
    {
      id: 3,
      title: 'Breaking Barriers: Our Poverty Alleviation Impact',
      excerpt: 'Through our community support initiatives, we\'ve helped 200 families access resources, training, and opportunities that have broken the cycle of poverty...',
      category: 'Impact Stories',
      author: 'Amina Hassan',
      date: '2024-01-05',
      image: 'https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=1200&h=630&fit=crop',
    },
    {
      id: 4,
      title: 'New Partnership Expands Our Reach',
      excerpt: 'We\'re excited to announce a new partnership that will allow us to reach 5 additional communities and impact 200 more lives this year...',
      category: 'News',
      author: 'Dr. Sarah Johnson',
      date: '2023-12-28',
      image: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=1200&h=630&fit=crop',
    },
    {
      id: 5,
      title: 'Skills Training Graduation Ceremony',
      excerpt: 'Celebrating the achievements of 75 graduates from our latest skills training program. These individuals are now equipped with the tools to build better futures...',
      category: 'Women Empowerment',
      author: 'Michael Adebayo',
      date: '2023-12-20',
      image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1200&h=630&fit=crop',
    },
    {
      id: 6,
      title: 'Community Health Initiative Launched',
      excerpt: 'Our new community health program provides essential health education and resources to vulnerable families, addressing a critical need in our communities...',
      category: 'Impact Stories',
      author: 'Amina Hassan',
      date: '2023-12-15',
      image: 'https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=1200&h=630&fit=crop',
    },
  ]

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
          {filteredPosts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPosts.map((post, index) => (
                <AnimatedSection key={post.id} delay={index * 0.1} direction="up">
                  <Card className="overflow-hidden p-0">
                    <Link to={`/blog/${post.id}`}>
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
                <p className="text-gray-600 text-lg">No blog posts found matching your criteria.</p>
              </div>
            </AnimatedSection>
          )}
        </div>
      </section>

      {/* Pagination */}
      {filteredPosts.length > 0 && (
        <section className="py-8 bg-white">
          <div className="container-custom">
            <div className="flex justify-center items-center space-x-2">
              <button className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-100 transition-colors">
                Previous
              </button>
              <button className="px-4 py-2 rounded-lg bg-teal text-white">1</button>
              <button className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-100 transition-colors">
                2
              </button>
              <button className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-100 transition-colors">
                3
              </button>
              <button className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-100 transition-colors">
                Next
              </button>
            </div>
          </div>
        </section>
      )}
    </div>
  )
}

export default Blog

