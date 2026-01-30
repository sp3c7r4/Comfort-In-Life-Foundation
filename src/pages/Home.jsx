import { Link } from 'react-router-dom'
import AnimatedSection from '../components/common/AnimatedSection'
import Button from '../components/common/Button'
import Card from '../components/common/Card'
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
  CheckCircle,
  GraduationCap,
  Briefcase,
  ShoppingBasket,
  Star,
} from 'lucide-react'
import hero from "./../assets/1.jpeg"
import hero2 from "./../assets/2.jpeg"
import hero3 from "./../assets/3.jpeg"
import hero4 from "./../assets/4.jpeg"
import hero5 from "./../assets/5.jpeg"

const Home = () => {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="pt-32 pb-20 md:pt-40 md:pb-32 bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-center">
            <AnimatedSection className="lg:col-span-3" direction="right">
              <h1 className="text-4xl md:text-6xl font-heading font-bold mb-4" style={{ color: '#13362e' }}>
                Comfort in Light Foundation
              </h1>
              <p className="text-2xl md:text-3xl mb-6" style={{ color: '#47a5af' }}>
                ...empowering lives
              </p>
              <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                Working with women and other vulnerable individuals to end poverty and ignorance.
                We envision a world where Women, Youths and other Vulnerable people are able to
                overcome poverty, Ignorance and injustices.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button variant="primary" to="/about">
                  Learn More
                </Button>
                <Button variant="secondary" to="/contact">
                  Get Involved
                </Button>
              </div>
            </AnimatedSection>
            <AnimatedSection className="lg:col-span-2" direction="left" delay={0.2}>
              <div className="relative">
                <div className="w-full h-96 bg-gradient-to-br from-teal to-gold rounded-2xl flex items-center justify-center">
                  {/* <div className="text-center">
                    <div className="w-32 h-32 mx-auto mb-4 rounded-full bg-white flex items-center justify-center shadow-xl">
                      <Lightbulb size={64} style={{ color: '#b79458' }} />
                    </div>
                    <div className="absolute top-4 right-4">
                      <Star size={32} style={{ color: '#b79458' }} fill="#b79458" />
                    </div>
                  </div> */}
                  <img src={hero} alt="Hero Image" className="w-full h-full object-cover"/>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Our Impact Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection direction="right">
              <img
                src={hero2}
                alt="Community impact"
                className="w-full h-auto rounded-xl shadow-lg"
                style={{ border: '3px solid #b79458' }}
              />
            </AnimatedSection>
            <AnimatedSection direction="left" delay={0.2}>
              <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6" style={{ color: '#13362e' }}>
                Transforming Lives, Building Futures
              </h2>
              <p className="text-gray-700 mb-6 leading-relaxed">
                At Comfort in Light Foundation, we are committed to creating lasting change in the lives
                of women, youths, and vulnerable individuals. Through our comprehensive programs, we provide
                the tools, resources, and support needed to break the cycle of poverty and build brighter futures.
              </p>
              <p className="text-gray-700 mb-8 leading-relaxed">
                Our impact extends beyond numbers—we measure success in transformed lives, empowered communities,
                and renewed hope. Every program we run is designed to create sustainable, long-term change.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <Card hover={false} className="text-center p-4">
                  <div className="text-3xl font-bold mb-2" style={{ color: '#b79458' }}>500+</div>
                  <div className="text-sm text-gray-600">Lives Impacted</div>
                </Card>
                <Card hover={false} className="text-center p-4">
                  <div className="text-3xl font-bold mb-2" style={{ color: '#47a5af' }}>15</div>
                  <div className="text-sm text-gray-600">Communities Served</div>
                </Card>
                <Card hover={false} className="text-center p-4">
                  <div className="text-3xl font-bold mb-2" style={{ color: '#b79458' }}>8</div>
                  <div className="text-sm text-gray-600">Active Programs</div>
                </Card>
                <Card hover={false} className="text-center p-4">
                  <div className="text-3xl font-bold mb-2" style={{ color: '#47a5af' }}>5+</div>
                  <div className="text-sm text-gray-600">Years of Service</div>
                </Card>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Women Empowerment Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection direction="right">
              <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6" style={{ color: '#13362e' }}>
                Empowering Women
              </h2>
              <p className="text-gray-700 mb-6 leading-relaxed">
                We believe that when women are empowered, entire communities thrive. Our women empowerment
                programs focus on providing comprehensive support that addresses multiple aspects of a woman's life.
              </p>
              <div className="space-y-4 mb-6">
                <div className="flex items-start space-x-3">
                  <CheckCircle size={24} style={{ color: '#b79458' }} className="mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold mb-1" style={{ color: '#13362e' }}>Skills Training</h3>
                    <p className="text-gray-600 text-sm">Practical vocational skills for economic independence</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle size={24} style={{ color: '#b79458' }} className="mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold mb-1" style={{ color: '#13362e' }}>Business Support</h3>
                    <p className="text-gray-600 text-sm">Mentorship and resources to start and grow businesses</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle size={24} style={{ color: '#b79458' }} className="mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold mb-1" style={{ color: '#13362e' }}>Education Access</h3>
                    <p className="text-gray-600 text-sm">Scholarships and learning opportunities</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle size={24} style={{ color: '#b79458' }} className="mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold mb-1" style={{ color: '#13362e' }}>Leadership Development</h3>
                    <p className="text-gray-600 text-sm">Building confidence and leadership capabilities</p>
                  </div>
                </div>
              </div>
              <Link
                to="/about"
                className="inline-flex items-center text-teal font-semibold hover:text-gold transition-colors duration-300"
              >
                Read More <ArrowRight size={18} className="ml-2" />
              </Link>
            </AnimatedSection>
            <AnimatedSection direction="left" delay={0.2}>
              <img
                src={hero3}
                alt="Women empowerment program"
                className="w-full h-auto rounded-xl shadow-lg transition-transform duration-300 hover:scale-105"
              />
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Youth Development Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection direction="right">
              <div className="relative">
                <img
                  src={hero4}
                  alt="Youth development program"
                  className="w-full h-auto rounded-xl shadow-lg"
                />
                <div className="absolute inset-0 bg-teal opacity-10 rounded-xl"></div>
              </div>
            </AnimatedSection>
            <AnimatedSection direction="left" delay={0.2}>
              <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6" style={{ color: '#13362e' }}>
                Investing in Our Youth
              </h2>
              <p className="text-gray-700 mb-6 leading-relaxed">
                The future belongs to our youth. Our programs are designed to equip young people with the
                skills, knowledge, and opportunities they need to succeed in an ever-changing world.
              </p>
              <div className="space-y-4 mb-6">
                <div className="flex items-start space-x-3">
                  <Users size={24} style={{ color: '#47a5af' }} className="mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold mb-1" style={{ color: '#13362e' }}>Mentorship Programs</h3>
                    <p className="text-gray-600 text-sm">Connecting youth with experienced mentors</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <BookOpen size={24} style={{ color: '#47a5af' }} className="mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold mb-1" style={{ color: '#13362e' }}>Skills Acquisition</h3>
                    <p className="text-gray-600 text-sm">Hands-on training in high-demand skills</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Target size={24} style={{ color: '#47a5af' }} className="mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold mb-1" style={{ color: '#13362e' }}>Career Guidance</h3>
                    <p className="text-gray-600 text-sm">Pathway planning and career counseling</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <GraduationCap size={24} style={{ color: '#47a5af' }} className="mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold mb-1" style={{ color: '#13362e' }}>Educational Support</h3>
                    <p className="text-gray-600 text-sm">Scholarships and learning resources</p>
                  </div>
                </div>
              </div>
              <Button variant="primary" to="/about">
                Learn More
              </Button>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Poverty Alleviation Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection direction="right">
              <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6" style={{ color: '#13362e' }}>
                Breaking the Cycle of Poverty
              </h2>
              <p className="text-gray-700 mb-6 leading-relaxed">
                Poverty is not just about lack of money—it's about lack of opportunity, resources, and hope.
                Our comprehensive approach addresses the root causes of poverty through sustainable solutions.
              </p>
              <div className="space-y-4 mb-6">
                <div className="flex items-start space-x-3">
                  <Heart size={24} style={{ color: '#b79458' }} className="mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold mb-1" style={{ color: '#13362e' }}>Resource Distribution</h3>
                    <p className="text-gray-600 text-sm">Essential resources for families in need</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Briefcase size={24} style={{ color: '#b79458' }} className="mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold mb-1" style={{ color: '#13362e' }}>Economic Opportunities</h3>
                    <p className="text-gray-600 text-sm">Creating pathways to financial independence</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <ShoppingBasket size={24} style={{ color: '#b79458' }} className="mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold mb-1" style={{ color: '#13362e' }}>Community Support</h3>
                    <p className="text-gray-600 text-sm">Building strong support networks</p>
                  </div>
                </div>
              </div>
              <div className="bg-light-gray p-6 rounded-xl mb-6">
                <p className="text-gray-700 italic mb-2">
                  "Comfort in Light Foundation changed my life. I went from struggling to provide for my
                  family to running my own business."
                </p>
                <p className="text-sm font-semibold" style={{ color: '#13362e' }}>
                  — Sarah O., Program Beneficiary
                </p>
              </div>
              <Button variant="primary" to="/contact">
                Get Involved
              </Button>
            </AnimatedSection>
            <AnimatedSection direction="left" delay={0.2}>
              <img
                src={hero5}
                alt="Community support"
                className="w-full h-auto rounded-xl shadow-lg"
              />
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* How We Help Section */}
      <section className="section-padding bg-light-gray">
        <div className="container-custom">
          <AnimatedSection>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-center mb-4" style={{ color: '#13362e' }}>
              How We Help
            </h2>
            <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
              Our proven process ensures that every individual receives comprehensive support throughout their journey
            </p>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                step: 1,
                title: 'Identify',
                description: 'Finding vulnerable individuals and communities in need',
                icon: Target,
                color: '#b79458',
              },
              {
                step: 2,
                title: 'Empower',
                description: 'Providing resources, training, and support systems',
                icon: Lightbulb,
                color: '#47a5af',
              },
              {
                step: 3,
                title: 'Transform',
                description: 'Supporting growth and development for lasting change',
                icon: TrendingUp,
                color: '#b79458',
              },
              {
                step: 4,
                title: 'Sustain',
                description: 'Ensuring long-term success and continued support',
                icon: Award,
                color: '#47a5af',
              },
            ].map((item, index) => (
              <AnimatedSection key={item.step} delay={index * 0.1} direction="up">
                <Card className="text-center relative">
                  <div className="absolute -top-6 left-1/2 transform -translate-x-1/2">
                    <div
                      className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg"
                      style={{ backgroundColor: item.color }}
                    >
                      {item.step}
                    </div>
                  </div>
                  <div className="mt-6 mb-4 flex justify-center">
                    <item.icon size={48} style={{ color: item.color }} />
                  </div>
                  <h3 className="text-xl font-heading font-bold mb-3" style={{ color: '#13362e' }}>
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-sm">{item.description}</p>
                  {index < 3 && (
                    <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                      <ArrowRight size={24} style={{ color: '#b79458' }} />
                    </div>
                  )}
                </Card>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories Section */}
      {/* <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <AnimatedSection direction="right">
              <div className="flex items-start space-x-6">
                <div className="flex-shrink-0">
                  <img
                    src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop"
                    alt="Success story"
                    className="w-24 h-24 rounded-full object-cover"
                    style={{ border: '3px solid #b79458' }}
                  />
                </div>
                <div>
                  <div className="text-6xl font-bold mb-2" style={{ color: '#47a5af', opacity: 0.3 }}>
                    "
                  </div>
                  <p className="text-gray-700 mb-4 italic text-lg">
                    The skills training I received opened doors I never knew existed. I'm now employed
                    and supporting my younger siblings through school.
                  </p>
                  <p className="font-semibold" style={{ color: '#13362e' }}>
                    James A.
                  </p>
                  <p className="text-sm text-gray-600">Youth Program Graduate</p>
                </div>
              </div>
            </AnimatedSection>
            <AnimatedSection direction="left" delay={0.2}>
              <Card>
                <h3 className="text-2xl font-heading font-bold mb-4" style={{ color: '#13362e' }}>
                  Impact Metrics
                </h3>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="font-semibold text-gray-700">Program Completion Rate</span>
                      <span className="font-bold" style={{ color: '#b79458' }}>92%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-gold h-2 rounded-full" style={{ width: '92%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="font-semibold text-gray-700">Employment Rate</span>
                      <span className="font-bold" style={{ color: '#47a5af' }}>78%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-teal h-2 rounded-full" style={{ width: '78%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="font-semibold text-gray-700">Community Satisfaction</span>
                      <span className="font-bold" style={{ color: '#b79458' }}>95%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-gold h-2 rounded-full" style={{ width: '95%' }}></div>
                    </div>
                  </div>
                </div>
                <Button variant="primary" to="/blog" className="mt-6 w-full">
                  Read More Stories
                </Button>
              </Card>
            </AnimatedSection>
          </div>
        </div>
      </section> */}

      {/* Get Involved CTA Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center mb-12">
            <AnimatedSection>
              <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4" style={{ color: '#13362e' }}>
                Join Us in Making a Difference
              </h2>
              <p className="text-lg text-gray-700">
                Your support can transform lives. Whether you volunteer, donate, or partner with us,
                you become part of a movement that's creating lasting change.
              </p>
            </AnimatedSection>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Volunteer',
                description: 'Share your time and skills to make a direct impact in our communities',
                icon: ShoppingBasket,
                color: '#b79458',
              },
              {
                title: 'Donate',
                description: 'Your financial support helps us reach more people and create greater impact',
                icon: Heart,
                color: '#47a5af',
              },
              {
                title: 'Partner',
                description: 'Join us as a corporate partner and amplify our mission together',
                icon: Users,
                color: '#b79458',
              },
            ].map((item, index) => (
              <AnimatedSection key={item.title} delay={index * 0.1} direction="up">
                <Card className="text-center">
                  <div className="mb-4 flex justify-center">
                    <div
                      className="w-16 h-16 rounded-full flex items-center justify-center"
                      style={{ backgroundColor: `${item.color}20` }}
                    >
                      <item.icon size={32} style={{ color: item.color }} />
                    </div>
                  </div>
                  <h3 className="text-xl font-heading font-bold mb-3" style={{ color: '#13362e' }}>
                    {item.title}
                  </h3>
                  <p className="text-gray-600 mb-6 text-sm">{item.description}</p>
                  <Button variant="primary" to="/contact" className="w-full">
                    Get Started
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

export default Home

