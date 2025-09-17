"use client";
import { useState } from "react";
import Image from "next/image";
import CommonBanner from "../common/comonbanner";
import Certified from "../common/certified";
import pdffile from "../assests/pdf-file.webp";
import compliance from "../assests/compliance.webp";
import "./style.css";
import Link from "next/link";
const faqs = [
  {
    question: "What types of boilers do you manufacture?",
    answer:
      "We manufacture a wide range of custom-built industrial boilers, including fire-tube, water-tube, packaged, and waste heat recovery boilers. Each boiler is engineered to meet specific pressure, temperature, and process requirements, ensuring optimal efficiency and safety for your operations.",
  },
  {
    question:
      "Do you manufacture pressure vessels and heat exchangers as per international standards?",
    answer:
      "Yes, Next.js improves SEO with server-side rendering and optimized performance out of the box.",
  },
  {
    question: "Can you provide custom engineering solutions?",
    answer:
      "Of course! You can use global CSS, CSS modules, or even styled-components in Next.js.",
  },
  {
    question: "Do you offer installation and commissioning services?",
    answer:
      "Of course! You can use global CSS, CSS modules, or even styled-components in Next.js.",
  },
  {
    question: "What is your typical manufacturing lead time?",
    answer:
      "Of course! You can use global CSS, CSS modules, or even styled-components in Next.js.",
  },
  {
    question: "How do I get spare parts or replacement components?",
    answer:
      "Of course! You can use global CSS, CSS modules, or even styled-components in Next.js.",
  },
];
const page = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };
  return (
    <>
      <div id="resources">
        {/* BANNER */}
        <CommonBanner
          title="Resources"
          description="Technical documents, product details, and expert support – all in one place."
          breadcrumb={[
            { label: "Home", href: "/" },
            { label: "/" },
            { label: "Resources" },
          ]}
        />
        {/* DOCUMENTATION */}
        <section id="documentation">
          <div className="container">
            <div className="row">
              <h5 className="small-head">Documentation</h5>
              <h2 className="main-head">Downloadable Catalogs & Brochures</h2>
              <p className="textdesc">
                Access detailed catalogs and brochures featuring our full range
                of custom-built boilers, pressure vessels, steam processing
                equipment, and heat exchangers—all in one place for easy
                reference.
              </p>
            </div>
            <div className="row top">
              <div className="col-md-4 mobile-space-remove allied-alloy-products">
                <div className="box">
                  <div className="box-img">
                    <Image src={pdffile} alt="pdf-file" title="pdf-file" />
                  </div>
                  <div className="content">
                    <h4>Allied Alloy Products</h4>
                    <a className="common-btn">
                      <button>Download</button>
                    </a>
                  </div>
                </div>
              </div>
              <div className="col-md-4 mobile-space-remove brochure-photos">
                <div className="box">
                  <div className="box-img">
                    <Image src={pdffile} alt="pdf-file" title="pdf-file" />
                  </div>
                  <div className="content">
                    <h4>Brochure - AAP Without Photos</h4>
                    <a className="common-btn">
                      <button>Download</button>
                    </a>
                  </div>
                </div>
              </div>
              <div className="col-md-4 mobile-space-remove company-profile">
                <div className="box">
                  <div className="box-img">
                    <Image src={pdffile} alt="pdf-file" title="pdf-file" />
                  </div>
                  <div className="content">
                    <h4>Company Profile</h4>
                    <a className="common-btn">
                      <button>Download</button>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* COMPLIANCE */}
        <section id="compliance">
          <div className="container">
            <div className="row">
              <div className="col-lg-6 col-md-12 left mobile-space-remove">
                <Image src={compliance} alt="compliance" title="compliance" />
              </div>
              <div className="col-lg-6 col-md-12 right mobile-space-remove">
                <h5 className="small-head">Compliance</h5>
                <h2 className="main-head">
                  Compliance with Safety and Industry Standards
                </h2>
                <p className="textdesc">
                  At Allied Alloy Products, every boiler, pressure vessel, and
                  heat exchanger is designed and manufactured to meet stringent
                  global standards. Our facilities follow ISO-certified
                  processes, and our products are built in accordance with ASME
                  Section I & VIII, IBR (Indian Boiler Regulations), and other
                  international codes.
                  <br></br>We conduct rigorous quality checks, hydrostatic
                  tests, material traceability reviews, and welding
                  certifications to ensure maximum safety, reliability, and
                  durability. This commitment guarantees that every piece of
                  equipment we deliver meets or exceeds client and regulatory
                  expectations.
                </p>
              </div>
            </div>
          </div>
        </section>
        {/* CERTIFIED */}
        <Certified />
        {/* FREQUENTLY ASKED QUESTIONS (FAQ) */}
        <section id="frequently-asked-questions">
          <div className="container">
            <div className="row">
              <div className="col-lg-7 col-md-12 mobile-space-remove">
                <h2 className="main-head">Frequently Asked Questions (FAQ)</h2>
                <p className="textdesc">
                  Get quick answers to common questions about our boilers,
                  pressure vessels, and steam equipment, plus guidance on
                  ordering, installation, and maintenance.
                </p>
              </div>
            </div>
            <div className="row">
              <div className="faq-list">
                {faqs.map((faq, index) => (
                  <div
                    key={index}
                    className={`faq-item ${
                      openIndex === index ? "active" : ""
                    }`}
                  >
                    <button
                      onClick={() => toggleFAQ(index)}
                      className="faq-question"
                    >
                      {faq.question}
                      <span className="faq-icon">
                        {openIndex === index ? "−" : "+"}
                      </span>
                    </button>
                    <div className="faq-answer">
                      <p className="textdesc">{faq.answer}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
        {/* CTA */}
        <section id="cta">
          <div className="container bgimg">
            <div className="row">
              <h2 className="main-head">
                Need Help Choosing the Right Boiler?
              </h2>
              <p className="textdesc">
                Talk to our experts for personalized guidance.
              </p>
              <Link className="common-btn" href="/products">
                <button>Explore Our Boilers</button>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default page;
