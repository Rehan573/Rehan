import React from "react";
import Topbanner from "../components/Topbanner";
import Footer from "../components/Footer";
import ServiceCard from "../components/ServiceCard";
import TopServices from "../components/TopServices";
// Images (replace with real ones later)
import electricianImg from "../assets/bg.jpg";
import plumberImg from "../assets/bg.jpg";
import cleanerImg from "../assets/bg.jpg";

const Services = () => {
  // Example services
  const services = [
    {
      title: "Electrician",
      description: "Expert electrical repairs and all type of electric installations.",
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
    {
      title: "Painter",
      description: "Interior & exterior painting done by experts.",
      imgSrc: cleanerImg,
      link: "/services/painter",
    },
  ];

  return (
    <>
      <Topbanner title="Services" subtitle="Home / Services" />

      <div className="container py-5">
        <div className="row">
          {/* Sidebar Categories */}
          <div className="col-md-2 mb-4">
            <h5 className="fw-bold mb-3">Categories</h5>
            <ul className="list-group border-none ">
              <li className="list-group-item">Electrician</li>
              <li className="list-group-item">Plumber</li>
              <li className="list-group-item">Cleaner</li>
              <li className="list-group-item">Painter</li>
            </ul>
          </div>

          {/* Services Grid */}
         <div className="col-md-10">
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

        </div>
      </div>
 <TopServices />
      <Footer />
    </>
  );
};

export default Services;
