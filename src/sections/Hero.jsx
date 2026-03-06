import { useState, useEffect } from 'react';

function Hero() {
  const images = [
    'https://res.cloudinary.com/dtyges8mx/image/upload/v1772770564/WhatsApp_Image_2026-03-06_at_9.40.29_AM_sampra.jpg',
    'https://res.cloudinary.com/dtyges8mx/image/upload/v1772770565/WhatsApp_Image_2026-03-06_at_9.42.41_AM_mgsgfj.jpg',
    'https://res.cloudinary.com/dtyges8mx/image/upload/v1772770563/WhatsApp_Image_2026-03-06_at_9.43.24_AM_xas97i.jpg',
  ];

  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) =>
        (prevIndex + 1) % images.length
      );
    }, 3000);

    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <section id="home" className="hero">
      <div className="hero-overlay"></div>
      <div className="hero-container">
        <div className="hero-content">
          <span className="hero-badge">Welcome to</span>
          <h1 className="hero-title">Your Trusted Dental Care in Bhimavaram</h1>
          <p className="hero-subtitle">
            Healthy Smiles Begin with Professional Dental Care
          </p>
          <p className="hero-description">
            At Global Dental Care, we provide high quality dental treatments 
            using modern technology and patient friendly care. Our experienced 
            dentists focus on comfortable, safe and effective treatments for 
            every patient.
          </p>
          <div className="hero-buttons">
            <a href="#appointment" className="btn-primary">Book Appointment</a>
            <a href="tel:08977712346" className="btn-secondary">Call Now</a>
          </div>
        </div>

        <div className="hero-image-section">
          <div className="hero-slider">
            {images.map((image, index) => (
              <div
                key={index}
                className={`slider-slide ${index === currentImageIndex ? 'active' : ''}`}
              >
                <img src={image} alt={`Dental clinic ${index + 1}`} />
              </div>
            ))}
          </div>
          <div className="slider-dots">
            {images.map((_, index) => (
              <button
                key={index}
                className={`slider-dot ${index === currentImageIndex ? 'active' : ''}`}
                onClick={() => setCurrentImageIndex(index)}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
