import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Topbanner from "../components/Topbanner";
import Footer from "../components/Footer";


const About = () => {
  return (
    <div className="about-page">
      {/* Hero Section */}
    <Topbanner title={"About Us"} subtitle="Home/About Us"/>

      {/* Story / Mission */}
      <section className="py-5">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6">
              <img
                src="./bg.jpg"
                alt="Our Story"
                className="img-fluid rounded shadow"
              />
            </div>
            <div className="col-md-6">
              <h2 className="fw-bold mb-3">Our Story</h2>
              <p>
                We started Fixkar with one goal: to simplify how people access
                essential services. Whether it's home cleaning, plumbing,
                or electrical repair, finding trusted professionals should be
                quick and hassle-free.
              </p>
              <p>
                Our mission is to connect customers with verified service
                providers, ensuring **trust, affordability, and convenience** —
                all at the tap of a button.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-5">
        <div className="container text-center">
          <h2 className="fw-bold mb-4">How It Works</h2>
          <div className="row g-4">
            <div className="col-md-3">
              <div className="p-3">
                <h5 className="fw-bold">1. Book</h5>
                <p>Choose the service you need through our website.</p>
              </div>
            </div>
            <div className="col-md-3">
              <div className="p-3">
                <h5 className="fw-bold">2. Get Matched</h5>
                <p>We connect you with a nearby trusted professional.</p>
              </div>
            </div>
            <div className="col-md-3">
              <div className="p-3">
                <h5 className="fw-bold">3. Service</h5>
                <p>The professional completes the job on time.</p>
              </div>
            </div>
            <div className="col-md-3">
              <div className="p-3">
                <h5 className="fw-bold">4. Pay Securely</h5>
                <p>Pay online or cash, with 100% secure transactions.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-warning text-dark text-center py-5">
        <div className="container">
          <h2 className="fw-bold">Ready to Book a Service?</h2>
          <p className="mb-4">Fast, reliable, and trusted professionals at your doorstep.</p>
          <a href="/contact" className="btn btn-dark btn-lg">
            Get Started
          </a>
        </div>
      </section>
<Footer/>
    </div>

);
};

export default About;
