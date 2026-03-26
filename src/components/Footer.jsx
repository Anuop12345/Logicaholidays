import logo from "../assets/logo.png";
import "./Header.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPhone } from "@fortawesome/free-solid-svg-icons";
import { faFacebook, faWhatsapp, faTwitter, faInstagram, } from "@fortawesome/free-brands-svg-icons";
import { faLocationDot } from "@fortawesome/free-solid-svg-icons";
function Footer() {
    return (
        <footer className="mt-auto">
            <div className="container-fluid  text-light  footer_main p-3">
                <div className="container">
                    <div className="row text-center justify-content-center ">

                        {/* Column 1 */}
                        <div className="col-md-3 mb-4  text-start">
                            <img src={logo} height="50" alt="Logo" className="mb-2" />
                            <p style={{ fontSize: "18px", color: "#ccc" }} >Your trusted travel partner for customized domestic and international holiday packages. Creating unforgettable memories since 2010.</p>

                             <a href="tel:+919056244405"> <FontAwesomeIcon icon={faPhone} style={{ fontSize: "30px" ,color:"#ffff"}} className="me-2" /></a>
                                    <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer"><FontAwesomeIcon icon={faFacebook} style={{ fontSize: "30px",  color:"#ffff" }} className="me-3" /></a>
                                <a href="https://www.whatsapp.com" target="_blank" rel="noopener noreferrer"> <FontAwesomeIcon icon={faWhatsapp} style={{ fontSize: "30px",  color:"#ffff"}} className="me-3 " /></a>
                                <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer"> <FontAwesomeIcon icon={faInstagram} style={{ fontSize: "30px", color:"#ffff" }} className="me-3" /></a>
                        </div>

                        {/* Column 2 */}
                        <div className="col-md-3 mb-4 text-start">
                            <h5 className="p-2" style={{ fontSize: "20px", fontWeight: "600" }}>Quick Links</h5>
                            <ul className="list-unstyled">
                                <li><a href="#" className="text-decoration-none text-light p-2">About Us</a></li>
                                <li><a href="#" className="text-decoration-none text-light p-2">Domestic Holidays</a></li>
                                <li><a href="#" className="text-decoration-none text-light p-2">International Holidays</a></li>
                                <li><a href="#" className="text-decoration-none text-light p-2">Honeymoon Packages</a></li>
                                <li><a href="#" className="text-decoration-none text-light p-2">Group Tours</a></li>
                                <li><a href="#" className="text-decoration-none text-light p-2">Visa Services</a></li>
                            </ul>
                        </div>

                        {/* Column 3 */}
                        <div className="col-md-3 mb-4 text-start">
                            <h5 className="p-2" style={{ fontSize: "20px", fontWeight: "600" }}>Popular Destinations</h5>
                            <ul className="list-unstyled">
                                <li><a href="#" className="text-decoration-none text-light p-2">GOA</a></li>
                                <li><a href="#" className="text-decoration-none text-light p-2">Dubai</a></li>
                                <li><a href="#" className="text-decoration-none text-light p-2">Bali</a></li>
                                <li><a href="#" className="text-decoration-none text-light p-2">Thailand</a></li>
                                <li><a href="#" className="text-decoration-none text-light p-2">Kerala</a></li>
                                <li><a href="#" className="text-decoration-none text-light p-2">Rajasthan</a></li>
                                <li><a href="#" className="text-decoration-none text-light p-2">Maldives</a></li>
                            </ul>
                        </div>

                        {/* Column 4 */}
                        <div className="col-md-3 mb-4 text-start">
                            <h5 className="p-2" style={{ fontSize: "20px", fontWeight: "600" }}>Contact Us</h5>
                            <ul className="list-unstyled">
                                <li className="mb-2">
                                    <FontAwesomeIcon icon={faLocationDot} style={{ fontSize: "30px", color: "hsl(39.6, 98.3%, 54.9%)" }} className="me-2 " />
                                    <h5>TTL Holidays
                                        (The Travellers Lounge) </h5>
                                    <p>SCF 3, Radio Colony, New Jawahar Nagar, Jawahar Nagar, Jalandhar, Punjab 144001</p>
                                    <hr />
                                    <h5>Branch Office : </h5>
                                    <p>SCO-305, Green Lotus Saksham Commercial Zirakpur, SAS Nagar, Punjab 140603</p>
                                </li>

                            </ul>
                        </div>

                    </div>

                </div>
                <hr className="w-100" />
                <div className="container d-flex flex-column flex-md-row justify-content-between align-items-center text-center text-md-start gap-2">
                    <div>
                        <h6 className="fw-semibold mb-0" style={{ color: "#CCc" }}>
                            © 2026 Logic Holidays. All rights reserved.
                        </h6>
                    </div>

                    {/* Right Side */}
                    <div className="d-flex gap-3">
                        <a href="/" className="text-decoration-none  fw-semibold" style={{ color: "#CCc" }}>
                            Privacy Policy
                        </a>
                        <a href="/" className="text-decoration-none  fw-semibold" style={{ color: "#CCc" }}>
                            Terms of Service
                        </a>
                    </div>

                </div>
            </div>

            {/* MOBILE */}
            <div className="container-fluid text-light footer_main  d-block d-md-none overflow-hidden">

                {/* Logo Section */}
                <div className="col-md-3 mb-4 px-2 text-start">
                    <img src={logo} height="50" alt="Logo" className="mb-2" />
                    <p style={{ fontSize: "18px", color: "#ccc" }} >Your trusted travel partner for customized domestic and international holiday packages. Creating unforgettable memories since 2010.</p>

                   <a href="tel:+919056244405"> <FontAwesomeIcon icon={faPhone} style={{ fontSize: "30px" ,color:"#ffff"}} className="me-2" /></a>
                    <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer"><FontAwesomeIcon icon={faFacebook} style={{ fontSize: "30px",  color:"#ffff" }} className="me-3" /></a>
                  <a href="https://www.whatsapp.com" target="_blank" rel="noopener noreferrer"> <FontAwesomeIcon icon={faWhatsapp} style={{ fontSize: "30px",  color:"#ffff"}} className="me-3 " /></a>
                   <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer"> <FontAwesomeIcon icon={faInstagram} style={{ fontSize: "30px", color:"#ffff" }} className="me-3" /></a>
                </div>

                {/* Accordion */}
                <div className="accordion" id="footerAccordion">

                    {/* Quick Links */}
                    <div className="accordion-item">
                        <h2 className="accordion-header">
                            <button
                                className="accordion-button custom-accordion-btn"
                                data-bs-toggle="collapse"
                                data-bs-target="#quickLinks"
                            >
                                Quick Links
                            </button>
                        </h2>

                        <div
                            id="quickLinks"
                            className="accordion-collapse collapse show"
                            data-bs-parent="#footerAccordion"
                        >
                            <div className="accordion-body">
                                <ul className="list-unstyled">
                                    <li><a href="#" className="text-decoration-none text-light p-2">About Us</a></li>
                                    <li><a href="#" className="text-decoration-none text-light p-2">Domestic Holidays</a></li>
                                    <li><a href="#" className="text-decoration-none text-light p-2">International Holidays</a></li>
                                    <li><a href="#" className="text-decoration-none text-light p-2">Honeymoon Packages</a></li>
                                    <li><a href="#" className="text-decoration-none text-light p-2">Group Tours</a></li>
                                    <li><a href="#" className="text-decoration-none text-light p-2">Visa Services</a></li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* Destinations */}
                    <div className="accordion-item">
                        <h2 className="accordion-header">
                            <button
                                className="accordion-button collapsed custom-accordion-btn"
                                data-bs-toggle="collapse"
                                data-bs-target="#destinations"
                            >
                                Popular Destinations
                            </button>
                        </h2>

                        <div
                            id="destinations"
                            className="accordion-collapse collapse"
                            data-bs-parent="#footerAccordion"
                        >
                            <div className="accordion-body px-2">
                                <ul className="list-unstyled">
                                    <li><a href="#" className="text-decoration-none text-light p-2">GOA</a></li>
                                    <li><a href="#" className="text-decoration-none text-light p-2">Dubai</a></li>
                                    <li><a href="#" className="text-decoration-none text-light p-2">Bali</a></li>
                                    <li><a href="#" className="text-decoration-none text-light p-2">Thailand</a></li>
                                    <li><a href="#" className="text-decoration-none text-light p-2">Kerala</a></li>
                                    <li><a href="#" className="text-decoration-none text-light p-2">Rajasthan</a></li>
                                    <li><a href="#" className="text-decoration-none text-light p-2">Maldives</a></li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* Contact */}
                    <div className="accordion-item">
                        <h2 className="accordion-header">
                            <button
                                className="accordion-button collapsed  custom-accordion-btn"
                                data-bs-toggle="collapse"
                                data-bs-target="#contact"
                            >
                                Contact
                            </button>
                        </h2>

                        <div
                            id="contact"
                            className="accordion-collapse collapse"
                            data-bs-parent="#footerAccordion"
                        >
                            <div className="accordion-body ">
                                <ul className="list-unstyled">
                                    <li className="">
                                        <FontAwesomeIcon icon={faLocationDot} style={{ fontSize: "30px", color: "hsl(39.6, 98.3%, 54.9%)" }} className="me-2 " />
                                        <h5 className="text-light">TTL Holidays
                                            (The Travellers Lounge) </h5>
                                        <p className="text-light">SCF 3, Radio Colony, New Jawahar Nagar, Jawahar Nagar, Jalandhar, Punjab 144001</p>
                                        <hr className="line"/>
                                        <h5 className="text-light">Branch Office : </h5>
                                        <p className="text-light">SCO-305, Green Lotus Saksham Commercial Zirakpur, SAS Nagar, Punjab 140603</p>
                                    </li>

                                </ul>
                            </div>
                        </div>
                    </div>
                   <hr style={{ backgroundColor: "#f3cb04e0", height: "2px", border: "none" }} />
                    <div className="container d-flex flex-column flex-md-row justify-content-between align-items-center text-center text-md-start gap-2">
                        <div>
                            <h6 className="fw-semibold mb-0" style={{ color: "#CCc" }}>
                                © 2026 Logic Holidays. All rights reserved.
                            </h6>
                        </div>

                        {/* Right Side */}
                        <div className="d-flex gap-3">
                            <a href="/" className="text-decoration-none  fw-semibold" style={{ color: "#CCc" }}>
                                Privacy Policy
                            </a>
                            <a href="/" className="text-decoration-none  fw-semibold" style={{ color: "#CCc" }}>
                                Terms of Service
                            </a>
                        </div>

                    </div>

                </div>

            </div>
        </footer>
    );
}
export default Footer;