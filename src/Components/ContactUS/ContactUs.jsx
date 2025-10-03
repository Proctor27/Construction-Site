import React from "react";

const ContactUs = () => {
  return (
    <section className="contact-section">
      <div className="contact-container">
        <div className="contact-header">
          <span className="contact-label"></span>
          <h2>Contact Us</h2>
          <p>
            Our dedicated experts are here to help you with any of your
            questions. Contact us by filling out the form below and we will be
            in touch shortly.
          </p>
        </div>

        <div className="contact-grid">
          {/* Contact Info */}
          <div className="contact-info">
            <div className="contact-card">
              <h3>Call Us</h3>
              <div>
                <a href="#">(888-000-0000)</a>
              </div>
              <div>
                <a href="#">(222-123-12345)</a>
              </div>

              <h3 className="mt">You can write us</h3>
              <div>
                <a href="#">example@example.com</a>
              </div>
              <div>
                <a href="#">info@example.com</a>
              </div>

              <h3 className="mt">Address</h3>
              <div>
                B-18X, Rajaji Puram <br />
                Lucknow, Uttar Pradesh, 226017 <br />
                0522400XXXX
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="contact-form">
            <div className="form-card">
              <form>
                <div className="form-row">
                  <div className="form-group">
                    <label>Name</label>
                    <input type="text" name="name" placeholder="Enter Name" />
                  </div>
                  <div className="form-group">
                    <label>Email</label>
                    <input
                      type="email"
                      name="email"
                      placeholder="Enter Email"
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Phone</label>
                    <input type="text" name="phone" placeholder="Phone No." />
                  </div>
                  <div className="form-group">
                    <label>Subject</label>
                    <input type="text" name="subject" placeholder="Subject" />
                  </div>
                </div>

                <div className="form-group full">
                  <label>Message</label>
                  <textarea
                    name="message"
                    rows="5"
                    placeholder="Message"
                  ></textarea>
                </div>

                <button type="submit" className="submit-btn">
                  Submit
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactUs;
