import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">
          🏪 ShopOwner Services
        </Link>
        <div>
          <Link className="btn btn-success me-2" to="/">
            View Owners
          </Link>
          <Link className="btn btn-primary" to="/add">
            ➕ Add Owner
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
