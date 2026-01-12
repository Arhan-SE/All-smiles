import BookingForm from '../../components/BookingForm'

export default function TeethWhitening() {
  return (
    <main>
        <header className="page-header" style={{background: 'linear-gradient(135deg, #E0F2F1 0%, #F5F5F5 100%)'}}>
            <div className="container">
                <h1 className="page-title">Teeth Whitening</h1>
                <div className="page-breadcrumb">Home / Services / Teeth Whitening</div>
            </div>
        </header>

        <section className="content-section">
            <div className="container">
                <div className="content-grid">
                    <div className="content-body">
                        <h2>Enhance Your Smile&apos;s Natural Brilliance</h2>
                        <p>Cosmetic treatment to enhance the whiteness of teeth. Our advanced teeth whitening procedures are designed to remove stains and discoloration, giving you a brighter, more confident smile. Whether you prefer an in-office treatment for immediate results or a take-home kit for convenience, we have the perfect solution for you.</p>
                        
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src="/assets/images/hero-dentist.png" alt="Teeth Whitening" className="service-image" />

                        <h2>Benefits of Professional Whitening</h2>
                        <ul className="feature-list">
                            <li>
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                                Immediate, visible results in just one hour
                            </li>
                            <li>
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                                Safe and effective treatment supervised by professionals
                            </li>
                            <li>
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                                Long-lasting brightness with proper care
                            </li>
                            <li>
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                                Customized treatment plans for sensitive teeth
                            </li>
                        </ul>

                        <h2>How It Works</h2>
                        <p>Our process begins with a consultation to ensure you are a good candidate for whitening. We then apply a professional-grade whitening gel to your teeth, activated by a special light to break down stains. The entire procedure is comfortable and typically takes about 60-90 minutes.</p>
                    </div>

                    <aside className="sidebar">
                        <BookingForm selectedService="Teeth Whitening" />
                    </aside>
                </div>
            </div>
        </section>
    </main>
  )
}
