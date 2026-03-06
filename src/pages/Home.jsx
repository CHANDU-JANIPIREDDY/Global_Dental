import Hero from '../sections/Hero';
import Services from '../sections/Services';
import Doctors from '../sections/Doctors';
import Appointment from '../sections/Appointment';
import Testimonials from '../sections/Testimonials';
import Contact from '../sections/Contact';

function Home() {
  return (
    <>
      <Hero />
      <Services />
      <Doctors />
      <Appointment />
      <Testimonials />
      <Contact />
    </>
  );
}

export default Home;
