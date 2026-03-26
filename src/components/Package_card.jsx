import "bootstrap/dist/css/bootstrap.min.css";
import "../App.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faClock, faLocationDot, faStar, } from "@fortawesome/free-solid-svg-icons";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import EnquiryModal from "./EnquiryModal";
function Package_card({ image, country, title, price, days }) {
  return (
        <div className="col-md-4 mb-4">
            <div className="card shadow rounded-4 overflow-hidden">
                <img src={image} className="card-img-top" alt={country} style={{ height: "220px", objectFit: "cover" }} />
                <div className="card-body">
                    <h5 className="fw-bold">{title}</h5>

                    <div>
                        <div className="d-flex justify-content-between align-items-center">
                            <span><FontAwesomeIcon icon={faLocationDot} className="me-2 text-primary" />{country}</span>
                            <span> <FontAwesomeIcon icon={faClock} className="me-2 text-primary" /> {days}</span>
                        </div>
                        <hr />
                        <small className="text-muted">Starting from</small>
                        <div className="d-flex justify-content-between align-items-center">
                            <div>
                                <h4 className="text-primary fw-bold mb-0">₹{price}</h4>
                            </div>
                            < button dtype="button"
  data-bs-toggle="modal"
  data-bs-target="#enquiryModal" className="btn btn-warning rounded-pill px-4">Enquire </button>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}
function Travel_card({ head, para, icon }) {
    return (
        <div className="col-md-4 mb-4 animation-card">
            <div className="card shadow rounded-4 overflow-hidden  text-center py-2 m-1">
                <div>
                    <div className="">
                        <div
                            className="bg-primary text-white rounded-3 d-inline-flex align-items-center justify-content-center m-3"
                            style={{ width: "60px", height: "60px" }}
                        >
                            <FontAwesomeIcon icon={icon} className="fs-4" />
                        </div>

                        <h5 className="fw-bold m-3">{head}</h5>
                        <p className="text-muted m-3">{para}</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
function Destinations_card({ image, country, pakages,icon }) {
  return (
    <div className="col-12 col-sm-6 col-md-4 col-lg-3 mb-4 animation-cards">
      <div
        className="card text-white rounded-4 overflow-hidden position-relative"
        style={{
          backgroundImage: `linear-gradient(to top, rgba(0,0,0,0.7), rgba(0,0,0,0.2)), url(${image})`,
          backgroundSize: "cover",
          backgroundPosition: "center"
        }}
      >
        <div className="position-absolute bottom-0 start-0 p-3">
          <h5 className="fw-bold mb-1">{country}</h5>
          <p className="mb-0 text-light">{pakages}</p>
          </div>
           </div>
            </div>
          );
        }
// import React from "react";

function Testimonials_Card({ para,img,name,country,place,icon }) {
  return (
    <div
      className="card bg-light text-dark mx-auto d-flex align-items-center"
      style={{ maxWidth: "900px", width: "100%", height: "300px" }}
    >
      {/* card-body instead of card-img-overlay */}
      <div className="card-body p-4">
        
        {/* Testimonial text */}
        <p className="fw-semibold mb-3">{para}</p>

        {/* Bottom section */}
        <div className="d-flex justify-content-between align-items-center mt-3">

          {/* Left side */}
          <div className="d-flex align-items-center justify-content-center">
            <img
              src={img}
              alt={name}
              className="rounded-circle me-3"
              style={{ width: "50px", height: "50px", objectFit: "cover" }}
            />

            <div>
              <h5 className="mb-0">{name}</h5>
              <p className="mb-0" style={{color:"#ccc"}}>{country}</p>
              <p className="mb-0 text-primary">{place}</p>
            </div>
          </div>

          {/* Right side icon */}
          <div className="mb-0">{icon}</div>

        </div>
      </div>
    </div>
  );
}
// hero-section about
function AboutHero({button,head,para}) {
  return (
    <section className="about-hero d-flex justify-content-center align-items-center">
      
      <div className="content-box text-white mx-3 mx-md-0">
<div className="since-badge custom-date mb-2 w-25 text-center">
  {button}
</div>

        <h1 className="hero-title fs-bolder fw-bold">{head}</h1>

        <p className="hero-text fs-semibold fw-semibold">{para}
        </p>
      </div>

      {/* Bottom Wave */}
      <svg
        className="wave"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1440 120"
      >
        <path
          fill="#ffffff"
          d="M0,80L80,74.7C160,69,320,59,480,64C640,69,800,91,960,96C1120,101,1280,91,1360,85.3L1440,80L1440,160L0,160Z"
        ></path>
      </svg>

    </section>
  );
}
// function Reviwe_card({ number, para }) {
//   return (
//     <div className="col-lg-3 col-md-6 mb-4">
//       <div className="card text-center shadow-sm w-100  " style={{ minHeight: "60px" }}>
//         <div className="card-body ">
//           <h2 className="text-primary fw-bold fs-bold">{number}</h2>
//           <p className="text-muted px-2">{para}</p>
//         </div>
//       </div>
//     </div>
//   );
// }   



// visa Card
function Visa_Card({ image, country, visaType, duration, price, buttonText }){
  return (
   <div 
  className="card shadow border-0 rounded-4 overflow-hidden"
  style={{ maxWidth: "420px",minHeight: "480px" }}
>
      <div className="position-relative">
        <img src={image} className="card-img-top" alt={country}  style={{ height: "250px",width: "420px", objectFit: "cover" }}  />

        <span className="badge bg-light text-dark position-absolute top-0 start-0 m-4 p-2 rounded-4">
          {country}
        </span>

        <span className="badge bg-primary position-absolute top-0 end-0 m-4 p-2 rounded-4">
          {visaType}
        </span>
      </div>

      <div className="card-body p-4">
        <h5 className="fw-bold">{country} — {visaType}</h5>

        <p className="text-muted mb-3">
         <FontAwesomeIcon icon={faClock} className="me-2 text-primary" />
          Duration: {duration} Days
        </p>

        <hr />

        <div className="d-flex justify-content-between align-items-center">
          <div>
            <small className="text-muted fw-semibold ml-2">Starting From</small>
            <h4 className="text-primary fw-bold">₹{price}</h4>
          </div>

          <button  dtype="button"
  data-bs-toggle="modal"
  data-bs-target="#enquiryModal" className="btn rounded-4 p-2 "  style={{ backgroundColor: "rgb(255, 160, 7)", color: "#ffff" }}>
            {buttonText}
          </button>
        </div>
      </div>
    </div>
  );
}
// holidays card
function Holiday_card({ head, image, rating, location, Duration, price,titile }){
  return (
    <div className="col-lg-4 col-md-6">
      <div className="card shadow border-0 rounded-4 overflow-hidden custom_holi">

        {/* IMAGE */}
        <div className="position-relative">
          <img
            src={image}
            className="w-100"
            style={{ height: "200px", objectFit: "cover" }}
          />

          {/* TAG */}
          <div className="d-flex rounded-pill align-items-center justify-content-center badge text-dark position-absolute top-0 start-0 m-3" style={{backgroundColor:"#e4a504"}}>
  <p className="px-2 py-1 mb-0">{titile}</p>
</div>
          {/* RATING */}
          <span className="badge bg-dark text-white position-absolute top-0 end-0 m-3 px-3 py-2 rounded-pill">
  <FontAwesomeIcon icon={faStar} className="me-1 text-warning" />
  {rating}
</span>
        </div>

        {/* CONTENT */}
        <div className="card-body">
          <h5 className="fw-bold py-3">{head}</h5>
          <div className="d-flex align-items-center justify-content-between">
            <p className="text-muted mb-1 ">
              <FontAwesomeIcon icon={faLocationDot} className="me-2"/>
              {location}
            </p>

            <p className="text-muted mb-1">
              <FontAwesomeIcon icon={faClock} className="me-2" />
              {Duration}
            </p>
          </div>
<hr/>
          <div className="d-flex justify-content-between align-items-center">
            <h5 className="text-primary fw-bold mb-0"> <span className="text-muted fw-normal mb-0">from</span> <br/>₹{price}</h5>

            <button 
        dtype="button"
  data-bs-toggle="modal"
  data-bs-target="#enquiryModal" className="btn  btn-sm px-3 py-2 rounded-3  text-light fw-bold sahdow" style={{ background: "linear-gradient(to right, #ff7600, #ffb600)"}}>
              Enquire
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
export {Package_card,Travel_card,Destinations_card,Testimonials_Card,AboutHero,Visa_Card,Holiday_card};