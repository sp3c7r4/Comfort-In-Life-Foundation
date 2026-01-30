import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link } from 'react-router-dom'
import AnimatedSection from '../components/common/AnimatedSection'
import Card from '../components/common/Card'
import Button from '../components/common/Button'
import { Phone, Mail, MapPin, Clock, Send, CheckCircle } from 'lucide-react'

const Contact = () => {
  const [submitted, setSubmitted] = useState(false)
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm()

  const onSubmit = (data) => {
    console.log('Form submitted:', data)
    setSubmitted(true)
    reset()
    setTimeout(() => setSubmitted(false), 5000)
  }

  const contactInfo = [
    {
      icon: Phone,
      label: 'Call Us',
      value: '08028461579',
      link: 'tel:08028461579',
      color: '#b79458',
    },
    {
      icon: Mail,
      label: 'Email Us',
      value: 'comfortinlight1@gmail.com',
      link: 'mailto:comfortinlight1@gmail.com',
      color: '#47a5af',
    },
    {
      icon: MapPin,
      label: 'Visit Us',
      value: 'Lagos, Nigeria',
      link: '#',
      color: '#b79458',
    },
    {
      icon: Clock,
      label: 'Working Hours',
      value: 'Monday - Friday: 9:00 AM - 5:00 PM',
      link: '#',
      color: '#47a5af',
    },
  ]

  return (
    <div className="bg-white pt-32">
      {/* Hero Section */}
      <section className="py-12 bg-white">
        <div className="container-custom">
          <AnimatedSection>
            <nav className="text-sm text-gray-600 mb-4">
              <Link to="/" className="hover:text-gold transition-colors">Home</Link>
              <span className="mx-2">/</span>
              <span className="text-gray-800">Contact Us</span>
            </nav>
            <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4" style={{ color: '#13362e' }}>
              Contact Us
            </h1>
            <p className="text-lg text-gray-700 max-w-3xl">
              We'd love to hear from you. Get in touch with us and let's work together to make a difference.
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
              <Card>
                <h2 className="text-2xl font-heading font-bold mb-6" style={{ color: '#13362e' }}>
                  Send Us a Message
                </h2>
                {submitted && (
                  <div className="mb-6 p-4 rounded-lg flex items-center space-x-2" style={{ backgroundColor: '#47a5af20' }}>
                    <CheckCircle size={20} style={{ color: '#47a5af' }} />
                    <p className="text-gray-700">Thank you! Your message has been sent successfully.</p>
                  </div>
                )}
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold mb-2" style={{ color: '#13362e' }}>
                      Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      {...register('name', { required: 'Name is required' })}
                      className={`w-full px-4 py-3 rounded-lg border ${
                        errors.name ? 'border-red-500' : 'border-gray-300'
                      } focus:outline-none focus:ring-2 focus:ring-teal`}
                      placeholder="Your full name"
                    />
                    {errors.name && (
                      <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold mb-2" style={{ color: '#13362e' }}>
                      Email <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      {...register('email', {
                        required: 'Email is required',
                        pattern: {
                          value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                          message: 'Invalid email address',
                        },
                      })}
                      className={`w-full px-4 py-3 rounded-lg border ${
                        errors.email ? 'border-red-500' : 'border-gray-300'
                      } focus:outline-none focus:ring-2 focus:ring-teal`}
                      placeholder="your.email@example.com"
                    />
                    {errors.email && (
                      <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-semibold mb-2" style={{ color: '#13362e' }}>
                      Phone
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      {...register('phone')}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-teal"
                      placeholder="Your phone number"
                    />
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-semibold mb-2" style={{ color: '#13362e' }}>
                      Subject
                    </label>
                    <input
                      type="text"
                      id="subject"
                      {...register('subject')}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-teal"
                      placeholder="What is this regarding?"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-semibold mb-2" style={{ color: '#13362e' }}>
                      Message <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      id="message"
                      rows={6}
                      {...register('message', { required: 'Message is required' })}
                      className={`w-full px-4 py-3 rounded-lg border ${
                        errors.message ? 'border-red-500' : 'border-gray-300'
                      } focus:outline-none focus:ring-2 focus:ring-teal resize-none`}
                      placeholder="Tell us how we can help..."
                    />
                    {errors.message && (
                      <p className="text-red-500 text-sm mt-1">{errors.message.message}</p>
                    )}
                  </div>

                  <Button
                    type="submit"
                    variant="primary"
                    className="w-full flex items-center justify-center"
                  >
                    <Send size={18} className="mr-2" />
                    Send Message
                  </Button>
                </form>
              </Card>
            </AnimatedSection>

            {/* Contact Information */}
            <AnimatedSection direction="left" delay={0.2}>
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-heading font-bold mb-6" style={{ color: '#13362e' }}>
                    Get in Touch
                  </h2>
                  <p className="text-gray-700 mb-8">
                    Whether you want to volunteer, donate, partner with us, or simply learn more about 
                    our work, we're here to help. Reach out through any of the channels below.
                  </p>
                </div>

                {contactInfo.map((info, index) => (
                  <AnimatedSection key={info.label} delay={index * 0.1} direction="up">
                    <Card>
                      <div className="flex items-start space-x-4">
                        <div
                          className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
                          style={{ backgroundColor: `${info.color}20` }}
                        >
                          <info.icon size={24} style={{ color: info.color }} />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold mb-1" style={{ color: '#13362e' }}>
                            {info.label}
                          </h3>
                          {info.link !== '#' ? (
                            <a
                              href={info.link}
                              className="text-gray-700 hover:text-gold transition-colors duration-300"
                            >
                              {info.value}
                            </a>
                          ) : (
                            <p className="text-gray-700">{info.value}</p>
                          )}
                        </div>
                      </div>
                    </Card>
                  </AnimatedSection>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-12 bg-light-gray">
        <div className="container-custom">
          <AnimatedSection>
            <h2 className="text-2xl font-heading font-bold mb-6 text-center" style={{ color: '#13362e' }}>
              Find Us
            </h2>
            <div className="w-full h-96 rounded-xl overflow-hidden shadow-lg">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3964.5!2d3.3792!3d6.5244!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwMzEnMjcuOSJOIDPCsDIyJzQ1LjEiRQ!5e0!3m2!1sen!2sng!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Comfort in Light Foundation Location"
              ></iframe>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Get Involved Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <AnimatedSection>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-center mb-4" style={{ color: '#13362e' }}>
              Ways to Support Us
            </h2>
            <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
              There are many ways you can get involved and make a difference in the lives of those we serve
            </p>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Volunteer',
                description: 'Share your time and expertise to support our programs and make a direct impact in communities.',
                icon: '👥',
                action: 'Become a Volunteer',
              },
              {
                title: 'Donate',
                description: 'Your financial contribution helps us reach more people and create sustainable change.',
                icon: '❤️',
                action: 'Make a Donation',
              },
              {
                title: 'Partner',
                description: 'Join us as a corporate partner and amplify our mission through collaboration.',
                icon: '🤝',
                action: 'Partner With Us',
              },
            ].map((item, index) => (
              <AnimatedSection key={item.title} delay={index * 0.1} direction="up">
                <Card className="text-center">
                  <div className="text-5xl mb-4">{item.icon}</div>
                  <h3 className="text-xl font-heading font-bold mb-3" style={{ color: '#13362e' }}>
                    {item.title}
                  </h3>
                  <p className="text-gray-600 mb-6 text-sm">{item.description}</p>
                  <Button variant="primary" className="w-full">
                    {item.action}
                  </Button>
                </Card>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Contact

