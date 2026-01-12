import BookingForm from '../../components/BookingForm'

export default function RestorativeDentistry() {
  return (
    <main>
        <header className="page-header" style={{background: 'linear-gradient(135deg, #E8F5E9 0%, #F1F8E9 100%)'}}>
            <div className="container">
                <h1 className="page-title">Restorative Dentistry</h1>
                <div className="page-breadcrumb">Home / Services / Restorative Dentistry</div>
            </div>
        </header>

        <section className="content-section">
            <div className="container">
                <div className="content-grid">
                    <div className="content-body">
                        <h2>Restore Your Oral Health</h2>
                        <p>Restorative procedures to repair cavities and damaged teeth. We specialize in bringing your smile back to full health and function. From simple fillings to complex crowns and bridges, we use the latest materials to ensure durable and aesthetically pleasing results.</p>
                        
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src="/assets/images/hero-dentist.png" alt="Restorative Dentistry" className="service-image" />

                        <h2>Our Services</h2>
                        <ul className="feature-list">
                            <li>
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{color: '#66BB6A'}}><polyline points="20 6 9 17 4 12"></polyline></svg>
                                Tooth-colored composite fillings
                            </li>
                            <li>
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{color: '#66BB6A'}}><polyline points="20 6 9 17 4 12"></polyline></svg>
                                Porcelain crowns and veneers
                            </li>
                            <li>
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{color: '#66BB6A'}}><polyline points="20 6 9 17 4 12"></polyline></svg>
                                Root canal therapy
                            </li>
                            <li>
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{color: '#66BB6A'}}><polyline points="20 6 9 17 4 12"></polyline></svg>
                                Dental bridges for missing teeth
                            </li>
                        </ul>

                        <h2>Commitment to Excellence</h2>
                        <p>We believe that restorative work should be indistinguishable from your natural teeth. Our skilled team focuses on seamless blending of color and contour, so you can smile with improved function and confidence.</p>
                    </div>

                    <aside className="sidebar">
                        <BookingForm selectedService="Restorative Dentistry" />
                    </aside>
                </div>
            </div>
        </section>
    </main>
  )
}
