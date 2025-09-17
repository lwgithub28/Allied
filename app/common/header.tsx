"use client";
import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import logo from "../assests/Logo Container.webp";
import { IoMdArrowDropdown } from "react-icons/io";
import "./style.css";

const Header = () => {
  const [open, setOpen] = useState(false); // dropdown
  const [mobileOpen, setMobileOpen] = useState(false); // mobile/tablet nav
  const ddRef = useRef(null);

  // close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(e) {
      if (ddRef.current && !ddRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  // lock background scroll when menu open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <div id="header">
      {/* --- Top Header --- */}
      <div className="top-header">
        <div className="container">
          <div className="row">
            <div className="col-lg-6 col-md-12 tablet-space-remove">
              <ul>
                <li>
                  <span>Email.</span>{" "}
                  <a href="mailto:info@alliedalloyproducts.com">
                    info@alliedalloyproducts.com
                  </a>
                </li>
                <li>
                  <span>Call.</span>{" "}
                  <a href="tel:+91 9896001687">+91 9896001687</a>
                </li>
              </ul>
            </div>
            <div className="col-lg-6 col-md-12 tablet-space-remove"></div>
          </div>
        </div>
      </div>
      {/* --- Bottom Header --- */}
      <div className="bottom-header sticky">
        <div className="container">
          <div className="row header-row">
            {/* Logo */}
            <div className="col-lg-3 col-6 tablet-space-remove">
              <Link href="/">
                <Image src={logo} alt="logo" />
              </Link>
            </div>

            {/* Desktop Nav (only visible ≥992px) */}
            <div className="col-lg-7 menu-list desktop-menu d-none d-lg-block">
              <nav className="nav">
                <ul className="menu">
                  <li>
                    <Link href="/">Home</Link>
                  </li>

                  <li
                    className={`dropdown ${open ? "open" : ""}`}
                    ref={ddRef}
                    onMouseEnter={() => setOpen(true)}
                    onMouseLeave={() => setOpen(false)}
                  >
                    <button className="trigger" onClick={() => setOpen(!open)}>
                      Company <span className="chev">{open ? "▴" : "▾"}</span>
                    </button>

                    {open && (
                      <ul className="submenu">
                        <li>
                          <Link href="/about-us">About Us</Link>
                        </li>
                        <li>
                          <Link href="/clients">Clients</Link>
                        </li>
                        <li>
                          <Link href="/resources">Resources</Link>
                        </li>
                        <li>
                          <Link href="/gallery">Gallery</Link>
                        </li>
                      </ul>
                    )}
                  </li>

                  <li>
                    <Link href="/products">Products</Link>
                  </li>
                  <li>
                    <Link href="/industries">Industries</Link>
                  </li>
                  <li>
                    <Link href="/contact-us">Contact Us</Link>
                  </li>
                </ul>
              </nav>
            </div>

            {/* Button (desktop only) */}
            <div className="col-lg-2 btns d-none d-lg-flex">
              <Link className="common-btn" href="/contact-us">
                <button>get in touch</button>
              </Link>
            </div>

            {/* Hamburger for mobile + tablet (<992px) */}
            <div className="col-6 d-lg-none flex justify-end items-center hamburger-outer">
              <button
                className={`hamburger ${mobileOpen ? "active" : ""}`}
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label="Toggle menu"
              >
                <span />
                <span />
                <span />
              </button>
            </div>
          </div>
        </div>

        {/* Overlay */}
        {mobileOpen && (
          <div className="overlay" onClick={() => setMobileOpen(false)} />
        )}

        {/* Mobile / Tablet Menu */}
        <div className={`mobile-menu ${mobileOpen ? "open" : ""}`}>
          {/* Close button inside menu */}
          <button
            className="close-btn"
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
          >
            ✖
          </button>

          <ul>
            <li>
              <Link href="/" onClick={() => setMobileOpen(false)}>
                Home
              </Link>
            </li>
            <li>
              <details>
                <summary>Company <IoMdArrowDropdown /></summary>
                <ul>
                  <li>
                    <Link href="/about-us" onClick={() => setMobileOpen(false)}>
                      About Us
                    </Link>
                  </li>
                  <li>
                    <Link href="/team" onClick={() => setMobileOpen(false)}>
                      Clients
                    </Link>
                  </li>
                  <li>
                    <Link href="/careers" onClick={() => setMobileOpen(false)}>
                      Resources
                    </Link>
                  </li>
                  <li>
                    <Link href="/gallery" onClick={() => setMobileOpen(false)}>
                      Gallery
                    </Link>
                  </li>
                </ul>
              </details>
            </li>
            <li>
              <Link href="/products" onClick={() => setMobileOpen(false)}>
                Products
              </Link>
            </li>
            <li>
              <Link href="/industries" onClick={() => setMobileOpen(false)}>
                Industries
              </Link>
            </li>
            <li>
              <Link href="/contact-us" onClick={() => setMobileOpen(false)}>
                Contact Us
              </Link>
            </li>
            <li>
              <Link className="common-btn" href="/contact-us">
                <button>get in touch</button>
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Header;
