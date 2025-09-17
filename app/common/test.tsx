"use client";
import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import logo from "../assests/Logo Container.webp";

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
    <div className="bottom-header">
      <div className="container">
        <div className="row header-row">
          {/* Logo */}
          <div className="col-lg-3 col-6">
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
                        <Link href="/team">Clients</Link>
                      </li>
                      <li>
                        <Link href="/careers">Resources</Link>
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
            <a className="common-btn">
              <button>get in touch</button>
            </a>
          </div>

          {/* Hamburger for mobile + tablet (<992px) */}
          <div className="col-6 d-lg-none flex justify-end items-center">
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
              <summary>Company</summary>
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
            <a className="common-btn">
              <button>get in touch</button>
            </a>
          </li>
        </ul>
      </div>

      <style jsx>{`
        .bottom-header {
          padding: 15px 0;
          background: #fff;
          position: relative;
          z-index: 1000;
        }

        .menu-list .menu {
          display: flex;
          gap: 45px;
          list-style: none;
        }

        .menu li a {
          color: var(--color-primary);
          font-weight: 600;
          font-size: 16px;
          text-decoration: none;
        }
        .menu li a:hover {
          color: var(--color-secondary);
        }

        .trigger {
          background: none;
          border: none;
          cursor: pointer;
          font: inherit;
          display: flex;
          align-items: center;
          gap: 6px;
          color: var(--color-primary);
          font-size: 16px;
          font-weight: 600;
        }

        .submenu {
          position: absolute;
          top: 100%;
          left: 0;
          background: #fff;
          box-shadow: 0 6px 12px rgba(0, 0, 0, 0.1);
          border-radius: 8px;
          min-width: 180px;
          padding: 8px 0;
          list-style: none;
        }
        .submenu li a {
          padding: 10px 15px;
          display: block;
          color: #333;
        }
        .submenu li a:hover {
          background: #f5f5f5;
        }

        /* Hamburger */
        .hamburger {
          display: flex;
          flex-direction: column;
          gap: 5px;
          border: none;
          background: none;
          cursor: pointer;
          width: 28px;
        }
        .hamburger span {
          height: 3px;
          width: 100%;
          background: #333;
          border-radius: 2px;
          transition: all 0.3s ease;
        }

        /* Overlay */
        .overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgb(0 0 0 / 64%);
          z-index: 1500;
        }

        /* Mobile / Tablet Menu */
        .mobile-menu {
          position: fixed;
          top: 0;
          right: -100%;
          width: 80%;
          max-width: 320px;
          height: 100vh;
          background: #fff;
          transition: right 0.3s ease-in-out;
          box-shadow: -2px 0 8px rgba(0, 0, 0, 0.1);
          padding: 60px 20px 20px;
          display: flex;
          flex-direction: column;
          z-index: 2000;
        }
        .mobile-menu.open {
          right: 0;
        }
        .mobile-menu .close-btn {
          align-self: flex-end;
          background: none;
          border: none;
          font-size: 24px;
          cursor: pointer;
          margin-bottom: 20px;
        }
        .mobile-menu ul {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 18px;
        }
        .mobile-menu li a {
          font-size: 18px;
          font-weight: 600;
          color: var(--color-primary);
          text-decoration: none;
        }
        .mobile-menu li a:hover {
          color: var(--color-secondary);
        }
      `}</style>
    </div>
  );
};

export default Header;
