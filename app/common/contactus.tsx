"use client";
import "./style.css";
import { LuPhoneCall } from "react-icons/lu";
import { LuMailOpen } from "react-icons/lu";
import { PiBuildingsBold } from "react-icons/pi";
import { LiaFaxSolid } from "react-icons/lia";
const contactus = () => {
  return (
    <>
      <section id="contact-us">
        <div className="container">
          <div className="row">
            <div className="col-lg-6 col-md-12 left mobile-space-remove tablet-space-remove">
              <h5 className="small-head">Contact Us</h5>
              <h2 className="main-head">
                Let’s Talk Boilers.<br></br> Get in Touch Today.
              </h2>
              <p className="textdesc">
                Have a question? Need a quote? Our team is here to help.
              </p>
              <div className="icon-box">
                <div className="icon-outer">
                  <div className="icon">
                    <LuPhoneCall />
                  </div>
                </div>
                <div className="content">
                  <h5>Call support center 24/7</h5>
                  <p>
                    <a href="tel:+91 1732250670">+91 1732250670</a>,
                    <a href="">251370</a>
                  </p>
                </div>
              </div>
              <div className="icon-box">
                <div className="icon-outer">
                  <div className="icon">
                    <LuMailOpen />
                  </div>
                </div>
                <div className="content">
                  <h5>Email Address</h5>
                  <p>
                    <a href="mailto:info@alliedalloyproducts.com ">
                      info@alliedalloyproducts.com{" "}
                    </a>
                    /<a href="mailto: aapynr@gmail.com"> aapynr@gmail.com</a>
                  </p>
                </div>
              </div>
              <div className="icon-box">
                <div className="icon-outer">
                  <div className="icon head-office">
                    <PiBuildingsBold />
                  </div>
                </div>
                <div className="content">
                  <h5>Head Office</h5>
                  <p>
                    <a
                      href="https://maps.app.goo.gl/awGgL6W8GXxSFfYp6"
                      target="_blank"
                    >
                      E-51, Industrial Area, Yamunanagar (Haryana) – 135001,
                      India
                    </a>
                  </p>
                </div>
              </div>
              <div className="icon-box">
                <div className="icon-outer">
                  <div className="icon fax">
                    <LiaFaxSolid />
                  </div>
                </div>
                <div className="content">
                  <h5>fax</h5>
                  <p>
                    <a href="tel:+91. 1732. 250990 ">+91. 1732. 250990</a>
                  </p>
                </div>
              </div>
            </div>
            <div className="col-lg-6 col-md-12 right mobile-space-remove tablet-space-remove">
              <h5 className="main-head">
                Get in Touch <span>With Us</span>
              </h5>
              <p className="textdesc">
                We’re here to guide you through buying or selling every step of
                the way.
              </p>
              <form>
                <input type="text" placeholder="Full Name"></input>
                <input type="mail" placeholder="Email Address"></input>
                <input type="tel" placeholder="Phone No."></input>
                <select>
                  <option value="service-required">Service Required</option>
                  <option value="service-required">Service Required</option>
                  <option value="service-required">Service Required</option>
                  <option value="service-required">Service Required</option>
                </select>
                <textarea placeholder="Leave Us a Message"></textarea>
                <div className="copyright">
                  <p className="textdesc">
                    This site is protected by Google reCAPTCHA and the Google
                    Privacy Policy and Terms of Service apply.
                  </p>
                  <a className="common-btn">
                    <button>Submit</button>
                  </a>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default contactus;
