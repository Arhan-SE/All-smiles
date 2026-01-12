import BookingForm from '../../components/BookingForm'

export default function DentalImplant() {
  return (
    <main>
        <header className="page-header" style={{background: 'linear-gradient(135deg, #FCE4EC 0%, #FFF5F8 100%)'}}>
            <div className="container">
                <h1 className="page-title">Dental Implants</h1>
                <div className="page-breadcrumb">Home / Services / Dental Implant</div>
            </div>
        </header>

        <section className="content-section">
            <div className="container">
                <div className="content-grid">
                    <div className="content-body">
                        <h2>Restore Your Smile with Confidence</h2>
                        <p>Surgical placement of artificial tooth roots. Dental implants are the gold standard for replacing missing teeth, offering a permanent, natural-looking solution that restores both function and aesthetics. Unlike dentures, implants are anchored securely in your jawbone, preventing bone loss and preserving your facial structure.</p>
                        
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src="/assets/images/hero-dentist.png" alt="Dental Implant" className="service-image" />

                        <h2>Why Choose Dental Implants?</h2>
                        <ul className="feature-list">
                            <li>
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{color: '#FF6B9D'}}><polyline points="20 6 9 17 4 12"></polyline></svg>
                                Permanent solution that looks and feels like natural teeth
                            </li>
                            <li>
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{color: '#FF6B9D'}}><polyline points="20 6 9 17 4 12"></polyline></svg>
                                Preserves jawbone density and facial contours
                            </li>
                            <li>
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{color: '#FF6B9D'}}><polyline points="20 6 9 17 4 12"></polyline></svg>
                                No impact on surrounding healthy teeth
                            </li>
                            <li>
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{color: '#FF6B9D'}}><polyline points="20 6 9 17 4 12"></polyline></svg>
                                High success rate and durability
                            </li>
                        </ul>

                        <h2>The Procedure</h2>
                        <p>The implant process typically involves placing a biocompatible titanium post into the jawbone, allowing it to fuse with the bone over a few months. Once healed, a custom-made crown is attached, completing your new smile.</p>
                    </div>

                    <aside className="sidebar">
                        <BookingForm selectedService="Dental Implant" />
                    </aside>
                </div>
            </div>
        </section>
    </main>
  )
}
