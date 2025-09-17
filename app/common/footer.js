import React from "react";
import Image from "next/image";
import Link from "next/link";
import { FaChevronRight } from "react-icons/fa";
import { IoMdArrowDropright } from "react-icons/io";
import { LuPhoneCall } from "react-icons/lu";
import { MdOutlineEmail } from "react-icons/md";
import { PiBuildings } from "react-icons/pi";
import logo from "../assests/Logo Container.webp";

const footer = () => {
  return (
    <>
      <footer id="footer">
        <div className="container">
          <div className="row">
            <div className="col-lg-4 col-md-12 tablet-space-remove logo-section">
              <Link href="/">
                <Image src={logo} alt="Picture of the author" />
              </Link>
              <p className="textdesc">
                Allied Alloy Products is a trusted manufacturer of
                high-performance industrial steam and hot water boilers. Known
                for precision engineering, safety, and efficiency, we serve
                critical industries with custom thermal solutions that stand the
                test of time.
              </p>
            </div>
            <div className="col-lg-2 col-md-4 links">
              <h3>Quick Links</h3>
              <ul className="menu">
                <li className="active">
                  <Link href="/">
                    <IoMdArrowDropright /> Home
                  </Link>
                </li>
                <li>
                  <Link href="/about-us">
                    <IoMdArrowDropright /> About Us
                  </Link>
                </li>
                <li>
                  <Link href="/clients">
                    <IoMdArrowDropright /> Clients
                  </Link>
                </li>
                <li>
                  <Link href="/resources">
                    <IoMdArrowDropright /> Resources
                  </Link>
                </li>
                <li>
                  <Link href="/gallery">
                    <IoMdArrowDropright /> Gallery
                  </Link>
                </li>
                <li>
                  <Link href="/products">
                    <IoMdArrowDropright /> Products
                  </Link>
                </li>
                <li>
                  <Link href="/industries">
                    <IoMdArrowDropright /> Industries We Serve
                  </Link>
                </li>

                <li>
                  <Link href="/contact-us">
                    <IoMdArrowDropright /> Contact Us
                  </Link>
                </li>
              </ul>
            </div>
            <div className="col-lg-3 col-md-4 links">
              <h3>Services</h3>
              <ul className="menu">
                <li className="active">Custom Built Boilers</li>
                <li>Spares For Generators & Steam User’s Equipment</li>
                <li>Up-Gradation of Boilers</li>
                <li>Pipelines and Special</li>
                <li>Repair, Reclamation & Recalibration</li>
                <li>Heat Exchanger</li>
                <li>Autoclaves</li>
              </ul>
            </div>
            <div className="col-lg-3 col-md-4 links">
              <h3>Stay Connected</h3>
              <div className="contact-info">
                {/* Phone */}
                <div className="contact-item">
                  <LuPhoneCall className="icon" />
                  <p className="phone-no">
                    <a href="tel:+91 1732250670">+91 1732250670</a>,
                    <a href="tel:251370">251370</a>{" "}
                  </p>
                </div>

                {/* Email */}
                <div className="contact-item">
                  <MdOutlineEmail className="icon" />
                  <div className="email-list">
                    <a href="mailto:info@alliedalloyproducts.com">
                      info@alliedalloyproducts.com
                    </a>
                    <a href="mailto:aapynr@gmail.com">aapynr@gmail.com</a>
                  </div>
                </div>

                {/* Address */}
                <div className="contact-item">
                  <PiBuildings className="icon" />
                  <p>
                    <a
                      href="https://maps.app.goo.gl/UNW3iEZjAaeoxk5A8"
                      target="_blank"
                    >
                      E-51, Industrial Area, Yamunanagar <br />
                      (Haryana) – 135001, India
                    </a>
                  </p>
                </div>

                {/* Fax */}
                <div className="contact-item">
                  <LuPhoneCall className="icon" />
                  <p>
                    <a href="+91 1732 250990">+91 1732 250990</a>
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="row top-border">
            <div className="col-lg-6 col-md-12 p-0">
              <p className="textdesc">
                Allied Alloy Products © 2025. All rights reserved.
              </p>
            </div>
            <div className="col-lg-6 col-md-12 p-0 bottom-links">
              <ul>
                <li>Cookie Policy</li>
                <li>Terms of Use</li>
                <li>Privacy and Security</li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default footer;
