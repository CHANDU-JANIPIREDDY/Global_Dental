function Doctors() {
  const doctors = [
    {
      name: 'Dr. Rajesh Kumar',
      role: 'Chief Dental Surgeon',
      specialty: 'Implantology & Oral Surgery',
      experience: '15+ years',
      icon: '👨‍⚕️',
    },
    {
      name: 'Dr. Priya Sharma',
      role: 'Senior Dentist',
      specialty: 'Orthodontics & Cosmetic',
      experience: '12+ years',
      icon: '👩‍⚕️',
    },
    {
      name: 'Dr. Anil Reddy',
      role: 'Dental Surgeon',
      specialty: 'Root Canal & Endodontics',
      experience: '10+ years',
      icon: '👨‍⚕️',
    },
  ];

  return (
    <section id="doctors" className="doctors">
      <div className="section-container">
        <div className="section-header">
          <span className="section-badge">Our Team</span>
          <h2 className="section-title">Meet Our Expert Dentists</h2>
          <p className="section-description">
            Highly qualified and experienced dental professionals dedicated 
            to providing the best care for you.
          </p>
        </div>

        <div className="doctors-grid">
          {doctors.map((doctor, index) => (
            <div key={index} className="doctor-card">
              <div className="doctor-avatar">
                <span className="doctor-icon">{doctor.icon}</span>
              </div>
              <div className="doctor-info">
                <h3 className="doctor-name">{doctor.name}</h3>
                <p className="doctor-role">{doctor.role}</p>
                <div className="doctor-details">
                  <p className="doctor-specialty">
                    <span className="dot">●</span> {doctor.specialty}
                  </p>
                  <p className="doctor-experience">
                    <span className="dot">●</span> {doctor.experience}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Doctors;
