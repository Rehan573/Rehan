import React from "react";
import AdminSidebar from "../components/AdminSidebar";
import { Outlet } from "react-router-dom";

const AdminDashboard = () => {
  return (
    <div className="container-fluid p-0">
      <div className="row g-0">
        {/* Sidebar (left) */}
        <div className="col-md-3 col-lg-2 bg-dark">
          <AdminSidebar />
        </div>

        {/* Main Content */}
        <div
          className="col-md-9 col-lg-10 bg-light p-4"
          style={{ minHeight: "100vh" }}
        >
          <h3 className="fw-bold mb-4">
            Welcome to Home Services Admin Dashboard
          </h3>
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
