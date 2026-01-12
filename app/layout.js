import { Inter, Outfit } from 'next/font/google'
import './globals.css'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const inter = Inter({ subsets: ['latin'], variable: '--font-primary', weight: ['300', '400', '500', '600', '700', '800'] })
const outfit = Outfit({ subsets: ['latin'], variable: '--font-secondary', weight: ['400', '500', '600', '700'] })

export const metadata = {
  title: "All Smiles Dental Clinic - Your Smile's Trusted Care",
  description: "All Smiles Dental Clinic - Your trusted partner for comprehensive dental care. Expert dentists, modern technology, and personalized treatment plans.",
  keywords: "dentist, dental clinic, teeth whitening, dental implants, oral surgery, dental care",
  icons: {
    icon: '/assets/images/logo.png',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable}`}>
      <body suppressHydrationWarning>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  )
}
