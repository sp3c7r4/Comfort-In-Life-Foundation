import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import AnimatedSection from '../components/common/AnimatedSection'
import { supabase } from '../lib/supabase'
import { X, ChevronLeft, ChevronRight, ZoomIn, Camera } from 'lucide-react'

import img1 from "./../assets/1.jpeg"
import img2 from "./../assets/2.jpeg"
import img3 from "./../assets/3.jpeg"
import img4 from "./../assets/4.jpeg"
import img5 from "./../assets/5.jpeg"
import about from "./../assets/about.jpeg"
import g1 from "./../assets/WhatsApp Image 2026-01-15 at 13.55.31.jpeg"
import g2 from "./../assets/WhatsApp Image 2026-01-15 at 13.55.34.jpeg"
import g3 from "./../assets/WhatsApp Image 2026-01-15 at 13.58.13.jpeg"
import g4 from "./../assets/WhatsApp Image 2026-01-15 at 14.02.03.jpeg"
import g5 from "./../assets/WhatsApp Image 2026-01-15 at 14.22.48.jpeg"
import g6 from "./../assets/WhatsApp Image 2026-01-15 at 14.22.49 (1).jpeg"
import g7 from "./../assets/WhatsApp Image 2026-01-15 at 14.22.49.jpeg"
import g8 from "./../assets/WhatsApp Image 2026-01-15 at 14.22.50 (1).jpeg"
import g9 from "./../assets/WhatsApp Image 2026-01-15 at 14.22.50.jpeg"
import g10 from "./../assets/WhatsApp Image 2026-01-15 at 14.22.51 (1).jpeg"
import g11 from "./../assets/WhatsApp Image 2026-01-15 at 14.22.51.jpeg"
import g12 from "./../assets/WhatsApp Image 2026-01-15 at 14.22.53 (1).jpeg"
import g13 from "./../assets/WhatsApp Image 2026-01-15 at 14.22.53.jpeg"
import g14 from "./../assets/WhatsApp Image 2026-01-15 at 14.22.54.jpeg"

const staticImages = [
  { src: img1, caption: 'Community Outreach Program', category: 'Programs' },
  { src: img2, caption: 'Women Empowerment Workshop', category: 'Empowerment' },
  { src: img3, caption: 'Youth Skills Training', category: 'Youth' },
  { src: img4, caption: 'Educational Support Initiative', category: 'Education' },
  { src: img5, caption: 'Community Gathering', category: 'Community' },
  { src: about, caption: 'Foundation Team', category: 'Team' },
  { src: g1, caption: 'Outreach Activity', category: 'Programs' },
  { src: g2, caption: 'Skills Development Session', category: 'Empowerment' },
  { src: g3, caption: 'Community Engagement', category: 'Community' },
  { src: g4, caption: 'Youth Mentorship Program', category: 'Youth' },
  { src: g5, caption: 'Foundation Event', category: 'Programs' },
  { src: g6, caption: 'Women Leadership Training', category: 'Empowerment' },
  { src: g7, caption: 'Community Support Drive', category: 'Community' },
  { src: g8, caption: 'Education Initiative', category: 'Education' },
  { src: g9, caption: 'Team Building Activity', category: 'Team' },
  { src: g10, caption: 'Resource Distribution', category: 'Programs' },
  { src: g11, caption: 'Youth Development Workshop', category: 'Youth' },
  { src: g12, caption: 'Community Impact Project', category: 'Community' },
  { src: g13, caption: 'Foundation Milestone', category: 'Programs' },
  { src: g14, caption: 'Empowerment Celebration', category: 'Empowerment' },
]

const Gallery = () => {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [lightboxIndex, setLightboxIndex] = useState(null)
  const [allImages, setAllImages] = useState(staticImages)

  useEffect(() => {
    const fetchDynamicImages = async () => {
      try {
        const { data, error } = await supabase
          .from('gallery_images')
          .select('*')
          .order('created_at', { ascending: false })

        if (!error && data?.length) {
          const dynamicImages = data.map((img) => ({
            src: img.url,
            caption: img.caption,
            category: img.category,
          }))
          setAllImages([...dynamicImages, ...staticImages])
        }
      } catch {
        // Supabase not configured yet — just use static images
      }
    }
    fetchDynamicImages()
  }, [])

  const categories = ['All', ...new Set(allImages.map((img) => img.category))]

  const filteredImages = selectedCategory === 'All'
    ? allImages
    : allImages.filter(img => img.category === selectedCategory)

  const openLightbox = (index) => setLightboxIndex(index)
  const closeLightbox = () => setLightboxIndex(null)
  const nextImage = () => setLightboxIndex((prev) => (prev + 1) % filteredImages.length)
  const prevImage = () => setLightboxIndex((prev) => (prev - 1 + filteredImages.length) % filteredImages.length)

  const handleKeyDown = (e) => {
    if (lightboxIndex === null) return
    if (e.key === 'Escape') closeLightbox()
    if (e.key === 'ArrowRight') nextImage()
    if (e.key === 'ArrowLeft') prevImage()
  }

  return (
    <div className="bg-white" onKeyDown={handleKeyDown} tabIndex={0}>
      {/* Hero Banner */}
      <section className="relative pt-24 pb-16 overflow-hidden" style={{ background: 'linear-gradient(135deg, #13362e 0%, #1a4a3e 50%, #0a1f1a 100%)' }}>
        <div className="absolute inset-0 overlay-pattern opacity-10" />
        <div className="container-custom relative z-10 pt-8">
          <AnimatedSection>
            <nav className="text-sm text-white/50 mb-4">
              <Link to="/" className="hover:text-gold transition-colors">Home</Link>
              <span className="mx-2">/</span>
              <span className="text-white">Gallery</span>
            </nav>
            <div className="flex items-center gap-3 mb-4">
              <Camera size={28} className="text-gold" />
              <h1 className="text-4xl md:text-5xl font-heading font-bold text-white">
                Our <span className="gradient-text">Gallery</span>
              </h1>
            </div>
            <p className="text-white/60 max-w-2xl text-lg">
              Explore moments from our programs, community events, and the lives we've touched through our work.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="sticky top-[72px] z-30 bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm">
        <div className="container-custom">
          <div className="flex items-center gap-2 py-4 overflow-x-auto no-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-5 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-300 ${
                  selectedCategory === cat
                    ? 'text-white shadow-lg'
                    : 'text-gray-600 bg-gray-100 hover:bg-gray-200'
                }`}
                style={selectedCategory === cat ? { background: 'linear-gradient(135deg, #b79458, #d4b06a)' } : {}}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <motion.div
            layout
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-5"
          >
            <AnimatePresence>
              {filteredImages.map((image, index) => (
                <motion.div
                  key={image.src + index}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4, delay: index * 0.03 }}
                  className={`group relative cursor-pointer overflow-hidden rounded-2xl ${
                    index % 7 === 0 ? 'md:col-span-2 md:row-span-2' : ''
                  }`}
                  onClick={() => openLightbox(index)}
                >
                  <img
                    src={image.src}
                    alt={image.caption}
                    className={`w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 ${
                      index % 7 === 0 ? 'h-56 md:h-full' : 'h-48 md:h-64'
                    }`}
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-4 md:p-5">
                    <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                      <span className="text-gold text-xs font-semibold tracking-wider uppercase">{image.category}</span>
                      <p className="text-white font-semibold text-sm mt-1">{image.caption}</p>
                    </div>
                    <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500">
                      <ZoomIn size={18} className="text-white" />
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {filteredImages.length === 0 && (
            <div className="text-center py-20">
              <Camera size={48} className="mx-auto mb-4 text-gray-300" />
              <p className="text-gray-400 text-lg">No images found in this category</p>
            </div>
          )}
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
            onClick={closeLightbox}
          >
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors z-10"
            >
              <X size={24} />
            </button>

            <button
              onClick={(e) => { e.stopPropagation(); prevImage() }}
              className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors z-10"
            >
              <ChevronLeft size={28} />
            </button>

            <button
              onClick={(e) => { e.stopPropagation(); nextImage() }}
              className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors z-10"
            >
              <ChevronRight size={28} />
            </button>

            <motion.div
              key={lightboxIndex}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="max-w-5xl max-h-[85vh] mx-4"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={filteredImages[lightboxIndex].src}
                alt={filteredImages[lightboxIndex].caption}
                className="max-w-full max-h-[80vh] object-contain rounded-lg"
              />
              <div className="text-center mt-4">
                <p className="text-white font-semibold">{filteredImages[lightboxIndex].caption}</p>
                <p className="text-white/40 text-sm mt-1">
                  {lightboxIndex + 1} / {filteredImages.length}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default Gallery
