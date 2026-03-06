function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="section-container">
        <div className="section-header">
          <span className="section-badge">Get In Touch</span>
          <h2 className="section-title">Visit Our Clinic</h2>
          <p className="section-description">
            Have questions or need dental treatment? Our team is ready to help you.
          </p>
        </div>

        <div className="contact-wrapper">
          {/* Left Side - Contact Information */}
          <div className="contact-info-section">
            <h3 className="contact-heading">Contact Information</h3>
            <p className="contact-intro">
              Reach out to us for appointments, inquiries, or emergency dental care.
            </p>

            <div className="contact-details">
              <div className="contact-item">
                <div className="contact-icon-wrapper">
                  <svg className="contact-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/>
                    <circle cx="12" cy="10" r="3"/>
                  </svg>
                </div>
                <div className="contact-text">
                  <h4>Address</h4>
                  <p>
                    Global Dental Care<br />
                    Housing board colony, first arch road,<br />
                    opposite susheel nest<br />
                    Bhimavaram, Andhra Pradesh 534201
                  </p>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon-wrapper">
                  <svg className="contact-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"/>
                  </svg>
                </div>
                <div className="contact-text">
                  <h4>Phone</h4>
                  <p>
                    <a href="tel:08977712346">08977712346</a>
                  </p>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon-wrapper">
                  <svg className="contact-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10"/>
                    <polyline points="12 6 12 12 16 14"/>
                  </svg>
                </div>
                <div className="contact-text">
                  <h4>Working Hours</h4>
                  <p>9:00 AM – 9:00 PM</p>
                  <span className="working-days">Monday – Sunday</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Google Map */}
          <div className="contact-map-section">
            <a
              href="https://www.google.com/maps/search/?api=1&query=Global+Dental+Care+Bhimavaram"
              target="_blank"
              rel="noopener noreferrer"
              className="map-container"
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3796.966874089072!2d81.5216!3d16.5479!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTbCsDMyJzUyLjQiTiA4McKwMzEnMTcuOCJF!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0, borderRadius: '16px' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Global Dental Care Location"
                className="google-map"
              ></iframe>
              <div className="map-overlay">
                <span className="map-pin-icon">📍</span>
                <span>Click to open in Google Maps</span>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
