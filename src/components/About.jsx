import "../App.css";
import Crafting from "../assets/Crafting.jpg";
import services from "../assets/services.png";
import why from "../assets/why.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMedal, faPlane,faGlobe, faStar, faHeart, faPerson, faLocation ,faShield, faTicketAlt } from "@fortawesome/free-solid-svg-icons";
import { AboutHero, } from "./Package_card";
function HeroSection() {
    return (
        <AboutHero
            button="Since 2012"
            head="About Logic Holidays"
            para="Your trusted travel partner for creating unforgettable
                  memories since 20"
        />
    );

}

function Reviwe() {
  return (
    <div className="container py-4">
      <div className="row g-3">

        {/* Card 1 */}
        <div className="col-6 col-lg-3">
          <div className="card text-center p-3">
            <h3 className="text-primary fw-bolder dsipaly-4">12+</h3>
            <p className="fw-semibold"  style={{color:"#CCc"}}>Years Experience</p>
          </div>
        </div>

        {/* Card 2 */}
        <div className="col-6 col-lg-3">
          <div className="card text-center p-3">
            <h3 className="text-primary fw-bolder dsipaly-4">10K+</h3>
            <p className="fw-semibold" style={{color:"#CCc"}}>Happy Travelers</p>
          </div>
        </div>

        {/* Card 3 */}
        <div className="col-6 col-lg-3">
          <div className="card text-center p-3">
            <h3 className="text-primary fw-bolder dsipaly-4">50+</h3>
            < p className="fw-semibold" style={{color:"#CCc"}}>Destinations</p>
          </div>
        </div>

        {/* Card 4 */}
        <div className="col-6 col-lg-3">
          <div className="card text-center p-3">
            <h3 className="text-primary fw-bolder dsipaly-4">100%</h3>
            <p className="fw-semibold" style={{color:"#CCc"}}>Customised Trips</p>
          </div>
        </div>

      </div>
    </div>
  );
}
function Memories() {
    return (
        <section className="memories py-5">
            <div className="container">

                <div className="row align-items-center">

                    <div className="col-lg-6">
                        <h5 className="fw-bold mb-2" style={{ color: "#fbb700" }}>
                            Who We Are
                        </h5>
                        <h2 className="fw-bold mb-1">Crafting Journeys, </h2>
                        <h2 className="fw-bold mb-3 text-primary">Creating Memories</h2>
                        <p className="text-muted mb-4 fs-bolder">
                            LogicHolidays.com is a new-age travel brand operated by TTL Holidays Pvt. Ltd., a company with over 12 years of experience in the travel and tourism industry.<br />
                            <br />
                            Founded with a passion for meaningful travel, TTL Holidays Pvt. Ltd. began its journey as "The Travellers Lounge"—a name that reflects our core belief: travel should be personal, comfortable, and thoughtfully planned. Over the years, we have successfully served thousands of travellers, helping them explore destinations across India and around the world with confidence and ease.<br />
                            <br />
                            With LogicHolidays.com, we bring a fresh, modern approach to holiday planning. While our experience remains rooted in trust and expertise, our focus is firmly on customised holiday solutions designed around individual preferences, budgets, and travel styles. Whether it's a luxury escape, a family vacation, a romantic honeymoon, or a unique experiential journey, we believe no two holidays should ever be the same.
                        </p>

                        <button 
          dtype="button"
  data-bs-toggle="modal"
  data-bs-target="#enquiryModal" className="btn text-light fw-bold p-3 plan-btn" style={{ backgroundColor: "#fbb700", borderRadius: "10px", maxWidth: "70vw" }}>
                            Plan Your Trip
                        </button>
                    </div>

                    {/* Right Side Image */}
                    <div className="col-lg-6 p-2 position-relative d-none d-md-block" style={{zIndex:"0",}}>
                        <img
                            src={Crafting}
                            alt="travel"
                            className="img-fluid rounded"
                        />
                        <div className="d-flex border badge-card bg-light p-2">
                            <div className="icon-box d-flex align-items-center justify-content-center">
                                <FontAwesomeIcon icon={faMedal} className="award-icon" />
                            </div>
                            <div>
                                <h5 className="text-center py-0 fw-bolder">12+ Years</h5>
                                <p className="text-center text-muted px-2">of Excellence</p>
                            </div>
                        </div>
                    </div>

                </div>

            </div>
        </section>
    );
}

function Services() {
  return (
    <div className="container text-center p-3">
      <div className="row">
        <div className="col-lg-12">
          <h5 className="fw-bold mb-2" style={{ color: "#fbb700" }}>
            Our Services
          </h5>
          <h2 className="fw-bold mb-1 text-dark">What We Do</h2>
         <hr style={{ width: "80px", height: "5px", backgroundColor: "#fbb700", border: "none", margin: "20px auto",borderRadius:"5px",opacity: "1"}} />
        </div>
      </div>
     
  <div className="row  d-flex  align-items-center justify-content-center">
    <div className="col-lg-6 h-50 img-box d-none d-md-block">
      <img src={services} className="service-img" />
    </div>

   <div className="col-lg-6 ">
  <div className="card shadow m-2 w-100 custom-card">
  <div className="card-body d-flex align-items-center">

    <FontAwesomeIcon icon={faGlobe } className="fs-2 text-warning me-3" />

    <p className="card-text mb-0 fw-semibold">
      Tailor-made domestic and international holiday packages
    </p>

  </div>
</div>
   <div className="card shadow m-2 w-100 custom-card">
  <div className="card-body d-flex align-items-center">

    <FontAwesomeIcon icon={faStar} className="fs-2 text-warning me-3" />

    <p className="card-text mb-0 bg-light fw-semibold">
      Luxury and experiential travel
    </p>

  </div>
</div>
    <div className="card shadow m-2 w-100 custom-card">
  <div className="card-body d-flex align-items-center">

    <FontAwesomeIcon icon={faHeart} className="fs-2 text-warning me-3" />

    <p className="card-text mb-0 bg-light fw-semibold ">
      Honeymoon and family vacations
    </p>

  </div>
</div>
   <div className="card shadow m-2 w-100 custom-card">
  <div className="card-body d-flex align-items-center">

    <FontAwesomeIcon icon={faPerson} className="fs-2 text-warning me-3" />

    <p className="card-text mb-0 bg-light fw-semibold">
      Group tours and special interest travel
    </p>

  </div>
</div>
  <div className="card shadow m-2 w-100 custom-card">
  <div className="card-body d-flex align-items-center">

    <FontAwesomeIcon icon={faLocation} className="fs-2 text-warning me-3" />

    <p className="card-text mb-0 bg-light fw-semibold">
      End-to-end travel planning with expert support
    </p>

  </div>
</div>
</div>
 </div>
</div>
   
  );
}

function Strengths() {
  return (
    <div className="container text-center py-5">
      
      {/* Heading */}
      <div className="row">
        <div className="col-lg-12">
          <h5 className="fw-bold mb-2" style={{ color: "#fbb700" }}>
            Our Strengths
          </h5>

          <h2 className="fw-bold mb-1 text-dark">Why Choose Us</h2>

          <p className="fw-normal mb-1 text-muted">
            At Logic Holidays,we specialise in delivering exceptional
            <br className="d-none d-md-block" /> travel experiences
          </p>

          <hr
            style={{
              width: "90px",
              height: "5px",
              backgroundColor: "#fbb700",
              border: "none",
              margin: "20px auto",
              borderRadius: "5px",
              opacity: "1"
            }}
          />
        </div>
      </div>

      {/* Content */}
      <div className="row align-items-center justify-content-center">

        {/* LEFT SIDE CARDS */}
        <div className="col-lg-6">
    <div className="row g-3">

      <div className="col-lg-4 col-md-6 col-6 d-flex">
        <div className="card shadow Strengths-card h-100 w-100">
          <div className="card-body d-flex align-items-center p-3">
            <FontAwesomeIcon icon={faMedal} className="fs-2 text-warning me-3"/>
            <p className="card-text text-start  mb-0">
              12+ years of industry experience
            </p>
          </div>
        </div>
      </div>

     <div className="col-lg-4 col-md-6 col-6 d-flex">
        <div className="card shadow Strengths-card h-100 w-100">
        <div className="card-body d-flex align-items-center p-3">
            <FontAwesomeIcon icon={faShield} className="fs-2 text-warning me-3"/>
            <p className="card-text text-start  mb-0">
              Trusted parent company: TTL Holidays Pvt. Ltd.
            </p>
          </div>
        </div>
      </div>

      <div className="col-lg-4 col-md-6 col-6 d-flex">
        <div className="card shadow Strengths-card h-100 w-100">
          <div className="card-body d-flex align-items-center p-3">
            <FontAwesomeIcon icon={faPlane} className="fs-2 text-warning me-3"/>
            <p className="card-text text-start  mb-0">
              100% customised travel solutions
            </p>
          </div>
        </div>
      </div>

      <div className="col-lg-4 col-md-6 col-6 d-flex">
        <div className="card shadow Strengths-card h-100 w-100">
          <div className="card-body d-flex align-items-center p-3">
            <FontAwesomeIcon icon={faTicketAlt} className="fs-2 text-warning me-3"/>
            <p className="card-text text-start  mb-0">
              IATA certified
            </p>
          </div>
        </div>
      </div>

      <div className="col-lg-4 col-md-6 col-6 d-flex">
        <div className="card shadow Strengths-card h-100 w-100">
          <div className="card-body d-flex align-items-center p-3">
            <FontAwesomeIcon icon={faMedal} className="fs-2 text-warning me-3"/>
            <p className="card-text text-start  mb-0">
              Expert destination knowledge
            </p>
          </div>
        </div>
      </div>

      <div className="col-lg-4 col-md-6 col-6 d-flex">
        <div className="card shadow Strengths-card h-100 w-100">
          <div className="card-body d-flex align-items-center p-3">
            <FontAwesomeIcon icon={faHeart} className="fs-2 text-warning me-3"/>
            <p className="card-text text-start mb-0">
              Reliable support before, during, and after travel
            </p>
          </div>
        </div>
      </div>

    </div>
  </div>

        {/* RIGHT SIDE IMAGE */}
        <div className="col-lg-6 img-box p-0 d-none d-md-block">
          <img src={why} className="service-img img-fluid" alt="why choose us"/>
        </div>

      </div>
    </div>
  );
}
function Joyfully() {
  return (
    <div
      className="col-lg-12 col-md-6 position-relative"
      style={{ background: "linear-gradient(to right, hsl(276, 52%, 57%), #240250)" }}
    >

      {/* Circle 1 */}
      <div
        className="fw-bold text-white border rounded-circle d-flex align-items-center justify-content-center"
        style={{
          width: "130px",
          height: "130px",
          position: "absolute",
          top: "40px",
          left: "30px",
         borderColor: "#ccc",
        opacity: "0.3"
        }}
      >
      
      </div>

      {/* Circle 2 */}
      <div
        className="fw-bold text-white border  rounded-circle d-flex align-items-center justify-content-center"
        style={{
          width: "240px",
          height: "260px",
          position: "absolute",
          top: "40px",
          right: "850px",
          borderColor: "#ccc",
        opacity: "0.3"
        }}
      >
     </div>

      {/* Circle 3 */}
      <div
        className="fw-bold text-white border rounded-circle d-flex align-items-center justify-content-center"
        style={{
          width: "200px",
          height: "220px",
          position: "absolute",
          top: "80px",
          right: "20px",
         borderColor: "#ccc",
        opacity: "0.3"
        }}
      >
    
      </div>

      {/* Content */}
      <div className="row d-flex align-items-center justify-content-center text-center py-5 position-relative">
        <h1 className="fw-bold text-light">Your Journey. Your Way.</h1>

        <p className="fw-semibold fs-semibold m-3" style={{ color: "#ccc" }}>
          At LogicHolidays.com, we don't sell packages we design journeys that
          <br className="d-none d-md-block" />
          reflect your logic of travel.
        </p>

        <h5 className="fw-bold mx-3" style={{ color: "#fbb700" }}>
          Logically planned. Perfectly executed.
        </h5>

       <button dtype="button"
  data-bs-toggle="modal"
  data-bs-target="#enquiryModal"
  className="btn text-light fw-bold py-3 plan-btn m-3 "
  style={{
    backgroundColor: "#fbb700",
    borderRadius: "10px",
    width: "75%", 
    maxWidth: "250px"
  }}
>
  Start Planning Today
</button>
      </div>
    </div>
  );
}
export { HeroSection, Reviwe, Memories,Services,Strengths,Joyfully};