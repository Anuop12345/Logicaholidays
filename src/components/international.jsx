import "../App.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSearch, faFilter, faIndianRupeeSign, faClockFour, faTags,faGlobe } from "@fortawesome/free-solid-svg-icons";
import holidays from "../assets/holidays.jpg";
import {Holiday_card} from"./Package_card";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
function InternationalMain(){
  return (
    <div className="container-fluid p-0">

      {/* Full-width background section */}
      <div
        className="d-flex align-items-center text-white"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.5),rgba(0,0,0,0.5)),url(${holidays})`, backgroundSize: "cover", backgroundPosition: "center", height: "400px", width: "100%"
        }}>
        <div className="container">
          <div className="row">
            <div className="col-12 text-start">
              <h1 className="fw-bolder text-light display-3">International Holidays</h1>
              <p className="fw-bolder fs-6 " style={{ color: "#ccc" }}>Explore International Holidays with seamless planning and<br />24/7 support.</p>
            </div>
          </div>
        </div>
      </div>
       <div className="container">
      <div className="col-lg-12 d-flex align-items-center justify-content-between my-5">
        <div className="input-group flex-wrap custom-search Holiday_input">
  <span className="input-group-text">
    <FontAwesomeIcon icon={faSearch} className="me-2" />
  </span>

  <input
    type="text"
    className="form-control"
    placeholder="Search Packages"
  />
</div>
        <div className=" d-none d-md-inline-block" style={{ marginRight: "60px" }}>
          <p className="fw-bolder fs-6" > <span>14</span> <span className="text-muted">pakages</span></p>
        </div>
      </div>
      
    </div>
    <hr />
    </div>
  );
}
function PackagesSection() {
  return (
    <div className="container py-5">
      <div className="row">
        
        {/* LEFT SIDE */}
        <div className="col-lg-3">

          <div
            className="bg-primary p-3 rounded-4 mb-2"
            style={{ background: "linear-gradient(to right, #2196f3, #0d47a1)" }}
          >
            <h4 className="fw-semibold text-light">
              <FontAwesomeIcon icon={faFilter} className="me-2" />
              Refine Results
            </h4>
            <p className="text-light fs-6">Find your perfect package</p>
          </div>

          <div  className="text-white p-0 rounded-3 mt-3 shadow mb-3">
            <div className="accordion" id="accordionPanelsStayOpenExample">

              {/* PRICE */}
              <div className="accordion-item">
                <h2 className="accordion-header">
                  <button
                    className="accordion-button d-flex align-items-center"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#panelsStayOpen-collapseOne"
                  >
                    <FontAwesomeIcon
                      icon={faIndianRupeeSign}
                      style={{
                        color: "rgb(0, 87, 158)",
                        backgroundColor: "#e6f0ff",
                        padding: "8px",
                        borderRadius: "50%",
                        marginRight: "10px",
                      }}
                    />
                    <span className="text-dark fw-bold">Price Range</span>
                  </button>
                </h2>

                <div
                  id="panelsStayOpen-collapseOne"
                  className="accordion-collapse collapse show"
                >
                  <div className="accordion-body">
                    <div className="p-3 bg-white rounded-5 shadow d-flex flex-column gap-2">

                      {["35k - ₹50k", "50k - ₹70k", "70k - ₹80k", "90k - ₹1L"].map((item, i) => (
                        <div key={i} className="d-flex justify-content-between align-items-center">
                          <div className="d-flex align-items-center">
                            <input
                              type="radio"
                              name="price"
                              className="form-check-input me-2"
                              style={{ width: "25px", height: "25px" }}
                            />
                            <span>{item}</span>
                          </div>
                          <span className="badge text-muted">{4}</span>
                        </div>
                      ))}

                    </div>
                  </div>
                </div>
              </div>

              {/* COUNTRY */}
              <div className="accordion-item">
                <h2 className="accordion-header">
                  <button
                    className="accordion-button collapsed"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#panelsStayOpen-collapseTwo"
                  >
                    <FontAwesomeIcon
                      icon={faGlobe}
                      style={{
                        color: "rgb(0, 87, 158)",
                        backgroundColor: "#e6f0ff",
                        padding: "8px",
                        borderRadius: "50%",
                        marginRight: "10px",
                      }}
                    />
                    <span className="text-dark fw-bold">Country</span>
                  </button>
                </h2>

                <div
                  id="panelsStayOpen-collapseTwo"
                  className="accordion-collapse collapse"
                >
                  <div className="accordion-body">
                    <div className="p-3 bg-white rounded-4 shadow d-flex flex-column gap-3">

                      {["Bali", "Hongkong", "Vietnam", "Singapore", "Maldives", "Dubai"].map((item, i) => (
                        <div key={i} className="d-flex justify-content-between align-items-center">
                          <div className="d-flex align-items-center">
                            <input type="radio" className="form-check-input me-2" />
                            <span>{item}</span>
                          </div>
                          <span className="badge text-muted">4</span>
                        </div>
                      ))}

                    </div>
                  </div>
                </div>
              </div>

              {/* PACKAGE TYPE */}
              <div className="accordion-item">
                <h2 className="accordion-header">
                  <button
                    className="accordion-button collapsed"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#panelsStayOpen-collapseThree"
                  >
                    <FontAwesomeIcon
                      icon={faTags}
                      style={{
                        color: "rgb(0, 87, 158)",
                        backgroundColor: "#e6f0ff",
                        padding: "8px",
                        borderRadius: "50%",
                        marginRight: "10px",
                      }}
                    />
                    <span className="text-dark fw-bold">Package Type</span>
                  </button>
                </h2>

                <div
                  id="panelsStayOpen-collapseThree"
                  className="accordion-collapse collapse"
                >
                  <div className="accordion-body">
                    <div className="p-3 bg-white rounded-4 shadow d-flex flex-column gap-3">

                      {["International Holidays", "Domestic Holidays", "Popular Holidays"].map((item, i) => (
                        <div key={i} className="d-flex justify-content-between align-items-center">
                          <div className="d-flex align-items-center">
                            <input type="radio" className="form-check-input me-2" />
                            <span>{item}</span>
                          </div>
                          <span className="badge text-muted">4</span>
                        </div>
                      ))}

                    </div>
                  </div>
                </div>
              </div>

              {/* DURATION */}
              <div className="accordion-item">
                <h2 className="accordion-header">
                  <button
                    className="accordion-button collapsed"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#collapseFour"
                  >
                    <FontAwesomeIcon
                      icon={faClockFour}
                      style={{
                        color: "rgb(0, 87, 158)",
                        backgroundColor: "#e6f0ff",
                        padding: "8px",
                        borderRadius: "50%",
                        marginRight: "10px",
                      }}
                    />
                    <span className="text-dark fw-bold">Duration</span>
                  </button>
                </h2>

                <div id="collapseFour" className="accordion-collapse collapse">
                  <div className="accordion-body">
                    <div className="p-3 bg-white rounded-4 shadow d-flex flex-column gap-3">

                      {["4 Nights 5 Days", "5 Nights 6 Days", "6 Nights 7 Days", "7 Nights 8 Days"].map((item, i) => (
                        <div key={i} className="d-flex justify-content-between align-items-center">
                          <div className="d-flex align-items-center">
                            <input type="radio" className="form-check-input me-2" />
                            <span>{item}</span>
                          </div>
                          <span className="badge text-muted">2</span>
                        </div>
                      ))}

                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
 
 <div className="col-lg-9">

  {/* slider */}
  <div className="d-block d-md-none">
 <Swiper
    spaceBetween={12}           
    slidesPerView={1.0}            
    centeredSlides={true}         
    style={{ padding: "0 5px 25px" }} 
  >

    {/* Slide 1 */}
    <SwiperSlide>
      <Holiday_card
        head="Singapore 6 Nights 7 Days"
        image={holidays}
        rating="4.8"
        location="Singapore"
        Duration="6N / 7D"
        price="45,000"
        title="Singapore"
      />
    </SwiperSlide>

    {/* Slide 2 */}
    <SwiperSlide>
      <Holiday_card
        head="Singapore 6 Nights 7 Days"
        image={holidays}
        rating="4.8"
        location="Singapore"
        Duration="6N / 7D"
        price="45,000"
        title="Singapore"
      />
    </SwiperSlide>
   <SwiperSlide>
      <Holiday_card
        head="Singapore 6 Nights 7 Days"
        image={holidays}
        rating="4.8"
        location="Singapore"
        Duration="6N / 7D"
        price="45,000"
        title="Singapore"
      /></SwiperSlide>
        <SwiperSlide>
      <Holiday_card
        head="Singapore 6 Nights 7 Days"
        image={holidays}
        rating="4.8"
        location="Singapore"
        Duration="6N / 7D"
        price="45,000"
        title="Singapore"
      /></SwiperSlide>
        <SwiperSlide>
      <Holiday_card
        head="Singapore 6 Nights 7 Days"
        image={holidays}
        rating="4.8"
        location="Singapore"
        Duration="6N / 7D"
        price="45,000"
        title="Singapore"
      /></SwiperSlide>
      
    {/* Repeat same for other slides */}

  </Swiper>
</div>
          <div className="row g-4 d-none d-md-flex" >

            <Holiday_card
              head="Singapore 6 Nights 7 Days"
              image={holidays}
              rating="4.8"
              location="Singapore"
              Duration="6N / 7D"
              price="45,000"
               titile="Singapore"s
            />

            <Holiday_card
       head="Singapore 6 Nights 7 Days"
              image={holidays}
              rating="4.8"
              location="Singapore"
              Duration="6N / 7D"
              price="45,000"
               titile="Singapore"
              
            />

            <Holiday_card
              head="Singapore 6 Nights 7 Days"
              image={holidays}
              rating="4.8"
              location="Singapore"
              Duration="6N / 7D"
              price="45,000"
              titile="Singapore"
            />
  <Holiday_card
              head="Singapore 6 Nights 7 Days"
              image={holidays}
              rating="4.8"
              location="Singapore"
              Duration="6N / 7D"
              price="45,000"
               titile="Singapore"s
            />

            <Holiday_card
       head="Singapore 6 Nights 7 Days"
              image={holidays}
              rating="4.8"
              location="Singapore"
              Duration="6N / 7D"
              price="45,000"
               titile="Singapore"
              
            />

            <Holiday_card
              head="Singapore 6 Nights 7 Days"
              image={holidays}
              rating="4.8"
              location="Singapore"
              Duration="6N / 7D"
              price="45,000"
              titile="Singapore"
            />
  <Holiday_card
              head="Singapore 6 Nights 7 Days"
              image={holidays}
              rating="4.8"
              location="Singapore"
              Duration="6N / 7D"
              price="45,000"
               titile="Singapore"s
            />

            <Holiday_card
       head="Singapore 6 Nights 7 Days"
              image={holidays}
              rating="4.8"
              location="Singapore"
              Duration="6N / 7D"
              price="45,000"
               titile="Singapore"
              
            />

            <Holiday_card
              head="Singapore 6 Nights 7 Days"
              image={holidays}
              rating="4.8"
              location="Singapore"
              Duration="6N / 7D"
              price="45,000"
              titile="Singapore"
            />

          </div>
        </div>

      </div>
    </div>
  );
}

export { InternationalMain, PackagesSection };