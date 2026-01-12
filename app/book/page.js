import { Inter, Outfit } from 'next/font/google'
import BookingForm from '../../components/BookingForm'

const inter = Inter({ subsets: ['latin'], variable: '--font-primary' })
const outfit = Outfit({ subsets: ['latin'], variable: '--font-secondary' })

export const metadata = {
  title: 'Book an Appointment | All Smiles Dental Clinic',
  description: 'Schedule your dental appointment online. Quick and easy booking for all our services.',
}

export default function BookPage() {
  return (
    <div className={`${inter.variable} ${outfit.variable}`}>
      <section className="page-header" style={{ background: 'linear-gradient(135deg, #7FD8BE 0%, #A1EBD5 100%)' }}>
        <div className="container">
          <h1 className="page-title">Book Your Appointment</h1>
          <p className="page-breadcrumb">Schedule your visit in seconds</p>
        </div>
      </section>

      <section className="content-section" style={{ background: '#f8fbfc' }}>
        <div className="container">
          <div style={{ maxWidth: '800px', margin: '0 auto', background: '#fff', padding: '40px', borderRadius: '32px', boxShadow: '0 20px 40px rgba(0,0,0,0.05)' }}>
            <div style={{ textAlign: 'center', marginBottom: '40px' }}>
              <h2 style={{ fontFamily: 'var(--font-secondary)', fontSize: '2.5rem', marginBottom: '10px' }}>Select a Date & Time</h2>
              <p style={{ color: '#666' }}>Fill out the form below and our team will confirm your appointment shortly.</p>
            </div>
            
            <BookingForm />
          </div>
        </div>
      </section>
    </div>
  )
}
