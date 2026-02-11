import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link } from 'react-router-dom'
import AnimatedSection from '../components/common/AnimatedSection'
import Button from '../components/common/Button'
import { Phone, Mail, MapPin, Clock, Send, CheckCircle, Users, Heart, ArrowRight } from 'lucide-react'

const Contact = () => {
  const [submitted, setSubmitted] = useState(false)
  const { register, handleSubmit, formState: { errors }, reset } = useForm()

  const onSubmit = (data) => {
    console.log('Form submitted:', data)
    setSubmitted(true)
    reset()
    setTimeout(() => setSubmitted(false), 5000)
  }

  const contactInfo = [
    { icon: Phone, label: 'Call Us', value: '08028461579', link: 'tel:08028461579', color: '#b79458' },
    { icon: Mail, label: 'Email Us', value: 'comfortinlight1@gmail.com', link: 'mailto:comfortinlight1@gmail.com', color: '#47a5af' },
    { icon: MapPin, label: 'Visit Us', value: 'Lagos, Nigeria', link: '#', color: '#b79458' },
    { icon: Clock, label: 'Working Hours', value: 'Monday - Friday: 9:00 AM - 5:00 PM', link: '#', color: '#47a5af' },
  ]

  return (
    <div className="bg-white">
      {/* Hero Banner */}
      <section className="relative pt-24 pb-16 overflow-hidden" style={{ background: 'linear-gradient(135deg, #13362e 0%, #1a4a3e 50%, #0a1f1a 100%)' }}>
        <div className="absolute inset-0 overlay-pattern opacity-10" />
        <div className="container-custom relative z-10 pt-8">
          <AnimatedSection>
            <nav className="text-sm text-white/50 mb-4">
              <Link to="/" className="hover:text-gold transition-colors">Home</Link>
              <span className="mx-2">/</span>
              <span className="text-white">Contact Us</span>
            </nav>
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4">
              Contact <span className="gradient-text">Us</span>
            </h1>
            <p className="text-white/60 max-w-2xl text-lg">
              We'd love to hear from you. Get in touch and let's work together to make a difference.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Main Content */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <AnimatedSection direction="right">
              <div className="bg-white rounded-2xl p-8 md:p-10 shadow-sm border border-gray-100">
                <h2 className="text-2xl font-heading font-bold mb-2" style={{ color: '#13362e' }}>Send Us a Message</h2>
                <div className="section-divider-left mb-6" />
                {submitted && (
                  <div className="mb-6 p-4 rounded-xl flex items-center space-x-3 border" style={{ backgroundColor: '#47a5af10', borderColor: '#47a5af30' }}>
                    <CheckCircle size={20} style={{ color: '#47a5af' }} />
                    <p className="text-gray-700 text-sm">Thank you! Your message has been sent successfully.</p>
                  </div>
                )}
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="name" className="block text-sm font-semibold mb-2" style={{ color: '#13362e' }}>
                        Name <span className="text-red-500">*</span>
                      </label>
                      <input type="text" id="name" {...register('name', { required: 'Name is required' })} className={`w-full px-4 py-3 rounded-xl border ${errors.name ? 'border-red-400' : 'border-gray-200'} focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal text-sm transition-all`} placeholder="Your full name" />
                      {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-semibold mb-2" style={{ color: '#13362e' }}>
                        Email <span className="text-red-500">*</span>
                      </label>
                      <input type="email" id="email" {...register('email', { required: 'Email is required', pattern: { value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i, message: 'Invalid email address' } })} className={`w-full px-4 py-3 rounded-xl border ${errors.email ? 'border-red-400' : 'border-gray-200'} focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal text-sm transition-all`} placeholder="your.email@example.com" />
                      {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="phone" className="block text-sm font-semibold mb-2" style={{ color: '#13362e' }}>Phone</label>
                      <input type="tel" id="phone" {...register('phone')} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal text-sm transition-all" placeholder="Your phone number" />
                    </div>
                    <div>
                      <label htmlFor="subject" className="block text-sm font-semibold mb-2" style={{ color: '#13362e' }}>Subject</label>
                      <input type="text" id="subject" {...register('subject')} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal text-sm transition-all" placeholder="What is this regarding?" />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-semibold mb-2" style={{ color: '#13362e' }}>
                      Message <span className="text-red-500">*</span>
                    </label>
                    <textarea id="message" rows={5} {...register('message', { required: 'Message is required' })} className={`w-full px-4 py-3 rounded-xl border ${errors.message ? 'border-red-400' : 'border-gray-200'} focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal resize-none text-sm transition-all`} placeholder="Tell us how we can help..." />
                    {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message.message}</p>}
                  </div>
                  <button type="submit" className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-xl text-white font-semibold transition-all duration-300 hover:shadow-gold-glow hover:scale-[1.02]" style={{ background: 'linear-gradient(135deg, #b79458, #d4b06a)' }}>
                    <Send size={16} /> Send Message
                  </button>
                </form>
              </div>
            </AnimatedSection>

            {/* Contact Information */}
            <AnimatedSection direction="left" delay={0.2}>
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-heading font-bold mb-2" style={{ color: '#13362e' }}>Get in Touch</h2>
                  <div className="section-divider-left mb-4" />
                  <p className="text-gray-500 mb-8">
                    Whether you want to volunteer, donate, partner with us, or simply learn more about
                    our work, we are here to help.
                  </p>
                </div>
                {contactInfo.map((info, index) => (
                  <AnimatedSection key={info.label} delay={index * 0.1} direction="up">
                    <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-card-hover transition-all duration-500 group">
                      <div className="flex items-start space-x-4">
                        <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform" style={{ backgroundColor: `${info.color}12` }}>
                          <info.icon size={22} style={{ color: info.color }} />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-sm mb-1" style={{ color: '#13362e' }}>{info.label}</h3>
                          {info.link !== '#' ? (
                            <a href={info.link} className="text-gray-500 text-sm hover:text-gold transition-colors">{info.value}</a>
                          ) : (
                            <p className="text-gray-500 text-sm">{info.value}</p>
                          )}
                        </div>
                      </div>
                    </div>
                  </AnimatedSection>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-12 bg-cream overlay-pattern">
        <div className="container-custom">
          <AnimatedSection>
            <div className="text-center mb-8">
              <span className="text-teal text-sm font-semibold tracking-[0.15em] uppercase">Location</span>
              <h2 className="text-2xl font-heading font-bold mt-2" style={{ color: '#13362e' }}>Find Us</h2>
            </div>
            <div className="w-full h-96 rounded-2xl overflow-hidden shadow-lg border border-gray-100">
              <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3964.5!2d3.3792!3d6.5244!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwMzEnMjcuOSJOIDPCsDIyJzQ1LjEiRQ!5e0!3m2!1sen!2sng!4v1234567890" width="100%" height="100%" style={{ border: 0 }} allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="Comfort in Light Foundation Location"></iframe>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Get Involved Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <AnimatedSection>
            <div className="text-center mb-14">
              <span className="text-gold text-sm font-semibold tracking-[0.15em] uppercase">Support Us</span>
              <h2 className="text-3xl md:text-4xl font-heading font-bold mt-3 mb-4" style={{ color: '#13362e' }}>Ways to Support Us</h2>
              <div className="section-divider mb-4" />
              <p className="text-gray-500 max-w-2xl mx-auto">There are many ways you can get involved and make a difference</p>
            </div>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'Volunteer', description: 'Share your time and expertise to support our programs.', icon: Users, color: '#b79458', action: 'Become a Volunteer' },
              { title: 'Donate', description: 'Your financial contribution helps us create sustainable change.', icon: Heart, color: '#47a5af', action: 'Make a Donation' },
              { title: 'Partner', description: 'Join us as a corporate partner through collaboration.', icon: Users, color: '#b79458', action: 'Partner With Us' },
            ].map((item, index) => (
              <AnimatedSection key={item.title} delay={index * 0.1} direction="up">
                <div className="bg-white rounded-2xl p-8 text-center shadow-sm hover:shadow-card-hover transition-all duration-500 group border border-gray-100">
                  <div className="mb-5 flex justify-center">
                    <div className="w-16 h-16 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300" style={{ backgroundColor: `${item.color}12` }}>
                      <item.icon size={28} style={{ color: item.color }} />
                    </div>
                  </div>
                  <h3 className="text-xl font-heading font-bold mb-3" style={{ color: '#13362e' }}>{item.title}</h3>
                  <p className="text-gray-500 mb-6 text-sm leading-relaxed">{item.description}</p>
                  <button className="inline-flex items-center justify-center gap-2 w-full py-3 rounded-xl font-semibold text-sm border-2 transition-all duration-300 hover:text-white" style={{ color: item.color, borderColor: item.color }} onMouseEnter={(e) => { e.target.style.backgroundColor = item.color; e.target.style.color = 'white' }} onMouseLeave={(e) => { e.target.style.backgroundColor = 'transparent'; e.target.style.color = item.color }}>
                    {item.action} <ArrowRight size={16} />
                  </button>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Contact
