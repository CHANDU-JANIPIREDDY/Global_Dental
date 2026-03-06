import { useState } from 'react';

function Appointment() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    date: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', phone: '', email: '', service: '', date: '', message: '' });
    }, 3000);
  };

  const services = [
    'General Checkup',
    'Root Canal Treatment',
    'Teeth Whitening',
    'Dental Implants',
    'Orthodontics',
    'Pediatric Dentistry',
    'Cosmetic Dentistry',
    'Emergency Care',
  ];

  return (
    <section id="appointment" className="appointment">
      <div className="section-container">
        <div className="appointment-wrapper">
          <div className="appointment-info">
            <span className="section-badge">Book Your Visit</span>
            <h2 className="section-title">Schedule an Appointment</h2>
            <p className="section-description">
              Ready to transform your smile? Fill out the form and our team 
              will get back to you within 24 hours.
            </p>
            
            <div className="appointment-features">
              <div className="feature">
                <span className="feature-icon">✓</span>
                <span>Same Day Appointments</span>
              </div>
              <div className="feature">
                <span className="feature-icon">✓</span>
                <span>Emergency Services</span>
              </div>
              <div className="feature">
                <span className="feature-icon">✓</span>
                <span>Free Consultation</span>
              </div>
            </div>

            <div className="appointment-contact">
              <h3>Or Call Us Directly</h3>
              <a href="tel:08977712346" className="phone-number">
                📞 08977712346
              </a>
              <p className="clinic-hours">
                🕐 Clinic Hours: 9 AM – 9 PM
              </p>
            </div>
          </div>

          <div className="appointment-form-container">
            <form className="appointment-form" onSubmit={handleSubmit}>
              {submitted ? (
                <div className="success-message">
                  <span className="success-icon">✓</span>
                  <h3>Appointment Request Sent!</h3>
                  <p>We'll contact you shortly to confirm your appointment.</p>
                </div>
              ) : (
                <>
                  <div className="form-group">
                    <label htmlFor="name">Full Name *</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your name"
                      required
                    />
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="phone">Phone Number *</label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="Enter phone number"
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="email">Email Address</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Enter email"
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="service">Service Required *</label>
                      <select
                        id="service"
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        required
                      >
                        <option value="">Select a service</option>
                        {services.map((service) => (
                          <option key={service} value={service}>
                            {service}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="form-group">
                      <label htmlFor="date">Preferred Date *</label>
                      <input
                        type="date"
                        id="date"
                        name="date"
                        value={formData.date}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="message">Additional Message</label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us about your dental concerns..."
                      rows="4"
                    ></textarea>
                  </div>

                  <button type="submit" className="btn-primary btn-full">
                    Book Appointment
                  </button>
                </>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Appointment;
