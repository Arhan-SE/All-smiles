import { Inter, Outfit } from 'next/font/google'
import Contact from '../../components/Contact'

const inter = Inter({ subsets: ['latin'], variable: '--font-primary' })
const outfit = Outfit({ subsets: ['latin'], variable: '--font-secondary' })

export const metadata = {
  title: 'About Us | All Smiles Dental Clinic',
  description: 'Learn more about our team, our mission, and our commitment to providing excellence in dental care.',
}

export default function AboutPage() {
  return (
    <div className={`${inter.variable} ${outfit.variable}`}>
      <section className="page-header" style={{ background: 'linear-gradient(135deg, #7FD8BE 0%, #A1EBD5 100%)' }}>
        <div className="container">
          <h1 className="page-title">About Our Clinic</h1>
          <p className="page-breadcrumb">Home / About Us</p>
        </div>
      </section>

      <section className="content-section">
        <div className="container">
          <div className="content-grid">
            <div className="content-body">
              <h2>Providing Excellence in Dental Care for Over 25 Years</h2>
              <p>
                At All Smiles Dental Clinic, we believe that a healthy smile is the foundation of confidence. Our clinic was founded on the principle of providing compassionate, world-class dental care to our community.
              </p>
              <p>
                Dr. Sarah Johnson and her team have been serving local families for over two decades. We've grown from a small neighborhood practice to one of the region's top-rated dental centers, all while maintaining the personal touch that our patients love.
              </p>
              
              <img src="/assets/images/hero-dentist.png" alt="Our Team" className="service-image" style={{ background: '#f8f9fa' }} />

              <h2>Our Mission & Vision</h2>
              <p>
                Our mission is simple: to help you achieve and maintain your perfect smile in a comfortable, stress-free environment. We utilize the latest dental technology and evidence-based techniques to ensure every treatment is safe, effective, and tailored to your unique needs.
              </p>
              
              <div className="stats-grid" style={{ marginTop: '40px', padding: '0' }}>
                <div className="stat-card" style={{ background: '#fff' }}>
                    <h3 className="stat-number">99%</h3>
                    <p className="stat-label">Satisfaction</p>
                </div>
                <div className="stat-card" style={{ background: '#fff' }}>
                    <h3 className="stat-number">25+</h3>
                    <p className="stat-label">Years Exp</p>
                </div>
              </div>
            </div>

            <aside className="sidebar">
              <div className="service-card" style={{ padding: '30px', background: 'var(--primary-mint)', color: '#fff', borderRadius: '24px' }}>
                <h3 style={{ marginBottom: '15px' }}>Why Choose Us?</h3>
                <ul className="feature-list" style={{ color: '#fff' }}>
                  <li>✓ Modern Technology</li>
                  <li>✓ Experienced Doctors</li>
                  <li>✓ Personalized Care</li>
                  <li>✓ Affordable Pricing</li>
                  <li>✓ Emergency Services</li>
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <Contact />
    </div>
  )
}
