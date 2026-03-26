import logo from "../assets/logo.png";
import "./Header.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPhone } from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";
import EnquiryModal from "./EnquiryModal";
function Header() {
  return (<>
    <nav className="navbar navbar-expand-sm navbar-light bg-light custom-navbar">
      <div className="container">

        {/* Logo */}
        <Link className="navbar-brand" to="/">
          <img src={logo} alt="logo" height="60" />
        </Link>

        {/* Toggle Button */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navbar Links */}
        <div className="collapse navbar-collapse" id="navbarSupportedContent">

          <ul className="navbar-nav me-auto mb-2 mb-lg-0">

            <li className="nav-item">
              <Link className="nav-link active" to="/">Home</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/about">About Us</Link>
            </li>

            {/* ✅ Location Dropdown */}
            <li className="nav-item dropdown">
              <button
                className="nav-link dropdown-toggle btn btn-link"
                data-bs-toggle="dropdown"
              >
                Location
              </button>

              <ul className="dropdown-menu">
                <li><span className="dropdown-item">India</span></li>
                <li><span className="dropdown-item">Dubai</span></li>
              </ul>
            </li>

            {/* ✅ Holidays Dropdown */}
            <li className="nav-item dropdown">
              <button
                className="nav-link dropdown-toggle btn btn-link"
                data-bs-toggle="dropdown"
              >
                Holidays
              </button>

              <ul className="dropdown-menu">
                <li><Link className="dropdown-item" to="/international">International Holidays</Link></li>
                <li><Link className="dropdown-item" to="/domestic">Domestic Holidays</Link></li>
                <li><Link className="dropdown-item" to="/popular">Popular Holidays</Link></li>
              </ul>
            </li>

            {/* ✅ Visa Dropdown */}
            <li className="nav-item dropdown">
              <button
                className="nav-link dropdown-toggle btn btn-link"
                data-bs-toggle="dropdown"
              >
                Visa
              </button>

              <ul className="dropdown-menu">
                <li><Link className="dropdown-item" to="/allvisa">All Visa Services</Link></li>
                <li><Link className="dropdown-item" to="/tourist-visa">Tourist Visa</Link></li>
              </ul>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/contact">Contact Us</Link>
            </li>

          </ul>

          {/* Inquiry Section */}
          <form className="d-flex align-items-center gap-3">
            <div className="d-flex align-items-center inquiry-box">

              <FontAwesomeIcon
                icon={faPhone}
                className="me-2 phone-icon d-none d-sm-block"
              />

              <div className="inquiry-text d-none d-sm-block">
                <span style={{ fontSize: "15px" }}>For More Inquiry</span>
                <br />
                <strong className="phone-number">+91-9056244405</strong>
              </div>

            </div>
 <button
  type="button"
  className="btn enquiry-btn"
  data-bs-toggle="modal"
  data-bs-target="#enquiryModal"
>
  Enquire Now
</button>
       </form>
 </div>
      </div>

    </nav>
      <EnquiryModal/>
</>
  );
}


export default Header;