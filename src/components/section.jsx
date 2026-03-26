import "../App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import Desimage from "../assets/DesImage.jpg";
import Testi from "../assets/Testi.jpg";
import Jounry from "../assets/Jounry.jpg";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faClock, faLocationDot, faPhone } from "@fortawesome/free-solid-svg-icons";
import { FaMapMarkerAlt } from "react-icons/fa";
// import { faClock, faLocationDot } from "@fortawesome/free-solid-svg-icons";
import vedio1 from "../assets/vedoies/vedio1.mp4";
import vedio2 from "../assets/vedoies/vedio2.mp4";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Package_card, Travel_card, Destinations_card, Testimonials_Card } from "./Package_card";
function ScrollVideo() {
  return (
 <>
 <div
        id="carouseldekstop"
        className="carousel slide d-none d-md-block position-relative"
        data-bs-ride="carousel"
      >

  <div className="carousel-inner">
   {/* Slide 1 */}
    <div className="carousel-item active video-slide">
  <video className="d-block w-100 "autoPlay muted loop>
    <source src={vedio1} type="video/mp4" />
  </video>

  {/* Overlay */}
  <div className="overlay"></div>

  {/* Content on top */}
  <div className="carousel-caption d-flex flex-column justify-content-center align-items-start text-start h-100">
    <h1 className="text-white fw-bold display-4">Explore India & The World</h1>
    <p className="text-white fs-5">
      Premium stays, curated itineraries, and 24/7 support for a hassle-free journey.
    </p>
    <div className="mt-3">
      <button dtype="button"
  data-bs-toggle="modal"
  data-bs-target="#enquiryModal" className="btn me-2 py-2 px-3  fw-semibold text-light shadow rounded-3 "  style={{
    background: "linear-gradient(rgba(220, 162, 3), hsla(41, 98%, 42%))",
 }}>Enquire Now</button>
      <button dtype="button"
  data-bs-toggle="modal"
  data-bs-target="#enquiryModal" className="btn btn-outline-transparent border border-1 rounded-3 border-secondary fw-semibold text-light py-2 px-3">Book Now</button>
    </div>
  </div>
</div>

  
    {/* Slide 2 */}
<div className="carousel-item video-slide">
      <video className="d-block w-100" autoPlay muted loop>
        <source src={vedio2} type="video/mp4" />
      </video>
      <div className="overlay"></div>
      <div className="carousel-caption d-flex flex-column justify-content-center align-items-start text-start h-100">
        <h1 className="text-white fw-bold display-4">Discover Amazing Destinations</h1>
        <p className="text-white fs-5">Custom itineraries and world-class support for your dream vacation.</p>
        <div className="mt-3">
           <button  dtype="button"
  data-bs-toggle="modal"
  data-bs-target="#enquiryModal" className="btn me-2 py-2 px-3  rounded-3  fw-semibold text-light shadow"  style={{
    background: "linear-gradient(rgba(220, 162, 3), hsla(41, 98%, 42%))",
 }}>Enquire Now</button>
          <button dtype="button"
  data-bs-toggle="modal"
  data-bs-target="#enquiryModal" className="btn btn-outline-transparent  border border-1 rounded-3  border-secondary fw-semibold text-light py-2 px-3">Book Now</button>
        </div>
      </div>
    </div>

  </div>

  {/* Controls */}
    <button
    className="carousel-control-prev"
    type="button"
    data-bs-target="#carouseldekstop"  
    data-bs-slide="prev"
  >
    <span className="carousel-control-prev-icon"></span>
  </button>

  <button
    className="carousel-control-next"
    type="button"
    data-bs-target="#carouseldekstop" 
  >
    <span className="carousel-control-next-icon"></span>
  </button>


{/* mobile viwe */}
<div id="carouselVideo1" className="carousel-items active video-slide d-block d-md-none">
  <video className="d-block w-100" autoPlay muted loop>
    <source src={vedio1} type="video/mp4" />
  </video>

  {/* Overlay */}
  <div className="overlay"></div>

  {/* Content on top */}
  <div className="carousel-caption d-flex flex-column justify-content-center align-items-start text-start h-100">
    <h1 className="text-white fw-bold display-4">Explore India & The World</h1>
    <p className="text-white fs-5">
      Premium stays, curated itineraries, and 24/7 support for a hassle-free journey.
    </p>
    <div className="mt-3">
      <button
        className="btn me-2 py-2 px-3 fw-semibold text-light shadow rounded-3"
        style={{
          background: "linear-gradient(rgba(220, 162, 3), hsla(41, 98%, 42%))",
        }}
      >
        Enquire Now
      </button>

      <button className="btn border border-1 rounded-3 border-secondary fw-semibold text-light py-2 px-3">
        Book Now
      </button>
    </div>
  </div>
</div>
</div>
{/* mobile */}
<div
  id="carouselMobile"
  className="carousel slide d-block d-md-none position-relative h-75"
  data-bs-ride="carousel"
>
  <div className="carousel-inner">

    <div className="carousel-item active video-slide">
      <video className="d-block w-100" autoPlay muted loop>
        <source src={vedio1} type="video/mp4" />
      </video>

      <div className="overlaymobile"></div>

      {/* ✅ CONTENT FIXED */}
      <div className="carousel-caption h-100 d-flex align-items-center top-0 start-0">
        
        <div className="container">
          <div className="row align-items-start">

            {/* LEFT TEXT */}
            <div className="col-12 text-start ">
              <h5 className="text-white fw-bold">
                Explore India & The World
              </h5>
              <p className=" fs-6 mb-0 fw-normal " style={{color:"#CCc"}}>
                Premium stays, seamless travel & 24/7 hassle-free support
              </p>
            </div>

            {/* RIGHT BUTTON */}
           
            <div className="col-12 text-end">
              <button
                className="btn px-3 py-1 fw-semibold text-white rounded-3"
                style={{
                  background: "linear-gradient(to right, orange, rgb(231, 140, 4))",
                  fontSize: "15px",
                 
                }}
              >
                Get Quote in 5 Minuties
              </button>
            </div>
</div>
          </div>
        </div>

      

    </div>

  </div>
</div>
    </>
  );
}
function Section2() {
  return (
    <div className="container-fluid py-5">
      <div className="container">
        <div className="row text-center">
          <div className="col-12">
            <p className="text-primary fw-semibold fs-5">
              Explore Our Packages
            </p>
            <h1 className="text-dark fw-bold">
              Popular Holiday Packages
            </h1>
            <p className="text-secondary fw-normal">
              Handpicked destinations and carefully curated itineraries for your
              perfect vacation
            </p>
          </div>
        </div>
        <div className="d-block d-md-none">
          <Swiper
            spaceBetween={10}
            slidesPerView={1}
            style={{ padding: "0 10px" }}

          >
            <SwiperSlide>
              <Package_card
                image="https://images.unsplash.com/photo-1525625293386-3f8f99389edd"
                country="Singapore"
                title="Singapore 6 Nights 7 Days"
                days="6N / 7D"
                price="45,000"
              />
            </SwiperSlide>
            <SwiperSlide>
              <Package_card
                image="https://images.unsplash.com/photo-1525625293386-3f8f99389edd"
                country="Singapore"
                title="Singapore 6 Nights 7 Days"
                days="6N / 7D"
                price="45,000"
              />
            </SwiperSlide>
            <SwiperSlide>
              <Package_card
                image="https://images.unsplash.com/photo-1525625293386-3f8f99389edd"
                country="Singapore"
                title="Singapore 6 Nights 7 Days"
                days="6N / 7D"
                price="45,000"
              />
            </SwiperSlide>
            <SwiperSlide>
              <Package_card
                image="https://images.unsplash.com/photo-1525625293386-3f8f99389edd"
                country="Singapore"
                title="Singapore 6 Nights 7 Days"
                days="6N / 7D"
                price="45,000"
              />
            </SwiperSlide>
            <SwiperSlide>
              <Package_card
                image="https://images.unsplash.com/photo-1525625293386-3f8f99389edd"
                country="Singapore"
                title="Singapore 6 Nights 7 Days"
                days="6N / 7D"
                price="45,000"
              />
            </SwiperSlide>

            <SwiperSlide>
              <Package_card
                image="https://images.unsplash.com/photo-1525625293386-3f8f99389edd"
                country="Singapore"
                title="Singapore 6 Nights 7 Days"
                days="6N / 7D"
                price="45,000"
              />
            </SwiperSlide>
          </Swiper>
        </div>
        <div className="row py-2 d-none d-md-flex">


          <Package_card
            image="https://images.unsplash.com/photo-1525625293386-3f8f99389edd"
            country="Singapore"
            title="Singapore 6 Nights 7 Days"
            days="6N / 7D"
            price="45,000"
          />
          <Package_card
            image="https://images.unsplash.com/photo-1525625293386-3f8f99389edd"
            country="Singapore"
            title="Singapore 6 Nights 7 Days"
            days="6N / 7D"
            price="45,000"
          />
          <Package_card
            image="https://images.unsplash.com/photo-1525625293386-3f8f99389edd"
            country="Singapore"
            title="Singapore 6 Nights 7 Days"
            days="6N / 7D"
            price="45,000"
          />
          <div className="text-center">
            <button
              type="button"
              className="btn btn-outline-primary rounded-4 px-4 py-3 fw-bold  w-md-50 w-lg-25">
              View All Packages
              <FontAwesomeIcon icon={faArrowRight} className="ms-2" />
            </button>         </div>
        </div>
      </div>
    </div>
  );
}
function Travel() {
  return (
    <div className="container-fluid py-5">
      <div className="container">
        <div className="row text-center">
          <div className="col-12">
            <p className="text-primary fw-semibold fs-5">
              Why Logic Holidays
            </p>
            <h1 className="text-dark fw-bold">
              Why Travel With Us
            </h1>
            <p className="text-secondary fw-normal">
              We're committed to making your travel dreams come true with exceptional service
            </p>
          </div>
        </div>
        <div className="d-block d-md-none">
          <Swiper
            spaceBetween={10}
            slidesPerView={1}
            style={{ padding: "0 10px" }}   >
            <SwiperSlide> <Travel_card icon={faLocationDot} head="Trusted & Reliable" para="10+ years of experience in crafting perfect holidays for thousands of happy travelers." />

            </SwiperSlide>
            <SwiperSlide> <Travel_card icon={faClock} head="Best Price Guarantee" para="We offer competitive pricing without compromising on quality and experiences."
            /></SwiperSlide>
            <SwiperSlide>  <Travel_card icon={faLocationDot} head="Trusted & Reliable" para="10+ years of experience in crafting perfect holidays for thousands of happy travelers."
            /></SwiperSlide>
            <SwiperSlide>   <Travel_card
              icon={faLocationDot} head="Trusted & Reliable" para="10+ years of experience in crafting perfect holidays for thousands of happy travelers."
            /></SwiperSlide>
            <SwiperSlide>    <Travel_card
              icon={faLocationDot} head="Trusted & Reliable" para="10+ years of experience in crafting perfect holidays for thousands of happy travelers."
            /></SwiperSlide>
            <SwiperSlide>  <Travel_card icon={faLocationDot} head="Trusted & Reliable" para="10+ years of experience in crafting perfect holidays for thousands of happy travelers." />
            </SwiperSlide>
          </Swiper>
        </div>
        <div className="row py-3 d-none d-md-flex">
          <Travel_card icon={faLocationDot} head="Trusted & Reliable" para="10+ years of experience in crafting perfect holidays for thousands of happy travelers." />
          <Travel_card icon={faClock} head="Best Price Guarantee" para="We offer competitive pricing without compromising on quality and experiences."
          />
          <Travel_card icon={faLocationDot} head="Trusted & Reliable" para="10+ years of experience in crafting perfect holidays for thousands of happy travelers."
          />
          <Travel_card
            icon={faLocationDot} head="Trusted & Reliable" para="10+ years of experience in crafting perfect holidays for thousands of happy travelers."
          />
          <Travel_card
            icon={faLocationDot} head="Trusted & Reliable" para="10+ years of experience in crafting perfect holidays for thousands of happy travelers."
          />
          <Travel_card icon={faLocationDot} head="Trusted & Reliable" para="10+ years of experience in crafting perfect holidays for thousands of happy travelers." />
        </div>
      </div>

    </div>

  );
}
function Destinations() {
  return (
    <div className="container-fluid py-5">
      <div className="container">

        <div className="row align-items-center">

  <div className="col-md-8 text-center text-md-start">
    <p className="text-primary fw-semibold fs-5 mb-1 text-center text-md-start">
      Go Global
    </p>

    <h1 className="text-dark fw-bold mb-0 text-center text-md-start">
      International Destinations
    </h1>
  </div>

  <div className="col-md-4 text-md-end text-center mt-3 mt-md-0 d-none d-md-block">
    <button className="btn btn-none text-primary fw-semibold fs-5 px-4 py-2">
      View
      <FontAwesomeIcon icon={faArrowRight} className="ms-1" />
    </button>
  </div>

</div>
        <div className="row py-3">
          <div id="carouselExample" className="carousel slide ">
            <div className="carousel-inner">
              <div className="carousel-item active des-carousel">
                <div className="row justify-content-center">
                  
                  <Destinations_card
                    image={Desimage}
                    country="THAILAND"
                    pakages="2 PACKAGES"
                  />
                  <Destinations_card
                    image={Desimage}
                    country="THAILAND"
                    pakages="2 PACKAGES"
                  />
                  <Destinations_card
                    image={Desimage}
                    country="THAILAND"
                    pakages="2 PACKAGES"
                  />
                  <Destinations_card
                    image={Desimage}
                    country="THAILAND"
                    pakages="2 PACKAGES"
                  />

                </div>
              </div>

              {/* ================= SLIDE 2 ================= */}
              <div className="carousel-item des-carousel">
                <div className="row justify-content-center">

                  <Destinations_card image={Desimage} country="THAILAND" pakages="2 PACKAGES" />
                  <Destinations_card image={Desimage} country="THAILAND" pakages="2 PACKAGES" />
                  <Destinations_card image={Desimage} country="THAILAND" pakages="2 PACKAGES" />
                  <Destinations_card image={Desimage} country="THAILAND" pakages="2 PACKAGES" />

                </div>
              </div>

              {/* ================= SLIDE 3 ================= */}
              <div className="carousel-item des-carousel">
                <div className="row justify-content-center">

                  <Destinations_card image={Desimage} country="THAILAND" pakages="2 PACKAGES" />
                  <Destinations_card image={Desimage} country="THAILAND" pakages="2 PACKAGES" />
                  <Destinations_card image={Desimage} country="THAILAND" pakages="2 PACKAGES" />
                  <Destinations_card image={Desimage} country="THAILAND" pakages="2 PACKAGES" />

                </div>
              </div>

            </div>

            {/* ================= CONTROLS ================= */}
            <button
              className="carousel-control-prev "
              type="button"
              data-bs-target="#carouselExample"
              data-bs-slide="prev"
            >
              <span className="carousel-control-prev-icon"></span>
            </button>

            <button
              className="carousel-control-next text-dark"
              type="button"
              data-bs-target="#carouselExample"
              data-bs-slide="next"
            >
              <span className="carousel-control-next-icon"></span>
            </button>

          </div>
        </div>
      </div>
    </div>
  );
}
function Testimonials() {
  return (
    <div
      className="container-fluid py-5"
      style={{ backgroundColor: "#013147" }}
    >
      <div className="container">

        {/* Heading */}
        <div className="text-center text-white mb-5">
          <p className="fs-4 fw-normal" style={{ color: "#ffb700" }}>
            Testimonials
          </p>
          <h1 className="fw-bolder">What Our Travelers Say</h1>
        </div>

        {/* Carousel */}
        <div
          id="carouselExampleIndicators"
          className="carousel slide"
          data-bs-ride="carousel"
        >

          {/* Indicators */}
          <div className="carousel-indicators">
            <button
              type="button"
              data-bs-target="#carouselExampleIndicators"
              data-bs-slide-to="0"
              className="active"
            ></button>
            <button
              type="button"
              data-bs-target="#carouselExampleIndicators"
              data-bs-slide-to="1"
            ></button>
            <button
              type="button"
              data-bs-target="#carouselExampleIndicators"
              data-bs-slide-to="2"
            ></button>
          </div>

          {/* IMPORTANT: Give height to carousel-inner */}
          <div
            className="carousel-inner"
            style={{ minHeight: "0px" }}  // 👈 controls vertical space
          >

            {/* Slide 1 */}
            <div className="carousel-item active h-100">
              <div className="d-flex justify-content-center align-items-center h-100">
                <Testimonials_Card
                  para="Our Kerala trip organized by Logic Holidays was absolutely magical! From the houseboat stay to the spice plantation tour, every detail was perfect. The team was responsive and helpful throughout."
                  img={Testi}
                  name="Vikram Singh"
                  country="Pune"
                  place="Kerala Explorer"
                  icon={
                    <>
                      <FaMapMarkerAlt className="text-warning me-1" />
                      <FaMapMarkerAlt className="text-warning me-1" />
                      <FaMapMarkerAlt className="text-warning me-1" />
                      <FaMapMarkerAlt className="text-warning" />
                    </>
                  }
                />
              </div>
            </div>

            {/* Slide 2 */}
            <div className="carousel-item h-100">
              <div className="d-flex justify-content-center align-items-center h-100">
                <Testimonials_Card
                  para="Our Kerala trip organized by Logic Holidays was absolutely magical! From the houseboat stay to the spice plantation tour, every detail was perfect. The team was responsive and helpful throughout."
                  img={Testi}
                  name="Vikram Singh"
                  country="Pune"
                  place="Kerala Explorer"
                  icon={
                    <>
                      <FaMapMarkerAlt className="text-warning me-1" />
                      <FaMapMarkerAlt className="text-warning me-1" />
                      <FaMapMarkerAlt className="text-warning me-1" />
                      <FaMapMarkerAlt className="text-warning" />
                    </>
                  }
                />
              </div>
            </div>

            {/* Slide 3 */}
            <div className="carousel-item h-100">
              <div className="d-flex justify-content-center align-items-center h-100">
                <Testimonials_Card
                  para="Our Kerala trip organized by Logic Holidays was absolutely magical! From the houseboat stay to the spice plantation tour, every detail was perfect. The team was responsive and helpful throughout."
                  img={Testi}
                  name="Vikram Singh"
                  country="Pune"
                  place="Kerala Explorer"
                  icon={
                    <>
                      <FaMapMarkerAlt className="text-warning me-1" />
                      <FaMapMarkerAlt className="text-warning me-1" />
                      <FaMapMarkerAlt className="text-warning me-1" />
                      <FaMapMarkerAlt className="text-warning" />
                    </>
                  }
                />
              </div>
            </div>

          </div>

          {/* Controls */}
          <button
            className="carousel-control-prev"
            type="button"
            data-bs-target="#carouselExampleIndicators"
            data-bs-slide="prev"
            style={{
              width: "50px",
              height: "50px",
              backgroundColor: "#ffff", // your color
              borderRadius: "50%",         // circle
              border: "none",
              position: "absolute",
              top: "50%",
              transform: " translateY(-50%)",
            }}>
            <span className="carousel-control-prev-icon" style={{ filter: "invert(1)" }}></span>
          </button>

          <button
            className="carousel-control-next"
            type="button"
            data-bs-target="#carouselExampleIndicators"
            data-bs-slide="next"
            style={{
              width: "50px",
              height: "50px",
              backgroundColor: "#ffff", // your color
              borderRadius: "50%",         // circle
              border: "none",
              position: "absolute",
              top: "50%",
              transform: " translateY(-50%)",
            }}>
            <span className="carousel-control-next-icon" style={{ filter: "invert(1)" }} ></span>
          </button>

        </div>
      </div>
    </div>
  );
}
function Journey() {
  return (
    <div
      className="position-relative container text-start my-1 my-md-5 py-1 py-md-4 rounded shadow d-flex flex-column justify-content-center journey-section"
      style={{ backgroundImage: `url(${Jounry})`}}
    >
      {/* Blue Overlay */}
      <div
        className="position-absolute top-0 start-0 w-100 h-100"
        style={{
          backgroundColor: "rgba(1, 49, 71, 0.80)", // 40% blue overlay
          borderRadius: "0.5rem",
          zIndex: 0,
          // mixBlendMode: "overlay" // optional
        }}
      ></div>

      {/* Content */}
      <div style={{ position: "relative", zIndex: "1" }}>
        <h1 className="fw-bold mt-1 mb-2 mb-md-1 text-start display-6 display-md-4">
          Ready to Start Your <br className="d-none d-md-block" />Journey?
        </h1>
          <p className="mb-4 mb-md-3 fw-md-semibold text-strat text-md-start"> 
          Let us help you plan the perfect holiday. Get in touch with our <br className="d-none d-md-block" /> travel experts today and turn your travel dreams into reality.
        </p>
        <div className="d-flex flex-column flex-md-row gap-3 justify-content-start">
          <button dtype="button"
  data-bs-toggle="modal"
  data-bs-target="#enquiryModal" className="btn btn-warning btn-lg p-3w-100 w-md-25 text-light " style={{ backgroundColor: "#f9a937" }}>Get Free Quote</button>
          <button dtype="button"
  data-bs-toggle="modal"
  data-bs-target="#enquiryModal" className="btn btn-outline-light btn-lg d-flex align-items-center justify-content-center justify-content-md-start text-center br-transparency">
  <FontAwesomeIcon icon={faPhone} className="me-2" />
  Call Us Now
</button>
        </div>
      </div>
    </div>
  );
}
export { ScrollVideo, Section2, Travel, Destinations, Testimonials, Journey };
