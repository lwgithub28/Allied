import React from "react";
import "./style.css";
import CommonBanner from "../common/comonbanner";
import { LuPhoneCall } from "react-icons/lu";
import { TbMail } from "react-icons/tb";
import { TbBuildingSkyscraper } from "react-icons/tb";
import { LiaFaxSolid } from "react-icons/lia";
const page = () => {
  return (
    <>
      <div id="contact-page">
        {/* BANNER */}
        <CommonBanner
          title="Welcome to Allied Alloy Products"
          description=" At Allied Alloy Products, we innovate where heat meets industry.
                Our thermal systems are designed to power production, reduce
                energy loss, and ensure maximum uptime across the globe."
          breadcrumb={[
            { label: "Home", href: "/" },
            { label: "/" },
            { label: "Contact Us" },
          ]}
        />
        {/* CONTACT US TEXT */}
        <section id="common-banner-text">
          <div className="container">
            <div className="row">
              <h5 className="small-head">Contact Us</h5>
              <h2 className="main-head">
                Get in Touch with Allied Alloy Products
              </h2>
              <p className="textdesc">
                Whether you’re seeking expert guidance, need a custom quote, or
                want to explore our boiler solutions, we’re here to
                help—quickly, clearly, and personally. Our team of engineers and
                product specialists is committed to understanding your unique
                needs and providing tailored support at every step—from first
                contact to post-installation service. No bots. No delays. Just
                reliable people ready to power your next industrial
                breakthrough.
              </p>
            </div>
            <div className="row top">
              <div className="col-lg-3 col-md-6 mobile-space-remove">
                <div className="icon-box">
                  <div className="icon">
                    <LuPhoneCall />
                  </div>
                  <h4>Call support center 24/7</h4>
                  <ul>
                    <li>
                      <a href="tel:+91 1732250670">+91 1732250670</a>
                    </li>
                    <li>
                      <a href="tel:+91 1732251370">+91 1732251370</a>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="col-lg-3 col-md-6 mobile-space-remove">
                <div className="icon-box">
                  <div className="icon">
                    <TbMail />
                  </div>
                  <h4>Email Address</h4>
                  <ul>
                    <li>
                      <a href="mailto:info@alliedalloyproducts.com">
                        info@alliedalloyproducts.com
                      </a>
                    </li>
                    <li>
                      <a href="mailto:aapynr@gmail.com ">aapynr@gmail.com </a>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="col-lg-3 col-md-6 mobile-space-remove">
                <div className="icon-box">
                  <div className="icon">
                    <TbBuildingSkyscraper />
                  </div>
                  <h4>Head Office</h4>
                  <ul>
                    <li>
                      <a
                        href="E-51, Industrial Area, Yamunanagar (Haryana) 135001, India"
                        target="_blank"
                      >
                        E-51, Industrial Area, Yamunanagar (Haryana) 135001,
                        India
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="col-lg-3 col-md-6 mobile-space-remove">
                <div className="icon-box">
                  <div className="icon">
                    <LiaFaxSolid />
                  </div>
                  <h4>fax</h4>
                  <ul>
                    <li>
                      <a href="tel:+91. 1732. 250990 ">+91. 1732. 250990 </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* MAP */}
        <section id="map">
          <div className="container">
            <div className="row">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d6901.431567178268!2d77.26919547770999!3d30.130945299999997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ef9b97b46baed%3A0x1fa4cac739dfcc94!2sAllied%20Alloy%20Products!5e0!3m2!1sen!2sin!4v1756296774593!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0, filter: "grayscale(100%)" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </section>
        {/* CONTACT US */}
        <section id="contact-us">
          <div className="container">
            <div className="row">
              <div className="col-lg-6 col-md-12 left bgimg">
                {/* <Image src={GetInTouch} alt="Get In Touch" /> */}
              </div>
              <div className="col-lg-6 col-md-12 right">
                <div className="contact-box">
                  <h5 className="main-head">
                    Get in Touch <span>With Us</span>
                  </h5>
                  <p className="textdesc">
                    We’re here to guide you through buying or selling every step
                    of the way.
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
                        This site is protected by Google reCAPTCHA and the
                        Google Privacy Policy and Terms of Service apply.
                      </p>
                      <a className="common-btn">
                        <button>Submit</button>
                      </a>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* CREATE IMPACT */}
        <section id="cta">
          <div className="container bgimg">
            <div className="row">
              <h2 className="main-head">
                Let’s Create Impact, Not Just Equipment
              </h2>
              <p className="textdesc">
                We’re not here to sell products. We’re here to solve problems,
                scale businesses, and shape industries.
              </p>
              <a className="common-btn">
                <button>Start Your Project With Us</button>
              </a>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default page;
