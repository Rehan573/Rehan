import React from 'react'
import Topbanner from '../components/Topbanner'
import contactimg from '../assets/contactimg.jpg'
import { FaMapMarkerAlt, FaEnvelope, FaPhone } from "react-icons/fa";
import Footer from '../components/Footer'
const Contact = () => {
  return (
    <>
<Topbanner title="Contact" subtitle="Home/Contact"/> 
 <div className="container-fluid my-5">
      <div className="row text-center">
        {/* Address Card */}
        <div className="col-md-4 mb-4">
          <div className="card border-0 shadow-sm py-5">
            <div className="card-body">
              <div className="d-flex justify-content-center mb-3">
                <div
                  className="d-flex align-items-center justify-content-center rounded-circle"
                  style={{
                    width: "70px",
                    height: "70px",
                    backgroundColor: "#ff6600",
                  }}
                >
                  <FaMapMarkerAlt size={28} color="white" />
                </div>
              </div>
              <p className="text-muted mb-0">
                175 24th Street, OT–35 <br />
                Melbourn, EA 265, Australia.
              </p>
            </div>
          </div>
        </div>

        {/* Email Card */}
        <div className="col-md-4 mb-4">
          <div className="card border-0 shadow-sm py-5">
            <div className="card-body">
              <div className="d-flex justify-content-center mb-3">
                <div
                  className="d-flex align-items-center justify-content-center rounded-circle"
                  style={{
                    width: "70px",
                    height: "70px",
                    backgroundColor: "#ff6600",
                  }}
                >
                  <FaEnvelope size={28} color="white" />
                </div>
              </div>
              <p className="text-muted mb-0">info@shromik.com</p>
            </div>
          </div>
        </div>

        {/* Phone Card */}
        <div className="col-md-4 mb-4">
          <div className="card border-0 shadow-sm py-5">
            <div className="card-body">
              <div className="d-flex justify-content-center mb-3">
                <div
                  className="d-flex align-items-center justify-content-center rounded-circle"
                  style={{
                    width: "70px",
                    height: "70px",
                    backgroundColor: "#ff6600",
                  }}
                >
                  <FaPhone size={28} color="white" />
                </div>
              </div>
              <p className="text-muted mb-0">+18-4675826</p>
            </div>
          </div>
        </div>
      </div>
    </div>

 <div className="container-fluid my-5">
  <div className="row align-items-stretch">
    {/* Left Image Section */}
    <div className="col-md-6 p-0 ">
      <img
        src={contactimg}
        alt="Contact"
        className="img-fluid w-100 rounded-start object-fit-cover"
        style={{ height: "500px", maxHeight: "500px", objectFit: "cover" }}
      />
    </div>

    {/* Right Form Section */}
    <div
      className="col-md-6 bg-light p-5 rounded-end shadow-sm d-flex flex-column justify-content-center"
      style={{ height: "500px", maxHeight: "500px" }}
    >
      <small className="text-uppercase text-muted fw-semibold">
        Get in touch
      </small>
      <h2 className="fw-bold mb-4 mt-2">
        Don't hesitate to <br /> contact us for info
      </h2>

      <form>
        <div className="mb-3">
          <input
            type="text"
            className="form-control form-control-lg border-0 border-bottom rounded-0 shadow-none"
            placeholder="Name"
          />
        </div>
        <div className="mb-3">
          <input
            type="email"
            className="form-control form-control-lg border-0 border-bottom rounded-0 shadow-none"
            placeholder="Email"
          />
        </div>
        <div className="mb-4">
          <textarea
            className="form-control form-control-lg border-0 border-bottom rounded-0 shadow-none"
            placeholder="Message"
            rows="4"
          ></textarea>
        </div>
        <button
          type="submit"
          className="btn btn-lg text-white"
          style={{ backgroundColor: "#ff6600", width: "150px" }}
        >
          Send
        </button>
      </form>
    </div>
  </div>
</div>
<Footer /> 

    </>
 )
}

export default Contact
