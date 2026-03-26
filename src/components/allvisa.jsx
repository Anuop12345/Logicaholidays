import "../App.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFileLines,faUsers, faGlobe, faShieldHalved, faHeadset,faCircleCheck, faPlane } from "@fortawesome/free-solid-svg-icons";
import allvisa from "../assets/allvisa.jpg";
import canada from "../assets/canada.webp";
import { Visa_Card } from "./Package_card";
import { Joyfully } from "./About";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
function Mainvisa() {
  return (
    <><div
      className="container-fluid d-flex align-items-center position-relative"
      style={{
        backgroundImage: `linear-gradient(rgba(8,45,60,0.8), rgba(8,45,60,0.6)), url(${allvisa})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        minHeight: "55vh"
      }}
    >
      <div className="container text-white d-flex align-items-center justify-content-center">

        <div className="row my-5">
          <div className="col-lg-12 text-start">
     {/* Badge */}
       <span className="visa-badge px-4 py-2 rounded-4">
  <FontAwesomeIcon icon={faFileLines} className="me-2 icon-size" />
  HASSLE-FREE PROCESSING
</span>
<h1 className="fw-bolder display-3 mt-3">
  Visa Services


</h1>
            {/* Description */}
            <p className="mt-3 text-light fs-6 fs-md-2">
              Expert visa assistance for all major destinations. We handle the <br className="d-none d-md-block"/>
              paperwork so you can focus on planning your trip.
            </p>

            {/* Button */}
            <button
              className="btn px-3 px-md-4 py-2 py-md-3 mt-3 fw-bold w-75 w-md-50"
              style={{
                background: "linear-gradient(90deg,#ff8a00,#ffb300)",
                border: "none",
                color: "white",
                borderRadius: "10px"
              }}
            >
              Get Free Consultation →
            </button>

          </div>
        </div>

      </div>
   
    </div>
     <div className="container position-absolute start-50 translate-middle-x" style={{ top: "60%" }}>
  <div className="row bg-white shadow rounded-4 text-center p-3 m-2">

    <div className="col-6 col-md-3 border-end">
      <FontAwesomeIcon icon={faUsers} className="text-primary fs-3 mb-2" />
      <h3 className="fw-bold">15,000+</h3>
      <p className="text-muted">Visas Processed</p>
    </div>

    <div className="col-6 col-md-3 border-end">
      <FontAwesomeIcon icon={faGlobe} className="text-primary fs-3 mb-2" />
      <h3 className="fw-bold">50+</h3>
      <p className="text-muted">Countries Covered</p>
    </div>

    <div className="col-6 col-md-3 border-end">
      <FontAwesomeIcon icon={faShieldHalved} className="text-primary fs-3 mb-2" />
      <h3 className="fw-bold">98%</h3>
      <p className="text-muted">Approval Rate</p>
    </div>

    <div className="col-6 col-md-3">
      <FontAwesomeIcon icon={faHeadset} className="text-primary fs-3 mb-2" />
      <h3 className="fw-bold">24/7</h3>
      <p className="text-muted">Expert Support</p>
    </div>

  </div>
</div>
    </>
  );
}
function Simple (){
  return(
<div className="container  " style={{marginTop:"105px"}}>

  {/* Heading */}
  <div className="row Simple">
    <div className="col-12 text-center">
      <h5 className="text-primary fw-semibold">Simple Process</h5>
      <h1 className="fw-bold">How It Works</h1>
    </div>
  </div>

  {/* Steps Row */}
  <div className="process-wrapper">

  <div className="row text-center">

    <div className="col-md-4">
      <div className="process-icon">
        <FontAwesomeIcon icon={faFileLines} />
      </div>
      <h6 className="text-primary fw-semibold mt-3">Step 1</h6>
      <h4 className="fw-bold text-dark">Get Your Visa</h4>
<p className="fw-normal text-muted">Receive your approved visa and start<br/> planning your adventure!</p>
    </div>

    <div className="col-md-4">
      <div className="process-icon">
        <FontAwesomeIcon icon={faCircleCheck} />
      </div>
      <h6 className="text-primary fw-semibold mt-3">Step 2</h6>
      <h4 className="fw-bold text-dark">Get Your Visa</h4>
<p className="fw-normal text-muted">Receive your approved visa and start<br/> planning your adventure!</p>
    </div>

    <div className="col-md-4">
      <div className="process-icon">
        <FontAwesomeIcon icon={faPlane} />
      </div>
      <h6 className=" fw-semibold text-primary mt-3">Step 3</h6>
<h4 className="fw-bold text-dark">Get Your Visa</h4>
<p className="fw-normal text-muted">Receive your approved visa and start<br/> planning your adventure!</p>
    </div>

  </div>

</div>

</div>
  );
}
function Visa() {
  return (
    <div className="container-fluid py-5" style={{ backgroundColor: "#f5f7fa" }}>
      
      <div className="container">

        <div className="row">
          <div className="col-lg-12 text-center">

            <h5 className="text-primary fw-semibold">
              Popular Destinations
            </h5>

            <h1 className="text-dark fw-bold display-6 display-md-4">
              Visa Services We Offer
            </h1>

            <p className="fs-6 fs-md-2 text-muted">
              Quick processing, transparent pricing, and complete assistance for your visa
              <br className="d-none d-md-block"/> applications
            </p>

          </div>
        </div>
{/* slider */}
<div className="d-block d-md-none  py-2">
 <Swiper
  spaceBetween={10}
  slidesPerView={1}
  style={{ padding: "0 10px 20px" }}
>
    <SwiperSlide>
      <Visa_Card
        image={canada}
        country="Canada"
        visaType="Tourist Visa"
        duration="30"
        price="9000"
        buttonText="View Details"
      />
    </SwiperSlide>

    <SwiperSlide>
      <Visa_Card
        image={canada}
        country="Canada"
        visaType="Tourist Visa"
        duration="30"
        price="9000"
        buttonText="View Details"
      />
    </SwiperSlide>

    <SwiperSlide>
      <Visa_Card
        image={canada}
        country="Canada"
        visaType="Tourist Visa"
        duration="30"
        price="9000"
        buttonText="View Details"
      />
    </SwiperSlide>

    <SwiperSlide>
      <Visa_Card
        image={canada}
        country="Canada"
        visaType="Tourist Visa"
        duration="30"
        price="9000"
        buttonText="View Details"
      />
    </SwiperSlide>

    <SwiperSlide>
      <Visa_Card
        image={canada}
        country="Canada"
        visaType="Tourist Visa"
        duration="30"
        price="9000"
        buttonText="View Details"
      />
    </SwiperSlide>

    <SwiperSlide>
      <Visa_Card
        image={canada}
        country="Canada"
        visaType="Tourist Visa"
        duration="30"
        price="9000"
        buttonText="View Details"
      />
    </SwiperSlide>
  </Swiper>
</div>


        {/* Cards */}
        <div className="row mt-4 g-4 d-none d-md-flex">

          <div className="col-lg-4 col-md-6">
            <Visa_Card
              image={canada}
              country="Canada"
              visaType="Tourist Visa"
              duration="30"
              price="9000"
              buttonText="View Details"
            />
          </div>

          <div className="col-lg-4 col-md-6">
            <Visa_Card
              image={canada}
              country="Japan"
              visaType="Tourist Visa"
              duration="90"
              price="7000"
              buttonText="View Details"
            />
          </div>

          <div className="col-lg-4 col-md-6">
            <Visa_Card
              image={canada}
              country="UK"
              visaType="Business Visa"
              duration="60"
              price="8500"
              buttonText="View Details"
            />
          </div>

          <div className="col-lg-4 col-md-6">
            <Visa_Card
              image={canada}
              country="Canada"
              visaType="Tourist Visa"
              duration="30"
              price="9000"
              buttonText="View Details"
            />
          </div>

          <div className="col-lg-4 col-md-6">
            <Visa_Card
              image={canada}
              country="Japan"
              visaType="Tourist Visa"
              duration="90"
              price="7000"
              buttonText="View Details"
            />
          </div>

          <div className="col-lg-4 col-md-6">
            <Visa_Card
              image={canada}
              country="UK"
              visaType="Business Visa"
              duration="60"
              price="8500"
              buttonText="View Details"
            />
          </div>

        </div>

        {/* Load More Button */}
        <div className="text-center mt-5">
          <button className="btn btn-outline-primary rounded-4 px-5 py-3 fw-bold fs-5 border-2">
            Load More
          </button>
        </div>

      </div>
    </div>
  );
}
function  Visa_Joyfully (){
  return(
    < Joyfully/>
  );
}
export{Mainvisa,Simple,Visa,Visa_Joyfully };

