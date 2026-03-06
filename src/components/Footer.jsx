function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'Doctors', href: '#doctors' },
    { name: 'Appointment', href: '#appointment' },
  ];

  const services = [
    'Root Canal Treatment',
    'Dental Implants',
    'Teeth Whitening',
    'Orthodontics',
    'Pediatric Dentistry',
    'Cosmetic Dentistry',
  ];

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <div className="footer-logo">
            <img 
              src="https://content3.jdmagicbox.com/comp/bhimavaram/w3/9999p8816.8816.210128174443.e1w3/catalogue/global-dental-care-bhimavaram-ho-bhimavaram-dentists-vtpr8e6pfj.jpg" 
              alt="Global Dental Care Logo" 
              className="footer-logo-image"
            />
            <div className="logo-text">
              <span className="logo-main">Global Dental Care</span>
              <span className="logo-telugu">గ్లోబల్ డెంటల్ కేర్</span>
            </div>
          </div>
          <p className="footer-description">
            Providing exceptional dental care with state-of-the-art technology 
            and compassionate service for the entire family.
          </p>
          <div className="footer-rating">
            <span className="stars">★★★★★</span>
            <span className="rating-text">4.9 (212 reviews)</span>
          </div>
        </div>

        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul className="footer-links">
            {quickLinks.map((link) => (
              <li key={link.name}>
                <a href={link.href}>{link.name}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-section">
          <h3>Our Services</h3>
          <ul className="footer-links">
            {services.map((service) => (
              <li key={service}>{service}</li>
            ))}
          </ul>
        </div>

        <div className="footer-section">
          <h3>Contact Info</h3>
          <div className="contact-info">
            <p>
              <span className="icon">📍</span>
              Housing board colony, first arch road,<br />
              opposite susheel nest,<br />
              Bhimavaram, Andhra Pradesh 534201
            </p>
            <p>
              <span className="icon">📞</span>
              <a href="tel:08977712346">08977712346</a>
            </p>
            <p>
              <span className="icon">🕐</span>
              9 AM – 9 PM (All Days)
            </p>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {currentYear} Global Dental Care. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
