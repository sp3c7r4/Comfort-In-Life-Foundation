import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import AnimatedSection from '../components/common/AnimatedSection'
import Button from '../components/common/Button'
import {
  Users,
  MapPin,
  BookOpen,
  Award,
  Lightbulb,
  Heart,
  Target,
  TrendingUp,
  ArrowRight,
  GraduationCap,
  Briefcase,
  ShoppingBasket,
  Star,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
  Sparkles,
  Camera,
} from 'lucide-react'

import hero from "./../assets/1.jpeg"
import hero2 from "./../assets/2.jpeg"
import hero3 from "./../assets/3.jpeg"
import hero4 from "./../assets/4.jpeg"
import hero5 from "./../assets/5.jpeg"

import g1 from "./../assets/WhatsApp Image 2026-01-15 at 13.55.31.jpeg"
import g2 from "./../assets/WhatsApp Image 2026-01-15 at 13.55.34.jpeg"
import g3 from "./../assets/WhatsApp Image 2026-01-15 at 13.58.13.jpeg"
import g4 from "./../assets/WhatsApp Image 2026-01-15 at 14.02.03.jpeg"
import g5 from "./../assets/WhatsApp Image 2026-01-15 at 14.22.48.jpeg"
import g6 from "./../assets/WhatsApp Image 2026-01-15 at 14.22.49 (1).jpeg"
import g7 from "./../assets/WhatsApp Image 2026-01-15 at 14.22.49.jpeg"
import g8 from "./../assets/WhatsApp Image 2026-01-15 at 14.22.50 (1).jpeg"

const heroSlides = [
  { image: hero, title: 'Empowering Lives,\nBuilding Futures', subtitle: 'Working with women and vulnerable individuals to end poverty and ignorance.' },
  { image: hero2, title: 'Transforming\nCommunities', subtitle: 'Creating lasting change through comprehensive support and education programs.' },
  { image: hero3, title: 'Investing in\nOur Youth', subtitle: 'Equipping young people with skills and opportunities for a brighter tomorrow.' },
  { image: hero4, title: 'Breaking the\nCycle of Poverty', subtitle: 'Sustainable solutions that address root causes and create real impact.' },
  { image: hero5, title: 'Hope Through\nAction', subtitle: 'Every step forward creates a ripple of change across entire communities.' },
]

const galleryImages = [hero, hero2, hero3, hero4, hero5, g1, g2, g3, g4, g5, g6, g7, g8]

const Counter = ({ end, suffix = '', duration = 2000 }) => {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true) },
      { threshold: 0.3 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!isVisible) return
    let start = 0
    const increment = end / (duration / 16)
    const timer = setInterval(() => {
      start += increment
      if (start >= end) { setCount(end); clearInterval(timer) }
      else { setCount(Math.floor(start)) }
    }, 16)
    return () => clearInterval(timer)
  }, [isVisible, end, duration])

  return <span ref={ref}>{count}{suffix}</span>
}

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length)
    }, 5500)
    return () => clearInterval(timer)
  }, [])

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % heroSlides.length)
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)

  return (
    <div className="bg-white">
      {/* HERO */}
      <section className="relative h-screen min-h-[600px] max-h-[900px] overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: 'easeInOut' }}
            className="absolute inset-0"
          >
            <img src={heroSlides[currentSlide].image} alt="" className="w-full h-full object-cover" />
          </motion.div>
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
        <div className="absolute inset-0 overlay-pattern opacity-30" />

        <div className="relative h-full flex items-center">
          <div className="container-custom w-full">
            <div className="max-w-3xl">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.8, ease: 'easeOut' }}
                >
                  <div className="flex items-center gap-2 mb-6">
                    <span className="w-10 h-[2px] bg-gold" />
                    <span className="text-gold text-sm font-semibold tracking-[0.2em] uppercase">Comfort in Light Foundation</span>
                  </div>
                  <h1 className="text-4xl sm:text-5xl md:text-7xl font-heading font-extrabold text-white mb-6 leading-[1.1] whitespace-pre-line">
                    {heroSlides[currentSlide].title}
                  </h1>
                  <p className="text-lg md:text-xl text-white/80 mb-10 max-w-xl leading-relaxed">
                    {heroSlides[currentSlide].subtitle}
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Link to="/about" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-white font-semibold text-base transition-all duration-300 hover:scale-105 hover:shadow-gold-glow" style={{ background: 'linear-gradient(135deg, #b79458, #d4b06a)' }}>
                      Learn More <ArrowRight size={18} />
                    </Link>
                    <Link to="/contact" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-white font-semibold text-base border-2 border-white/30 hover:bg-white/10 transition-all duration-300 backdrop-blur-sm">
                      Get Involved
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-0 right-0">
          <div className="container-custom flex items-center justify-between">
            <div className="flex items-center gap-3">
              {heroSlides.map((_, index) => (
                <button key={index} onClick={() => setCurrentSlide(index)} className={`transition-all duration-500 rounded-full ${index === currentSlide ? 'w-10 h-2 bg-gold' : 'w-2 h-2 bg-white/40 hover:bg-white/60'}`} aria-label={`Go to slide ${index + 1}`} />
              ))}
            </div>
            <div className="flex gap-2">
              <button onClick={prevSlide} className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white/10 transition-all"><ChevronLeft size={20} /></button>
              <button onClick={nextSlide} className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white/10 transition-all"><ChevronRight size={20} /></button>
            </div>
          </div>
        </div>
      </section>

      {/* IMPACT STATS BAR */}
      <section className="relative -mt-16 z-10 pb-8">
        <div className="container-custom">
          <div className="glass-light rounded-2xl shadow-xl p-6 md:p-8 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {[
              { end: 500, suffix: '+', label: 'Lives Impacted', color: '#b79458', icon: Heart },
              { end: 15, suffix: '', label: 'Communities Served', color: '#47a5af', icon: MapPin },
              { end: 8, suffix: '', label: 'Active Programs', color: '#b79458', icon: BookOpen },
              { end: 5, suffix: '+', label: 'Years of Service', color: '#47a5af', icon: Award },
            ].map((stat) => (
              <div key={stat.label} className="text-center group">
                <div className="flex justify-center mb-3">
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110" style={{ backgroundColor: `${stat.color}18` }}>
                    <stat.icon size={20} style={{ color: stat.color }} />
                  </div>
                </div>
                <div className="text-3xl md:text-4xl font-heading font-extrabold mb-1" style={{ color: stat.color }}>
                  <Counter end={stat.end} suffix={stat.suffix} />
                </div>
                <div className="text-xs md:text-sm text-gray-500 font-medium tracking-wide uppercase">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OUR IMPACT */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection direction="right">
              <div className="relative">
                <div className="img-zoom rounded-2xl shadow-2xl"><img src={hero2} alt="Community impact" className="w-full h-[420px] object-cover" /></div>
                <div className="absolute -bottom-6 -right-4 md:-right-8 bg-white rounded-xl shadow-xl p-4 flex items-center gap-3 animate-float">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #b79458, #d4b06a)' }}><Star size={22} className="text-white" fill="white" /></div>
                  <div><div className="text-xl font-bold" style={{ color: '#13362e' }}>92%</div><div className="text-xs text-gray-500">Completion Rate</div></div>
                </div>
                <div className="absolute -top-4 -left-4 w-24 h-24 rounded-2xl border-2 opacity-30" style={{ borderColor: '#47a5af' }} />
              </div>
            </AnimatedSection>
            <AnimatedSection direction="left" delay={0.2}>
              <div className="flex items-center gap-2 mb-4"><span className="section-divider-left" /><span className="text-gold text-sm font-semibold tracking-[0.15em] uppercase">Our Impact</span></div>
              <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6 leading-tight" style={{ color: '#13362e' }}>Transforming Lives, <span className="gradient-text">Building Futures</span></h2>
              <p className="text-gray-600 mb-6 leading-relaxed text-lg">At Comfort in Light Foundation, we create lasting change in the lives of women, youths, and vulnerable individuals through comprehensive programs that provide tools, resources, and support.</p>
              <p className="text-gray-600 mb-8 leading-relaxed">Our impact extends beyond numbers—we measure success in transformed lives, empowered communities, and renewed hope.</p>
              <Link to="/about" className="inline-flex items-center gap-2 font-semibold transition-all duration-300 group" style={{ color: '#47a5af' }}>Discover Our Story <ArrowUpRight size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" /></Link>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* WOMEN EMPOWERMENT */}
      <section className="section-padding bg-cream overlay-pattern">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection direction="right">
              <div className="flex items-center gap-2 mb-4"><span className="section-divider-left" /><span className="text-gold text-sm font-semibold tracking-[0.15em] uppercase">What We Do</span></div>
              <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6 leading-tight" style={{ color: '#13362e' }}>Empowering <span className="gradient-text">Women</span></h2>
              <p className="text-gray-600 mb-8 leading-relaxed text-lg">When women are empowered, entire communities thrive. Our programs provide comprehensive support addressing multiple aspects of a woman's life.</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {[
                  { title: 'Skills Training', desc: 'Practical vocational skills', icon: Sparkles, color: '#b79458' },
                  { title: 'Business Support', desc: 'Mentorship & resources', icon: Briefcase, color: '#47a5af' },
                  { title: 'Education Access', desc: 'Scholarships & learning', icon: GraduationCap, color: '#b79458' },
                  { title: 'Leadership', desc: 'Confidence building', icon: TrendingUp, color: '#47a5af' },
                ].map((item) => (
                  <div key={item.title} className="flex items-start gap-3 p-4 rounded-xl bg-white/80 shadow-sm hover:shadow-md transition-all duration-300 group">
                    <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform" style={{ backgroundColor: `${item.color}15` }}><item.icon size={18} style={{ color: item.color }} /></div>
                    <div><h3 className="font-semibold text-sm mb-0.5" style={{ color: '#13362e' }}>{item.title}</h3><p className="text-gray-500 text-xs">{item.desc}</p></div>
                  </div>
                ))}
              </div>
              <Button variant="primary" to="/about">Learn More</Button>
            </AnimatedSection>
            <AnimatedSection direction="left" delay={0.2}>
              <div className="relative">
                <div className="img-zoom rounded-2xl shadow-2xl"><img src={hero3} alt="Women empowerment program" className="w-full h-[480px] object-cover" /></div>
                <div className="absolute -top-6 -right-6 w-28 h-28 rounded-full opacity-20" style={{ background: 'radial-gradient(circle, #b79458 0%, transparent 70%)' }} />
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* YOUTH DEVELOPMENT */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection direction="right">
              <div className="relative">
                <div className="img-zoom rounded-2xl shadow-2xl"><img src={hero4} alt="Youth development" className="w-full h-[480px] object-cover" /></div>
                <div className="absolute -bottom-4 -left-4 md:-left-8 bg-white rounded-xl shadow-xl p-4 animate-float" style={{ animationDelay: '1s' }}>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ backgroundColor: '#47a5af20' }}><GraduationCap size={20} style={{ color: '#47a5af' }} /></div>
                    <div><div className="text-sm font-bold" style={{ color: '#13362e' }}>Youth Programs</div><div className="text-xs text-gray-400">Active & Growing</div></div>
                  </div>
                </div>
              </div>
            </AnimatedSection>
            <AnimatedSection direction="left" delay={0.2}>
              <div className="flex items-center gap-2 mb-4"><span className="section-divider-left" /><span className="text-teal text-sm font-semibold tracking-[0.15em] uppercase">Youth Programs</span></div>
              <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6 leading-tight" style={{ color: '#13362e' }}>Investing in <span className="gradient-text-teal">Our Youth</span></h2>
              <p className="text-gray-600 mb-8 leading-relaxed text-lg">The future belongs to our youth. We equip young people with the skills, knowledge, and opportunities to succeed.</p>
              <div className="space-y-4 mb-8">
                {[
                  { icon: Users, title: 'Mentorship Programs', desc: 'Connecting youth with experienced mentors' },
                  { icon: BookOpen, title: 'Skills Acquisition', desc: 'Hands-on training in high-demand skills' },
                  { icon: Target, title: 'Career Guidance', desc: 'Pathway planning and career counseling' },
                  { icon: GraduationCap, title: 'Educational Support', desc: 'Scholarships and learning resources' },
                ].map((item) => (
                  <div key={item.title} className="flex items-start gap-4 group">
                    <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform" style={{ backgroundColor: '#47a5af12' }}><item.icon size={18} style={{ color: '#47a5af' }} /></div>
                    <div><h3 className="font-semibold mb-0.5" style={{ color: '#13362e' }}>{item.title}</h3><p className="text-gray-500 text-sm">{item.desc}</p></div>
                  </div>
                ))}
              </div>
              <Button variant="primary" to="/about">Learn More</Button>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* POVERTY ALLEVIATION */}
      <section className="relative section-padding overflow-hidden" style={{ background: 'linear-gradient(135deg, #13362e 0%, #1a4a3e 50%, #0a1f1a 100%)' }}>
        <div className="absolute inset-0 overlay-pattern opacity-10" />
        <div className="container-custom relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection direction="right">
              <div className="flex items-center gap-2 mb-4"><span className="w-10 h-[2px] bg-gold" /><span className="text-gold text-sm font-semibold tracking-[0.15em] uppercase">Our Mission</span></div>
              <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6 leading-tight text-white">Breaking the Cycle of <span className="gradient-text">Poverty</span></h2>
              <p className="text-white/70 mb-6 leading-relaxed text-lg">Poverty is not just about lack of money—it is about lack of opportunity, resources, and hope. Our approach addresses root causes through sustainable solutions.</p>
              <div className="space-y-4 mb-8">
                {[
                  { icon: Heart, title: 'Resource Distribution', desc: 'Essential resources for families in need' },
                  { icon: Briefcase, title: 'Economic Opportunities', desc: 'Pathways to financial independence' },
                  { icon: ShoppingBasket, title: 'Community Support', desc: 'Building strong support networks' },
                ].map((item) => (
                  <div key={item.title} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 bg-white/10"><item.icon size={18} className="text-gold" /></div>
                    <div><h3 className="font-semibold text-white mb-0.5">{item.title}</h3><p className="text-white/50 text-sm">{item.desc}</p></div>
                  </div>
                ))}
              </div>
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-6 rounded-2xl mb-8">
                <p className="text-white/80 italic mb-3 leading-relaxed">"Comfort in Light Foundation changed my life. I went from struggling to provide for my family to running my own business."</p>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-gold flex items-center justify-center text-white text-xs font-bold">S</div>
                  <div><p className="text-sm font-semibold text-white">Sarah O.</p><p className="text-xs text-white/40">Program Beneficiary</p></div>
                </div>
              </div>
              <Link to="/contact" className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-white font-semibold transition-all duration-300 hover:scale-105 hover:shadow-gold-glow" style={{ background: 'linear-gradient(135deg, #b79458, #d4b06a)' }}>Get Involved <ArrowRight size={18} /></Link>
            </AnimatedSection>
            <AnimatedSection direction="left" delay={0.2}>
              <div className="img-zoom rounded-2xl shadow-2xl"><img src={hero5} alt="Community support" className="w-full h-[520px] object-cover" /></div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* HOW WE HELP */}
      <section className="section-padding bg-light-gray overlay-pattern">
        <div className="container-custom">
          <AnimatedSection>
            <div className="text-center mb-14">
              <span className="text-gold text-sm font-semibold tracking-[0.15em] uppercase">Our Process</span>
              <h2 className="text-3xl md:text-4xl font-heading font-bold mt-3 mb-4" style={{ color: '#13362e' }}>How We Help</h2>
              <div className="section-divider mb-4" />
              <p className="text-gray-500 max-w-2xl mx-auto">Our proven process ensures comprehensive support throughout every journey</p>
            </div>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { step: 1, title: 'Identify', description: 'Finding vulnerable individuals and communities in need', icon: Target, color: '#b79458' },
              { step: 2, title: 'Empower', description: 'Providing resources, training, and support systems', icon: Lightbulb, color: '#47a5af' },
              { step: 3, title: 'Transform', description: 'Supporting growth for lasting change', icon: TrendingUp, color: '#b79458' },
              { step: 4, title: 'Sustain', description: 'Ensuring long-term success and continued support', icon: Award, color: '#47a5af' },
            ].map((item, index) => (
              <AnimatedSection key={item.step} delay={index * 0.1} direction="up">
                <div className="relative bg-white rounded-2xl p-8 text-center shadow-sm hover:shadow-card-hover transition-all duration-500 group">
                  <div className="absolute -top-5 left-1/2 -translate-x-1/2">
                    <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-lg group-hover:scale-110 transition-transform" style={{ backgroundColor: item.color }}>{item.step}</div>
                  </div>
                  <div className="mt-4 mb-5 flex justify-center"><item.icon size={40} style={{ color: item.color }} strokeWidth={1.5} /></div>
                  <h3 className="text-lg font-heading font-bold mb-2" style={{ color: '#13362e' }}>{item.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{item.description}</p>
                  {index < 3 && (<div className="hidden lg:block absolute top-1/2 -right-4 -translate-y-1/2"><ArrowRight size={20} style={{ color: '#b79458' }} /></div>)}
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY SHOWCASE */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <AnimatedSection>
            <div className="text-center mb-14">
              <span className="text-teal text-sm font-semibold tracking-[0.15em] uppercase">Our Gallery</span>
              <h2 className="text-3xl md:text-4xl font-heading font-bold mt-3 mb-4" style={{ color: '#13362e' }}>Moments That <span className="gradient-text">Matter</span></h2>
              <div className="section-divider mb-4" />
              <p className="text-gray-500 max-w-2xl mx-auto">A glimpse into the lives we touch and the communities we empower</p>
            </div>
          </AnimatedSection>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
            {galleryImages.slice(0, 8).map((img, index) => (
              <AnimatedSection key={index} delay={index * 0.05} direction="up">
                <div className={`img-zoom group relative ${index === 0 ? 'md:col-span-2 md:row-span-2' : ''}`}>
                  <img src={img} alt={`Gallery image ${index + 1}`} className={`w-full object-cover rounded-2xl ${index === 0 ? 'h-48 md:h-full' : 'h-48 md:h-56'}`} />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 rounded-2xl flex items-end p-4"><Camera size={20} className="text-white/80" /></div>
                </div>
              </AnimatedSection>
            ))}
          </div>
          <AnimatedSection>
            <div className="text-center mt-10">
              <Link to="/gallery" className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-teal-glow" style={{ background: 'linear-gradient(135deg, #47a5af, #6bc4ce)' }}><Camera size={18} /> View Full Gallery <ArrowRight size={18} /></Link>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* GET INVOLVED CTA */}
      <section className="section-padding bg-cream">
        <div className="container-custom">
          <AnimatedSection>
            <div className="text-center mb-14">
              <span className="text-gold text-sm font-semibold tracking-[0.15em] uppercase">Make A Difference</span>
              <h2 className="text-3xl md:text-4xl font-heading font-bold mt-3 mb-4" style={{ color: '#13362e' }}>Join Us in Creating Change</h2>
              <div className="section-divider mb-4" />
              <p className="text-gray-500 max-w-2xl mx-auto">Your support transforms lives. Become part of a movement creating lasting change.</p>
            </div>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'Volunteer', description: 'Share your time and skills to make a direct impact in our communities', icon: Users, color: '#b79458' },
              { title: 'Donate', description: 'Your financial support helps us reach more people and create greater impact', icon: Heart, color: '#47a5af' },
              { title: 'Partner', description: 'Join us as a corporate partner and amplify our mission together', icon: ShoppingBasket, color: '#b79458' },
            ].map((item, index) => (
              <AnimatedSection key={item.title} delay={index * 0.1} direction="up">
                <div className="bg-white rounded-2xl p-8 text-center shadow-sm hover:shadow-card-hover transition-all duration-500 group border border-gray-100">
                  <div className="mb-5 flex justify-center">
                    <div className="w-16 h-16 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300" style={{ backgroundColor: `${item.color}12` }}><item.icon size={28} style={{ color: item.color }} /></div>
                  </div>
                  <h3 className="text-xl font-heading font-bold mb-3" style={{ color: '#13362e' }}>{item.title}</h3>
                  <p className="text-gray-500 mb-6 text-sm leading-relaxed">{item.description}</p>
                  <Link to="/contact" className="inline-flex items-center justify-center gap-2 w-full py-3 rounded-xl font-semibold text-sm border-2 transition-all duration-300 hover:text-white" style={{ color: item.color, borderColor: item.color }} onMouseEnter={(e) => { e.target.style.backgroundColor = item.color; e.target.style.color = 'white' }} onMouseLeave={(e) => { e.target.style.backgroundColor = 'transparent'; e.target.style.color = item.color }}>Get Started <ArrowRight size={16} /></Link>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
