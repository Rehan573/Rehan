import React from "react";
import Hero from "../components/Hero";
import Footer from "../components/Footer";
import ServiceCard from "../components/ServiceCard";
import electricianImg from "../assets/bg.jpg";
import plumberImg from "../assets/bg.jpg";
import cleanerImg from "../assets/bg.jpg";
import ServicesSection from "../components/Servivessection";
import TopServices from "../components/TopServices";
import Testimonials from "../components/Testimonials";
const Home = () => {
  const services = [
    {
      title: "Electrician",
      description: "Expert electrical repairs and installations.",
      imgSrc: electricianImg,
      link: "/services/electrician",
    },
    {
      title: "Plumber",
      description: "Reliable plumbing solutions for your home.",
      imgSrc: plumberImg,
      link: "/services/plumber",
    },
    {
      title: "Cleaner",
      description: "Professional cleaning services for homes and offices.",
      imgSrc: cleanerImg,
      link: "/services/cleaner",
    },
  ];

  return (
    <div>
      <Hero />
<ServicesSection/>
      {/* Our Services Section */}
      <section className="py-5 bg-light">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="fw-bold">Our Services</h2>
            <p className="text-muted">We provide reliable home services by experts.</p>
          </div>

          <div className="row">
            {services.map((service, index) => (
              <div className="col-md-4 mb-4" key={index}>
                <ServiceCard
                  title={service.title}
                  description={service.description}
                  imgSrc={service.imgSrc}
                  link={service.link}
                />
              </div>
            ))}
          </div>
        </div>
      </section>
 <TopServices />
  <section
      className="py-5 text-center text-dark my-3"
      style={{
        background: "linear-gradient(90deg, #FFD700 0%, #FFB347 100%)", // yellow gradient
      }}
    >
      <div className="container">
        <h2 className="mb-4 fw-bold">
          Unlock Your Potential with Our Platform!
        </h2>
        <p className="mb-4 lead">
          Join many of Customers every day. Don’t wait, start now!
        </p>
        <a
          href="#signup"
          className="btn btn-dark btn-lg fw-bold"
          style={{ boxShadow: "0px 4px 15px rgba(0,0,0,0.2)" }}
        >
          Get Started Today
        </a>
      </div>
    </section>
  <Testimonials />
      <Footer />
    </div>
  );
};

export default Home;
