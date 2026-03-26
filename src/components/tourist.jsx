import "../App.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlane } from "@fortawesome/free-solid-svg-icons";
import allvisa from "../assets/allvisa.jpg";
import canada from "../assets/canada.webp";
import { Visa_Card } from "./Package_card";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
/* ================= HERO ================= */
function Touvisa() {
  return (
    <div
      className="container-fluid visa-hero d-flex align-items-center"
      style={{
        backgroundImage: `linear-gradient(rgba(8,45,60,0.85), rgba(8,45,60,0.75)), url(${allvisa})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="container text-white">
        <div className="row">
          <div className="col-lg-12 text-start">

            {/* Badge */}
            <span className="visa-badge fs-5 px-3 py-1 rounded-4">
              <FontAwesomeIcon icon={faPlane} className="me-2" />
              Visa Services
            </span>

            {/* Heading */}
            <h1 className="fw-bolder display-3 mt-3">
              Tourist Visa
            </h1>

            {/* Description */}
            <p className="mt-3 fs-4 text-light">
              Browse all available tourist visa options with hassle-free processing and expert guidance.
            </p>

          </div>
        </div>
      </div>
    </div>
  );
}

/* ================= VISA SECTION ================= */
function Available_visa() {
  return (
    <div className="container-fluid py-5 visa-section">

      <div className="container">

        {/* Heading */}
        <div className="row">
          <div className="col-lg-12 text-center">

            <h5 className="text-primary fw-semibold">
              13 Visas Available
            </h5>

            <h1 className="text-dark fw-bold display-4">
              Available Tourist Visa Options
            </h1>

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

          <div className="col-lg-4 col-md-6 col-12">
            <Visa_Card image={canada} country="Canada" visaType="Tourist Visa" duration="30" price="9000" buttonText="View Details"/>
          </div>

          <div className="col-lg-4 col-md-6 col-12">
            <Visa_Card image={canada} country="Japan" visaType="Tourist Visa" duration="90" price="7000" buttonText="View Details"/>
          </div>

          <div className="col-lg-4 col-md-6 col-12">
            <Visa_Card image={canada} country="UK" visaType="Business Visa" duration="60" price="8500" buttonText="View Details"/>
          </div>

          <div className="col-lg-4 col-md-6 col-12">
            <Visa_Card image={canada} country="Canada" visaType="Tourist Visa" duration="30" price="9000" buttonText="View Details"/>
          </div>

          <div className="col-lg-4 col-md-6 col-12">
            <Visa_Card image={canada} country="Japan" visaType="Tourist Visa" duration="90" price="7000" buttonText="View Details"/>
          </div>

          <div className="col-lg-4 col-md-6 col-12">
            <Visa_Card image={canada} country="UK" visaType="Business Visa" duration="60" price="8500" buttonText="View Details"/>
          </div>

        </div>

        {/* Button */}
        <div className="text-center mt-5 py-2">
  <button className="btn btn-outline-primary load-btn w-md-50" style={{






  }}>
    Load More
  </button>
</div>

      </div>
    </div>
  );
}

export { Touvisa, Available_visa };