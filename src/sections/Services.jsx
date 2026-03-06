function Services() {
  const services = [
    {
      image: 'https://cdn.prod.website-files.com/671a6e3f5d3b898a5a1282f0/671a6e3f5d3b898a5a128711_Root-Canal.webp',
      title: 'Root Canal Treatment',
      description: 'Painless root canal treatment to remove infection and save the natural tooth.',
    },
    {
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTZp3drU4_AkWNb4PlptQpQPuU1myIobyGWdg&s',
      title: 'Teeth Whitening',
      description: 'Professional teeth whitening treatment to remove stains and give you a brighter smile.',
    },
    {
      image: 'https://www.perio.org/wp-content/uploads/2020/02/dental-implant.png',
      title: 'Dental Implants',
      description: 'Permanent solution for missing teeth with natural-looking dental implants.',
    },
    {
      image: 'https://www.hvkidsmiles.com/wp-content/uploads/pediatric-dental-check-up-2110.jpg',
      title: 'Pediatric Dentistry',
      description: 'Specialized dental care for children to ensure healthy teeth development and a comfortable dental experience.',
    },
    {
      image: 'https://zenithdental.in/assets/images/services/thumbnails/cosmetic-dentistry.webp',
      title: 'Cosmetic Dentistry',
      description: 'Advanced cosmetic treatments to improve the appearance of your smile including veneers, bonding and smile designing.',
    },
    {
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS3J8KqRGFSlFGEH8qdnhjCMf0yL3Fv63-nGw&s',
      title: 'Orthodontics',
      description: 'Orthodontic treatments using braces and aligners to straighten teeth and improve bite alignment.',
    },
  ];

  return (
    <section id="services" className="services">
      <div className="section-container">
        <div className="section-header">
          <span className="section-badge">What We Offer</span>
          <h2 className="section-title">Our Dental Services</h2>
          <p className="section-description">
            Comprehensive dental care under one roof with state-of-the-art 
            technology and expert professionals.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card">
              <div className="service-image-wrapper">
                <img src={service.image} alt={service.title} className="service-image" />
              </div>
              <div className="service-content">
                <h3 className="service-title">{service.title}</h3>
                <p className="service-description">{service.description}</p>
                <a href="#appointment" className="service-link">
                  Book Now →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
