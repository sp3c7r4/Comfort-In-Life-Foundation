import { useParams, Link } from 'react-router-dom'
import AnimatedSection from '../components/common/AnimatedSection'
import Card from '../components/common/Card'
import { Calendar, User, Tag, Share2, Facebook, Twitter, Linkedin } from 'lucide-react'

const BlogDetail = () => {
  const { id } = useParams()

  const blogPosts = {
    1: {
      title: 'Empowering 50 Women Through Skills Training',
      category: 'Women Empowerment',
      author: 'Dr. Sarah Johnson',
      date: '2024-01-15',
      image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1200&h=630&fit=crop',
      content: `
        <p class="mb-4">Last month, we completed our tailoring and fashion design program, equipping 50 women with marketable skills that have already started transforming their lives. This comprehensive 12-week program was designed to provide both technical skills and business knowledge.</p>
        
        <p class="mb-4">The program covered essential topics including:</p>
        <ul class="list-disc list-inside mb-4 space-y-2">
          <li>Basic and advanced tailoring techniques</li>
          <li>Fashion design principles</li>
          <li>Business management and entrepreneurship</li>
          <li>Financial literacy</li>
          <li>Marketing and customer relations</li>
        </ul>
        
        <p class="mb-4">One of our graduates, Mary O., shared her experience: "Before this program, I had no source of income. Now, I'm running my own tailoring business and supporting my three children. The skills I learned here have given me hope and independence."</p>
        
        <p class="mb-4">The impact of this program extends beyond the 50 graduates. Many of them are now training other women in their communities, creating a ripple effect of empowerment. We've seen businesses start, families lifted out of poverty, and communities strengthened.</p>
        
        <p class="mb-4">Our next cohort begins in March, and we're already receiving applications from women eager to transform their lives. If you know someone who could benefit from this program, please encourage them to apply.</p>
      `,
    },
    2: {
      title: 'Youth Mentorship Program Success Stories',
      category: 'Youth Development',
      author: 'Michael Adebayo',
      date: '2024-01-10',
      image: 'https://images.unsplash.com/photo-1529390079861-591de354faf5?w=1200&h=630&fit=crop',
      content: `
        <p class="mb-4">Meet James and Sarah, two of our youth mentorship program graduates who are now thriving in their chosen careers and giving back to their communities.</p>
        
        <h3 class="text-2xl font-heading font-bold mb-3 mt-6" style="color: #13362e;">James's Journey</h3>
        <p class="mb-4">James joined our mentorship program three years ago as a recent high school graduate with limited opportunities. Through our program, he was paired with a mentor in the technology sector who guided him through career planning, skill development, and professional networking.</p>
        
        <p class="mb-4">Today, James is a software developer at a leading tech company and has started his own coding bootcamp for other young people in his community. "The mentorship program didn't just give me a career path—it gave me a vision for my future," James says.</p>
        
        <h3 class="text-2xl font-heading font-bold mb-3 mt-6" style="color: #13362e;">Sarah's Success</h3>
        <p class="mb-4">Sarah's story is equally inspiring. After completing our mentorship program focused on business and entrepreneurship, she launched her own catering business. Starting with small orders from friends and family, her business has grown to serve corporate clients and events.</p>
        
        <p class="mb-4">"The mentorship program taught me that success is possible with the right guidance and determination," Sarah shares. "My mentor helped me understand business planning, financial management, and customer service—skills I use every day."</p>
        
        <p class="mb-4">Both James and Sarah now serve as mentors themselves, completing the cycle of empowerment. Their success stories demonstrate the transformative power of mentorship and the importance of investing in our youth.</p>
      `,
    },
    3: {
      title: 'Breaking Barriers: Our Poverty Alleviation Impact',
      category: 'Impact Stories',
      author: 'Amina Hassan',
      date: '2024-01-05',
      image: 'https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=1200&h=630&fit=crop',
      content: `
        <p class="mb-4">Through our community support initiatives, we've helped 200 families access resources, training, and opportunities that have broken the cycle of poverty. This comprehensive approach addresses multiple aspects of poverty, from immediate needs to long-term solutions.</p>
        
        <h3 class="text-2xl font-heading font-bold mb-3 mt-6" style="color: #13362e;">Multi-Faceted Approach</h3>
        <p class="mb-4">Our poverty alleviation program doesn't just provide temporary relief—it creates sustainable pathways out of poverty. We focus on:</p>
        <ul class="list-disc list-inside mb-4 space-y-2">
          <li>Skills training for income generation</li>
          <li>Access to microfinance and business support</li>
          <li>Educational support for children</li>
          <li>Healthcare access and awareness</li>
          <li>Community resource centers</li>
        </ul>
        
        <p class="mb-4">The results speak for themselves. Within one year of program participation, 78% of families report increased income, 85% have children enrolled in school, and 92% report improved overall well-being.</p>
        
        <h3 class="text-2xl font-heading font-bold mb-3 mt-6" style="color: #13362e;">Real Impact, Real Stories</h3>
        <p class="mb-4">The Adebayo family is one of many success stories. When they joined our program, they were struggling to make ends meet. Through skills training, the mother started a small business, and with our educational support, their children are now excelling in school.</p>
        
        <p class="mb-4">"We went from barely surviving to thriving," Mrs. Adebayo shares. "The foundation didn't just give us resources—they gave us hope and the tools to build a better future."</p>
      `,
    },
  }

  const post = blogPosts[id] || blogPosts[1]

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
  }

  const recentPosts = [
    { id: 2, title: 'Youth Mentorship Program Success Stories' },
    { id: 3, title: 'Breaking Barriers: Our Poverty Alleviation Impact' },
    { id: 4, title: 'New Partnership Expands Our Reach' },
  ]

  return (
    <div className="bg-white pt-32">
      {/* Hero Image */}
      <section className="relative">
        <img
          src={post.image}
          alt={post.title}
          className="w-full h-96 object-cover"
        />
      </section>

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
                  <a
                    href="#"
                    className="w-10 h-10 rounded-full bg-teal flex items-center justify-center hover:bg-gold transition-colors duration-300"
                    aria-label="Share on Facebook"
                  >
                    <Facebook size={18} className="text-white" />
                  </a>
                  <a
                    href="#"
                    className="w-10 h-10 rounded-full bg-teal flex items-center justify-center hover:bg-gold transition-colors duration-300"
                    aria-label="Share on Twitter"
                  >
                    <Twitter size={18} className="text-white" />
                  </a>
                  <a
                    href="#"
                    className="w-10 h-10 rounded-full bg-teal flex items-center justify-center hover:bg-gold transition-colors duration-300"
                    aria-label="Share on LinkedIn"
                  >
                    <Linkedin size={18} className="text-white" />
                  </a>
                </div>
              </div>

              <div
                className="prose prose-lg max-w-none mb-12"
                dangerouslySetInnerHTML={{ __html: post.content }}
                style={{
                  color: '#333333',
                }}
              />
            </AnimatedSection>
          </div>

          {/* Sidebar */}
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                {/* Related posts or comments can go here */}
              </div>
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

