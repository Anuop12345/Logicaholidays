import "../App.css";
import mainc from "../assets/mainc.jpg";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLocationDot, faPhone, faEnvelope, faClock ,faPaperPlane } from '@fortawesome/free-solid-svg-icons';
function Main() {
  return (
    <div
      className="container-fluid d-flex align-items-center justify-content-center"
      style={{
              backgroundImage: `linear-gradient(rgba(8,45,60,0.8), rgba(8,45,60,0.6)), url(${mainc})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              minHeight: "55vh"
            }}>
      <div className="d-flex flex-column justify-content-center text-white">
        <div>
          <h1 className="fw-bold display-5 text-light">Contact Us</h1>
          <p className="fw-md-semibold fw-normal fs-4 fs-md-5  text-light">Get in touch with our travel experts. We're here to help you plan your <br className="d-none d-md-block" />perfect vacation.</p>
        </div>
      </div>
    </div>
  );
}
function Touch() {
const handleContactSubmit = async (e) => {
  e.preventDefault(); // ❌ Prevent page reload

  const data = {
    name: document.getElementById("c_name").value,
    email: document.getElementById("c_email").value,
    phone: document.getElementById("c_phone").value,
    subject: document.getElementById("c_subject").value,
    message: document.getElementById("c_message").value,
  };

  try {
    const res = await fetch("http://127.0.0.1/database/contact.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    const result = await res.json();
    alert(result.message);

    // clear form
    ["c_name","c_email","c_phone","c_subject","c_message"].forEach(id => {
      document.getElementById(id).value = "";
    });

  } catch (error) {
    alert("Error ❌");
  }
};
  
  return (
    <div className="container  my-4">
      <div className="row align-items-center">
        <div className="col-lg-6 col-12">
          <h5 className="text-start text-primary fs-semibold fw-semibold"> Get in Touch </h5>
          <h1 className="text-start text-dark fs-bolder fw-bold" >We'd Love to Hear From You</h1>
          <p className="text-start text-muted fs-semibold fw-normal">Whether you're planning your dream vacation or have questions about <br />our services, our team is ready to assist you every step of the way.</p>
          <div className="flex-column align-items-center text-start gap-2 mt-4">
            <div className="d-flex align-items-start gap-3 my-3">
              <FontAwesomeIcon
                icon={faLocationDot}
                style={{ color: "hsl(255, 72%, 57%)", backgroundColor: "#e4dbff", fontSize: "24px", padding: "10px", borderRadius: "10px" }}
              />
              <div>
                <h3 className="mb-1 fw-semibold">Visit Us</h3>
                <h6 className="mb-1 fw-bold" style={{ color: "hsla(0, 12%, 60%, 0.87)" }}>TTL Holidays (The Travellers Lounge) </h6>
                <p className="text-start text-muted fs-6">
                  SCF 3, Radio Colony, New Jawahar Nagar, Jawahar Nagar, Jalandhar, Punjab 144001
                </p>
                <hr />
                <h6 className="mb-1 fw-semibold" style={{ color: "hsla(0, 12%, 60%, 0.87)" }}>Branch Office</h6>
                <p className="text-start text-muted fs-6">
                  SCO-305, Green Lotus Saksham Commercial Zirakpur, SAS Nagar, Punjab 140603
                </p>
              </div>
            </div>

            <div className="d-flex align-items-start gap-3 my-3">
              <FontAwesomeIcon
                icon={faPhone}
                style={{ color: "hsl(255, 72%, 57%)", backgroundColor: "#e4dbff", fontSize: "24px", padding: "10px", borderRadius: "10px" }}
              />
              <div>
                <h3 className="mb-1 fw-semibold">Call Us </h3>
                <p className="mb-0 text-muted  fs-6">
                  +91 9056244405
                </p>
              </div>
            </div>
            <div className="d-flex align-items-start gap-3 my-3 ">
              <FontAwesomeIcon
                icon={faEnvelope}
                style={{ color: "hsl(255, 72%, 57%)", backgroundColor: "#e4dbff", fontSize: "24px", padding: "10px", borderRadius: "10px" }}
              />
              <div>
                <h3 className="mb-1 fw-semibold">Email Us </h3>
                <p className="mb-0 text-muted  fs-6">
                  info@logicholidays.com<br />
                  bookings@logicholidays.com
                </p>
              </div>
            </div>
            <div className="d-flex align-items-start gap-3 my-3">
              <FontAwesomeIcon
                icon={faClock}
                style={{ color: "hsl(255, 72%, 57%)", backgroundColor: "#e4dbff", fontSize: "24px", padding: "10px", borderRadius: "10px" }}
              />
              <div>
                <h3 className="mb-1 fw-bold">Working Hours</h3>
                <p className="mb-0 text-muted  fs-6">
                  Monday - Saturday: 9:00 AM - 7:00 PM<br />
                  Sunday: 10:00 AM - 4:00 PM
                </p>
              </div>
            </div>


          </div>
        </div>
        
        
        <div className="col-lg-6 col-12">
          <div className="card shadow p-4 border-0"   style={{ maxWidth: "700px", minHeight: "700px" }}
>
            <h3 className="fw-bold my-4">Send Us a Message</h3>
           <form onSubmit={handleContactSubmit}>
  <div className="row g-3">

    <div className="col-md-6 h-100 w-50">
      <label className="form-label fw-semibold">Full Name *</label>
      <input
      id="c_name" 
        type="text"
        className="form-control text-muted rounded-3 p-2"
        placeholder="Jhone Deo"
      />
    </div>

    <div className="col-md-6 h-100 w-50">
      <label className="form-label fw-semibold">Email Address *</label>
      <input
      id="c_email" 
        type="email"
        className="form-control text-muted rounded-3 p-2"
        placeholder="name@gmail.com"
      />
    </div>

    <div className="col-md-6 h-100 w-50">
      <label className="form-label fw-semibold">Phone Number</label>
      <input
       id="c_phone" 
        type="text"
        className="form-control text-muted rounded-3 p-2" 
        placeholder="+91 0628479620"
      />
    </div>

    <div className="col-md-6 h-100 w-50">
      <label className="form-label fw-semibold">Subject *</label>
      <input
       id="c_subject"
     
        type="text"
        className="form-control text-muted rounded-3 p-2"
        placeholder="Trip Enqueriy"
      />
    </div>

    <div className="col-12">
      <label className="form-label fw-semibold ">Message *</label>
      <textarea
       id="c_message"
        className="form-control text-muted rounded-3 p-2"
        rows="4"
        placeholder="Tell us how can i help you"
      ></textarea>
    </div>

    <div className="col-12 my-4">
      <button 
       type="submit" className="btn  w-100 p-3 rounded-4 fw-bold text-light" style={{  background: "linear-gradient(to right, #feb318, #f68221)"}}>
         
         <FontAwesomeIcon icon={faPaperPlane} className="me-2 fw-semibold text-light " />Send Message
      </button>
    </div>

  </div>
</form>
          </div>
        </div>
      </div>
    </div>
  );
}
function MapSection() {
  return (
    <div className="container-fluid ">
      <div className="row">

        <div className="col-lg-12">
          <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d8290.733167045848!2d76.85344141690597!3d30.5959146333519!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390f956082e69c65%3A0x89386b715f692246!2sAshiana%20Colony%2C%20Dera%20Bassi%2C%20Punjab!5e1!3m2!1sen!2sin!4v1773400319846!5m2!1sen!2sin"
          width="100%"
          height="450"
          style={{ border: "0", borderRadius: "10px" }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
</div>
      </div>
    </div>
  );
}

     
export { Main, Touch,MapSection};