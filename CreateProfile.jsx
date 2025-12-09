import React, { useState, useRef } from "react";
import Topbanner from "../components/Topbanner";
import {
  FaUser,
  FaPhone,
  FaWhatsapp,
  FaEnvelope,
  FaCity,
  FaLock,
  FaEye,
  FaEyeSlash,
} from "react-icons/fa";

const CreateProfile = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [previewImg, setPreviewImg] = useState(null);
  const fileInputRef = useRef(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPreviewImg(URL.createObjectURL(file));
    }
  };

  return (
    <div>
      <Topbanner title="Create Profile" subtitle="Become a part of Fixkar" />

      <div className="container-fluid">
        <form className="row g-4 bg-color text-light p-4">
          {/* Name */}
          <div className="col-md-6">
            <label className="form-label text-light">Name</label>
            <div className="input-group">
              <span className="input-group-text">
                <FaUser />
              </span>
              <input type="text" className="form-control" placeholder="Full Name" />
            </div>
          </div>
 <div className="col-md-6">
    <label className="form-label text-light">Email</label>
            <div className="input-group">
              <span className="input-group-text">
                <FaEnvelope />
              </span>
              <input type="email" className="form-control" placeholder="Email" />
            </div>
          </div>
          {/* Phone */}
          <div className="col-md-6">
            <label className="form-label text-light">Phone No</label>
            <div className="input-group">
              <span className="input-group-text">
                <FaPhone />
              </span>
              <input type="tel" className="form-control" placeholder="Phone Number" />
            </div>
          </div>

          {/* WhatsApp */}
          <div className="col-md-6">
            <label className="form-label text-light">Whatsapp No</label>
            <div className="input-group">
              <span className="input-group-text">
                <FaWhatsapp />
              </span>
              <input type="tel" className="form-control" placeholder="WhatsApp Number" />
            </div>
          </div>

          {/* Email */}
         

          {/* City */}

          <div className="col-md-6">
            <label className="form-label text-light">City</label>
            <div className="input-group">
              <span className="input-group-text">
                <FaCity />
              </span>
              <input type="text" className="form-control" placeholder="City" />
            </div>
          </div>

          {/* Experience Dropdown */}
          <div className="col-md-6">
            <label className="form-label text-light">Experience</label>
            <div className="input-group">
              <span className="input-group-text">
                <FaUser />
              </span>
              <select className="form-select">
                <option value="">Experience</option>
                <option value="fresh">Fresh</option>
                <option value="0-1">0-1 Years</option>
                <option value="1-2">1-2 Years</option>
                <option value="2-3">2-3 Years</option>
                <option value="3-4">3-4 Years</option>
                <option value="4-5">4-5 Years</option>
              </select>
            </div>
          </div>

          {/* Password */}
          <div className="col-md-6">
            <label className="form-label text-light">Password</label>
            <div className="input-group">
              <span className="input-group-text">
                <FaLock />
              </span>
              <input
                type={showPassword ? "text" : "password"}
                className="form-control"
                placeholder="Password"
              />
              <span
                className="input-group-text"
                role="button"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </span>
            </div>
          </div>

          {/* Confirm Password */}
          <div className="col-md-6">
            <label className="form-label text-light">Confirm Password</label>
            <div className="input-group">
              <span className="input-group-text">
                <FaLock />
              </span>
              <input
                type={showConfirmPassword ? "text" : "password"}
                className="form-control"
                placeholder="Confirm Password"
              />
              <span
                className="input-group-text"
                role="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
              </span>
            </div>
          </div>

          <div className="col-md-6">
            <label className="form-label text-light">Upload Profile Image</label>
            <input
              type="file"
              ref={fileInputRef}
              className="form-control"
              accept="image/*"
              onChange={handleImageChange}
            />
          </div>

          {/* Image Preview (clickable) */}
          {previewImg && (
            <div className="col-md-6 text-center">
              <img
                src={previewImg}
                alt="Preview"
                className="img-fluid rounded border"
                style={{ maxHeight: "150px", cursor: "pointer" }}
                onClick={() => fileInputRef.current.click()}
              />
              <p className="small mt-2 text-muted">Click image to change</p>
            </div>
          )}

          {/* Submit */}
          <div className="col-12 ms-auto">
            <button type="submit" className="btn btn-warning  text-dark rounded-pill px-4 py-2">
              Create Profile
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateProfile;
