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
} from 'lucide-react'
import about from "./../assets/about.jpeg"

const About = () => {
  const values = [
    {
      name: 'Compassion',
      description: 'We approach every individual with empathy and understanding',
      icon: Heart,
      color: '#b79458',
    },
    {
      name: 'Integrity',
      description: 'We maintain the highest standards of honesty and transparency',
      icon: Shield,
      color: '#47a5af',
    },
    {
      name: 'Empowerment',
      description: 'We believe in giving people the tools to transform their own lives',
      icon: Lightbulb,
      color: '#b79458',
    },
    {
      name: 'Innovation',
      description: 'We continuously seek new and effective ways to create impact',
      icon: TrendingUp,
      color: '#47a5af',
    },
    {
      name: 'Community',
      description: 'We build strong networks of support and collaboration',
      icon: Users,
      color: '#b79458',
    },
    {
      name: 'Hope',
      description: 'We inspire optimism and belief in a brighter future',
      icon: Award,
      color: '#47a5af',
    },
  ]

  const teamMembers = [
    {
      name: 'Dr. Sarah Johnson',
      role: 'Founder & Executive Director',
      bio: 'Passionate advocate for women and youth empowerment with over 15 years of experience.',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
    },
    {
      name: 'Michael Adebayo',
      role: 'Program Director',
      bio: 'Dedicated to creating sustainable programs that transform communities.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
    },
    {
      name: 'Amina Hassan',
      role: 'Community Outreach Coordinator',
      bio: 'Building bridges between the foundation and the communities we serve.',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop',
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
              <span className="text-gray-800">About Us</span>
            </nav>
            <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4" style={{ color: '#13362e' }}>
              About Us
            </h1>
            <p className="text-lg text-gray-700 max-w-3xl">
              Learn about our mission, vision, values, and the dedicated team working to empower 
              women, youths, and vulnerable individuals across our communities.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection direction="right">
              <img
                src={about}
                alt="Our story"
                className="w-full h-auto rounded-xl shadow-lg"
              />
            </AnimatedSection>
            <AnimatedSection direction="left" delay={0.2}>
              <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6" style={{ color: '#13362e' }}>
                Our Story
              </h2>
              <p className="text-gray-700 mb-4 leading-relaxed">
                Comfort in Light Foundation was born from a deep recognition of the challenges facing 
                women, youths, and vulnerable individuals in our communities. Founded with a vision to 
                create lasting change, we began as a small initiative focused on providing skills training 
                and support to those who needed it most.
              </p>
              <p className="text-gray-700 mb-4 leading-relaxed">
                Over the years, we have grown into a comprehensive organization that addresses multiple 
                aspects of empowerment—from education and skills development to economic opportunities and 
                community support. Our journey has been marked by countless success stories, each one 
                reinforcing our commitment to the mission.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Today, we continue to expand our reach, working tirelessly to break down barriers and 
                create pathways to success for those we serve. Every program we develop, every individual 
                we support, and every community we engage with brings us closer to our vision of a world 
                free from poverty, ignorance, and injustice.
              </p>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Vision & Mission Section */}
      <section className="section-padding bg-light-gray">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <AnimatedSection direction="up">
              <Card
                className="h-full"
                style={{ backgroundColor: 'rgba(71, 165, 175, 0.1)' }}
              >
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 rounded-full bg-teal flex items-center justify-center mr-4">
                    <Eye size={24} className="text-white" />
                  </div>
                  <h3 className="text-2xl font-heading font-bold" style={{ color: '#13362e' }}>
                    Our Vision
                  </h3>
                </div>
                <p className="text-lg text-gray-700 italic leading-relaxed">
                  "A world where Women, Youths and other Vulnerable people are able to overcome 
                  poverty, Ignorance and injustices"
                </p>
              </Card>
            </AnimatedSection>
            <AnimatedSection direction="up" delay={0.2}>
              <Card
                className="h-full"
                style={{ backgroundColor: 'rgba(183, 148, 88, 0.1)' }}
              >
                <div className="flex items-center mb-4">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center mr-4"
                    style={{ backgroundColor: '#b79458' }}
                  >
                    <Target size={24} className="text-white" />
                  </div>
                  <h3 className="text-2xl font-heading font-bold" style={{ color: '#13362e' }}>
                    Our Mission
                  </h3>
                </div>
                <p className="text-lg text-gray-700 italic leading-relaxed">
                  "Working with women and other Vulnerable individuals to end poverty and ignorance"
                </p>
              </Card>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Our Values Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <AnimatedSection>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-center mb-4" style={{ color: '#13362e' }}>
              Our Values
            </h2>
            <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
              These core values guide everything we do and shape how we interact with the communities we serve
            </p>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <AnimatedSection key={value.name} delay={index * 0.1} direction="up">
                <Card className="text-center">
                  <div className="mb-4 flex justify-center">
                    <div
                      className="w-16 h-16 rounded-full flex items-center justify-center"
                      style={{ backgroundColor: `${value.color}20` }}
                    >
                      <value.icon size={32} style={{ color: value.color }} />
                    </div>
                  </div>
                  <h3 className="text-xl font-heading font-bold mb-3" style={{ color: '#13362e' }}>
                    {value.name}
                  </h3>
                  <p className="text-gray-600 text-sm">{value.description}</p>
                </Card>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Our Team Section */}
      <section className="section-padding bg-light-gray">
        <div className="container-custom">
          <AnimatedSection>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-center mb-4" style={{ color: '#13362e' }}>
              Our Team
            </h2>
            <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
              Meet the passionate individuals driving our mission forward
            </p>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <AnimatedSection key={member.name} delay={index * 0.1} direction="up">
                <Card className="text-center">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
                    style={{ border: '3px solid #b79458' }}
                  />
                  <h3 className="text-xl font-heading font-bold mb-2" style={{ color: '#13362e' }}>
                    {member.name}
                  </h3>
                  <p className="text-gold font-semibold mb-3" style={{ color: '#b79458' }}>
                    {member.role}
                  </p>
                  <p className="text-gray-600 text-sm">{member.bio}</p>
                </Card>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Our Impact Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <AnimatedSection>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-center mb-12" style={{ color: '#13362e' }}>
              Our Impact
            </h2>
          </AnimatedSection>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
            <AnimatedSection direction="right">
              <img
                src="https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=800&h=600&fit=crop"
                alt="Impact"
                className="w-full h-auto rounded-xl shadow-lg"
              />
            </AnimatedSection>
            <AnimatedSection direction="left" delay={0.2}>
              <h3 className="text-2xl font-heading font-bold mb-6" style={{ color: '#13362e' }}>
                Making a Real Difference
              </h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <CheckCircle size={24} style={{ color: '#b79458' }} className="mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-gray-700">
                      <strong>500+</strong> lives directly impacted through our programs
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle size={24} style={{ color: '#47a5af' }} className="mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-gray-700">
                      <strong>15</strong> communities actively engaged and supported
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle size={24} style={{ color: '#b79458' }} className="mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-gray-700">
                      <strong>8</strong> active programs addressing different needs
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle size={24} style={{ color: '#47a5af' }} className="mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-gray-700">
                      <strong>92%</strong> program completion rate
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle size={24} style={{ color: '#b79458' }} className="mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-gray-700">
                      <strong>78%</strong> employment rate among program graduates
                    </p>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
          <AnimatedSection>
            <div className="text-center">
              <Button variant="primary" to="/contact">
                Join Our Mission
              </Button>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  )
}

export default About

