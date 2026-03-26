import React from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlane } from '@fortawesome/free-solid-svg-icons';
function EnquiryModal() {
const handleSubmit = async (e) => {
  e.preventDefault();

  const data = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    phone: document.getElementById("phone").value,
    destination: document.getElementById("destination").value,
    date: document.getElementById("date").value,
    travelers: document.getElementById("travelers").value,
    message: document.getElementById("message").value,
  };

  try {
    const res = await fetch("http://127.0.0.1/database/enquiry.php", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const result = await res.json();
    alert(result.message);


    document.querySelector("#enquiryModal .btn-close").click();

 
    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("phone").value = "";
    document.getElementById("destination").value = "";
    document.getElementById("date").value = "";
    document.getElementById("travelers").value = "2";
    document.getElementById("message").value = "";

  } catch (error) {
    alert("Something went wrong ❌");
  }
};
    return (
  <div className="modal fade" id="enquiryModal">
  <div className="modal-dialog modal-dialog-centered">
    <div className="modal-content shadow">

      {/* Header */}
      <div className="modal-header text-white  ">
        <div>
          <h3 className="mb-0 fw-semibold fs-4 py-2">Enquire Now</h3>
          <small className="mb-0 fw-semibold fs-6 " style={{color:"#ccc"}}>Fill the form below and we'll get back to you within <br/>24 hours</small>
        </div>
        <button className="btn-close" data-bs-dismiss="modal"></button>
      </div>

      {/* Body */}
    <div className="modal-body">

  <div className="row g-3">

    {/* Name */}
    <div className="col-md-6">
      <input
        id="name"
        type="text"
        className="form-control"
        placeholder="Enter your name"
      />
    </div>

    {/* Email */}
    <div className="col-md-6">
      <input
        id="email"
        type="email"
        className="form-control"
        placeholder="Enter Email Address"
      />
    </div>

    {/* Phone */}
    <div className="col-md-6">
      <label className="form-label">Phone Number *</label>
      <input
        id="phone"
        type="text"
        className="form-control"
        placeholder="+91 98765 43210"
      />
    </div>

    {/* Destination */}
    <div className="col-md-6">
      <label className="form-label">Destination</label>
      <input
        id="destination"
        type="text"
        className="form-control"
        placeholder="Where do you want to go?"
      />
    </div>

    {/* Date */}
    <div className="col-md-6">
      <label className="form-label">Travel Date</label>
      <input
        id="date"
        type="date"
        className="form-control"
      />
    </div>

    {/* Travelers */}
    <div className="col-md-6">
      <label className="form-label">Number of Travelers</label>
      <input
        id="travelers"
        type="number"
        className="form-control"
        defaultValue="2"
      />
    </div>

    {/* Message */}
    <div className="col-12">
      <label className="form-label">Message</label>
      <textarea
        id="message"
        className="form-control"
        rows="3"
        placeholder="Tell us about your dream vacation..."
      ></textarea>
    </div>

  </div>

  {/* Submit Button */}
  <div className="mt-4">
    <button
      type="button"
      onClick={handleSubmit}
      className="btn w-100 text-white fw-bold"
      style={{
        background: "linear-gradient(to right, #ff7a00, #fbb700)",
        borderRadius: "10px",
        padding: "12px"
      }}
    >
      <FontAwesomeIcon icon={faPlane} className="me-2" />
      Submit Enquiry
    </button>
  </div>

</div>

    </div>
  </div>
</div>
  );
}

export default EnquiryModal;