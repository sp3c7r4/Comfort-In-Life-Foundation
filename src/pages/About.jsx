import { Link } from 'react-router-dom'
import AnimatedSection from '../components/common/AnimatedSection'
import Card from '../components/common/Card'
import Button from '../components/common/Button'
import {
  Eye,
  Target,
  Heart,
  Shield,
  Lightbulb,
  Users,
  Award,
  TrendingUp,
  CheckCircle,
  ArrowRight,
} from 'lucide-react'
import about from "./../assets/about.jpeg"
import mrsIfekoya from "./../assets/Mrs Ifekoya.jpeg"
import yetundeAluko from "./../assets/Yetunde Aluko.jpeg"
import owonifariPatricia from "./../assets/patricia.jpeg"

const About = () => {
  const values = [
    { name: 'Compassion', description: 'We approach every individual with empathy and understanding', icon: Heart, color: '#b79458' },
    { name: 'Integrity', description: 'We maintain the highest standards of honesty and transparency', icon: Shield, color: '#47a5af' },
    { name: 'Empowerment', description: 'We believe in giving people the tools to transform their own lives', icon: Lightbulb, color: '#b79458' },
    { name: 'Innovation', description: 'We continuously seek new and effective ways to create impact', icon: TrendingUp, color: '#47a5af' },
    { name: 'Community', description: 'We build strong networks of support and collaboration', icon: Users, color: '#b79458' },
    { name: 'Hope', description: 'We inspire optimism and belief in a brighter future', icon: Award, color: '#47a5af' },
  ]

  const teamMembers = [
    { name: 'Mrs Kikelomo Ifekoya', role: 'Founder', bio: 'Visionary leader dedicated to empowering women, youths, and vulnerable individuals across communities.', image: mrsIfekoya },
    { name: 'Yetunde Aluko', role: 'Financial Secretary', bio: 'Committed to ensuring transparency and accountability in the foundation\'s financial operations.', image: yetundeAluko },
    { name: 'Owonifari Patricia', role: 'Publicity Secretary', bio: 'Dedicated to promoting the foundation\'s mission and engaging with the community.', image: owonifariPatricia },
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
              <span className="text-white">About Us</span>
            </nav>
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4">
              About <span className="gradient-text">Us</span>
            </h1>
            <p className="text-white/60 max-w-2xl text-lg">
              Learn about our mission, vision, values, and the dedicated team working to empower
              women, youths, and vulnerable individuals across our communities.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Our Story */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection direction="right">
              <div className="img-zoom rounded-2xl shadow-2xl">
                <img src={about} alt="Our story" className="w-full h-[450px] object-cover" />
              </div>
            </AnimatedSection>
            <AnimatedSection direction="left" delay={0.2}>
              <div className="flex items-center gap-2 mb-4">
                <span className="section-divider-left" />
                <span className="text-gold text-sm font-semibold tracking-[0.15em] uppercase">Our Story</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6 leading-tight" style={{ color: '#13362e' }}>
                A Journey of <span className="gradient-text">Impact</span>
              </h2>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Comfort in Light Foundation was born from a deep recognition of the challenges facing
                women, youths, and vulnerable individuals in our communities. Founded with a vision to
                create lasting change, we began as a small initiative focused on providing skills training
                and support to those who needed it most.
              </p>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Over the years, we have grown into a comprehensive organization that addresses multiple
                aspects of empowerment from education and skills development to economic opportunities and
                community support.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Today, we continue to expand our reach, working tirelessly to break down barriers and
                create pathways to success for those we serve.
              </p>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="section-padding bg-cream overlay-pattern">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <AnimatedSection direction="up">
              <div className="h-full bg-white rounded-2xl p-8 md:p-10 shadow-sm border border-gray-100 hover:shadow-card-hover transition-all duration-500 group" style={{ borderTop: '3px solid #47a5af' }}>
                <div className="flex items-center mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-teal/10 flex items-center justify-center mr-4 group-hover:scale-110 transition-transform">
                    <Eye size={26} className="text-teal" />
                  </div>
                  <h3 className="text-2xl font-heading font-bold" style={{ color: '#13362e' }}>Our Vision</h3>
                </div>
                <p className="text-lg text-gray-600 italic leading-relaxed">
                  "A world where Women, Youths and other Vulnerable people are able to overcome
                  poverty, Ignorance and injustices"
                </p>
              </div>
            </AnimatedSection>
            <AnimatedSection direction="up" delay={0.2}>
              <div className="h-full bg-white rounded-2xl p-8 md:p-10 shadow-sm border border-gray-100 hover:shadow-card-hover transition-all duration-500 group" style={{ borderTop: '3px solid #b79458' }}>
                <div className="flex items-center mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-gold/10 flex items-center justify-center mr-4 group-hover:scale-110 transition-transform">
                    <Target size={26} className="text-gold" />
                  </div>
                  <h3 className="text-2xl font-heading font-bold" style={{ color: '#13362e' }}>Our Mission</h3>
                </div>
                <p className="text-lg text-gray-600 italic leading-relaxed">
                  "Working with women and other Vulnerable individuals to end poverty and ignorance"
                </p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <AnimatedSection>
            <div className="text-center mb-14">
              <span className="text-gold text-sm font-semibold tracking-[0.15em] uppercase">What Guides Us</span>
              <h2 className="text-3xl md:text-4xl font-heading font-bold mt-3 mb-4" style={{ color: '#13362e' }}>Our Values</h2>
              <div className="section-divider mb-4" />
              <p className="text-gray-500 max-w-2xl mx-auto">These core values guide everything we do and shape how we interact with the communities we serve</p>
            </div>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((value, index) => (
              <AnimatedSection key={value.name} delay={index * 0.1} direction="up">
                <div className="bg-white rounded-2xl p-7 shadow-sm border border-gray-100 hover:shadow-card-hover transition-all duration-500 group text-center">
                  <div className="mb-4 flex justify-center">
                    <div className="w-16 h-16 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300" style={{ backgroundColor: `${value.color}12` }}>
                      <value.icon size={28} style={{ color: value.color }} />
                    </div>
                  </div>
                  <h3 className="text-lg font-heading font-bold mb-2" style={{ color: '#13362e' }}>{value.name}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{value.description}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Our Team */}
      <section className="section-padding bg-cream overlay-pattern">
        <div className="container-custom">
          <AnimatedSection>
            <div className="text-center mb-14">
              <span className="text-teal text-sm font-semibold tracking-[0.15em] uppercase">Our People</span>
              <h2 className="text-3xl md:text-4xl font-heading font-bold mt-3 mb-4" style={{ color: '#13362e' }}>Meet Our Team</h2>
              <div className="section-divider mb-4" />
              <p className="text-gray-500 max-w-2xl mx-auto">The passionate individuals driving our mission forward</p>
            </div>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {teamMembers.map((member, index) => (
              <AnimatedSection key={member.name} delay={index * 0.1} direction="up">
                <div className="bg-white rounded-2xl p-8 text-center shadow-sm hover:shadow-card-hover transition-all duration-500 group border border-gray-100">
                  <div className="relative w-28 h-28 mx-auto mb-5">
                    <img src={member.image} alt={member.name} className="w-28 h-28 rounded-full object-cover shadow-lg" style={{ border: '3px solid #b79458' }} />
                    <div className="absolute inset-0 rounded-full ring-2 ring-teal/20 ring-offset-4 ring-offset-white" />
                  </div>
                  <h3 className="text-lg font-heading font-bold mb-1" style={{ color: '#13362e' }}>{member.name}</h3>
                  <p className="text-sm font-semibold mb-3" style={{ color: '#b79458' }}>{member.role}</p>
                  <p className="text-gray-500 text-sm leading-relaxed">{member.bio}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Our Impact */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <AnimatedSection>
            <div className="text-center mb-14">
              <span className="text-gold text-sm font-semibold tracking-[0.15em] uppercase">Results</span>
              <h2 className="text-3xl md:text-4xl font-heading font-bold mt-3 mb-4" style={{ color: '#13362e' }}>Our Impact</h2>
              <div className="section-divider mb-4" />
            </div>
          </AnimatedSection>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-12">
            <AnimatedSection direction="right">
              <div className="img-zoom rounded-2xl shadow-2xl">
                <img src="https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=800&h=600&fit=crop" alt="Impact" className="w-full h-[380px] object-cover" />
              </div>
            </AnimatedSection>
            <AnimatedSection direction="left" delay={0.2}>
              <h3 className="text-2xl font-heading font-bold mb-6" style={{ color: '#13362e' }}>Making a Real Difference</h3>
              <div className="space-y-4">
                {[
                  { text: '500+ lives directly impacted through our programs', color: '#b79458' },
                  { text: '15 communities actively engaged and supported', color: '#47a5af' },
                  { text: '8 active programs addressing different needs', color: '#b79458' },
                  { text: '92% program completion rate', color: '#47a5af' },
                  { text: '78% employment rate among program graduates', color: '#b79458' },
                ].map((item, i) => (
                  <div key={i} className="flex items-start space-x-3">
                    <div className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5" style={{ backgroundColor: `${item.color}15` }}>
                      <CheckCircle size={16} style={{ color: item.color }} />
                    </div>
                    <p className="text-gray-600">{item.text}</p>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </div>
          <AnimatedSection>
            <div className="text-center">
              <Button variant="primary" to="/contact">Join Our Mission</Button>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  )
}

export default About
