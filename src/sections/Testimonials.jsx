import { useState, useEffect } from 'react';

function Testimonials() {
  const reviews = [
    {
      name: 'Nirmal Kumar Lanka',
      rating: 5,
      text: 'Staff and treatment was very friendly and attentive. Availed scaling, tooth extraction over last two years with best effects during and post treatment.',
      time: 'a month ago',
    },
    {
      name: 'Ganga Bhavani',
      rating: 5,
      text: 'I went here with pain of my wisdom teeth. They extracted my tooth in very painless way. Such a nice hospital i went. Staff was very polite.',
      time: '2 months ago',
    },
    {
      name: 'Sunanda Datla',
      rating: 5,
      text: 'Amazing dental clinic. Dr. Jyoshna was super patient and extremely skilled. The clinic was super clean and neat. Staff were helpful. Highly recommend if you are in Bhimavaram.',
      time: '5 months ago',
    },
    {
      name: 'Revathi Bhupathiraju',
      rating: 5,
      text: 'Got my treatment done here, very much satisfied with treatment. Best dental clinic in Bhimavaram.',
      time: '3 weeks ago',
    },
    {
      name: 'Venkatraju Dendukuri',
      rating: 5,
      text: 'Good treatment satisfied. Visited them in Global Dental Care.',
      time: 'a month ago',
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleSlides, setVisibleSlides] = useState(3);

  useEffect(() => {
    const updateVisibleSlides = () => {
      setVisibleSlides(window.innerWidth <= 768 ? 1 : 3);
    };
    updateVisibleSlides();
    window.addEventListener('resize', updateVisibleSlides);
    return () => window.removeEventListener('resize', updateVisibleSlides);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => {
        const maxIndex = Math.max(0, reviews.length - visibleSlides);
        return (prevIndex + 1) > maxIndex ? 0 : prevIndex + 1;
      });
    }, 4000);

    return () => clearInterval(interval);
  }, [reviews.length, visibleSlides]);

  const maxIndex = Math.max(0, reviews.length - visibleSlides);

  const getInitial = (name) => name.charAt(0).toUpperCase();

  return (
    <section id="testimonials" className="testimonials">
      <div className="section-container">
        <div className="section-header">
          <span className="section-badge">Patient Reviews</span>
          <h2 className="section-title">What Our Patients Say</h2>
          <p className="section-description">
            Read real reviews from our satisfied patients
          </p>
        </div>

        {/* Google-style Rating Summary */}
        <div className="google-rating-summary">
          <div className="rating-main">
            <span className="rating-number">4.9</span>
            <div className="rating-stars">
              {'★'.repeat(5)}
            </div>
            <span className="rating-count">212 reviews</span>
          </div>
          <div className="rating-bar-container">
            {[5, 4, 3, 2, 1].map((star) => {
              const percentage = star === 5 ? 95 : star === 4 ? 3 : 1;
              return (
                <div key={star} className="rating-bar-row">
                  <span className="star-label">{star} ★</span>
                  <div className="rating-bar">
                    <div 
                      className="rating-bar-fill" 
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Reviews Slider */}
        <div className="reviews-slider-container">
          <div 
            className="reviews-slider"
            style={{ 
              transform: `translateX(-${currentIndex * (100 / visibleSlides)}%)`,
              transition: 'transform 0.5s ease-in-out'
            }}
          >
            {reviews.map((review, index) => (
              <div key={index} className="review-slide">
                <div className="google-review-card">
                  <div className="review-header">
                    <div className="reviewer-avatar">
                      {getInitial(review.name)}
                    </div>
                    <div className="reviewer-details">
                      <h4 className="reviewer-name">{review.name}</h4>
                      <div className="review-rating-stars">
                        {'★'.repeat(review.rating)}
                        <span className="review-time">{review.time}</span>
                      </div>
                    </div>
                  </div>
                  <p className="review-content">{review.text}</p>
                  <div className="review-footer">
                    <span className="helpful-text">👍 Helpful</span>
                    <span className="google-icon-small">G</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Navigation Dots */}
        {maxIndex > 0 && (
          <div className="slider-dots reviews-dots">
            {Array.from({ length: maxIndex + 1 }).map((_, index) => (
              <button
                key={index}
                className={`slider-dot ${index === currentIndex ? 'active' : ''}`}
                onClick={() => setCurrentIndex(index)}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        )}

        {/* View on Google Button */}
        <div className="reviews-cta">
          <a
            href="https://www.google.com/search?q=Global+Dental+Care+Bhimavaram+reviews"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-google-cta"
          >
            <svg className="google-logo" viewBox="0 0 48 48" width="24" height="24">
              <path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24c0,11.045,8.955,20,20,20c11.045,0,20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"/>
              <path fill="#FF3D00" d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"/>
              <path fill="#4CAF50" d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z"/>
              <path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571c0.001-0.001,0.002-0.001,0.003-0.002l6.19,5.238C36.971,39.205,44,34,44,24C44,22.659,43.862,21.35,43.611,20.083z"/>
            </svg>
            View All Reviews on Google
          </a>
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
