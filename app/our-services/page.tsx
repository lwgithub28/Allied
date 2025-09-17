"use client";
import React from "react";
import Image from "next/image";
import CommonBanner from "../common/comonbanner";
import "./style.css";
import processAudit from "../assests/process-audit.webp";
const page = () => {
  return (
    <>
      <div id="our-services">
        {/* BANNER */}
        <CommonBanner
          title="Our Services"
          description="Delivering precision-engineered solutions to keep your
                operations running efficiently, reliably, and safely."
          breadcrumb={[
            { label: "Home", href: "/" },
            { label: "/" },
            { label: "Services" },
          ]}
        />
        {/* OUR SERVICE OFFERINGS */}
        <section id="our-service-offerings" className="bgimg">
          <div className="container">
            <div className="row">
              <h5 className="small-head">Services</h5>
              <h2 className="main-head">Our Service Offerings</h2>
              <p className="textdesc">
                We provide specialized solutions tailored to industrial needs,
                ensuring safety, performance, and long-term value.
              </p>
            </div>
            <div className="row top">
              <div className="col-md-6">
                <div className="box">
                  <h3>Custom Built Boilers</h3>
                  <p className="textdesc">
                    Our custom-built boilers are designed from the ground up to
                    meet your exact operational and process requirements. Using
                    premium materials and advanced engineering techniques, we
                    create boilers that deliver optimum steam output, superior
                    thermal efficiency, and unmatched durability. Each unit is
                    manufactured in compliance with international safety and
                    quality standards, ensuring reliable operation under even
                    the most demanding industrial conditions.
                  </p>
                  <a className="common-btn">
                    <button>Learn More</button>
                  </a>
                </div>
              </div>
              <div className="col-md-6">
                <div className="box">
                  <h3>Spares For Generators & Steam User’s Equipment</h3>
                  <p className="textdesc">
                    We supply a complete range of high-quality, genuine spare
                    parts for generators, turbines, and steam user’s equipment.
                    Our spares are precision-manufactured to ensure seamless
                    compatibility, extended service life, and consistent
                    performance. With timely availability and robust quality
                    control, we help reduce downtime, optimize maintenance
                    schedules, and keep your operations running without
                    interruption.
                  </p>
                  <a className="common-btn">
                    <button>Learn More</button>
                  </a>
                </div>
              </div>
              <div className="col-md-6">
                <div className="box">
                  <h3>Up-gradation of Boilers</h3>
                  <p className="textdesc">
                    Our boiler up-gradation services bring your existing
                    equipment in line with modern efficiency and safety
                    standards. From retrofitting advanced automation systems to
                    replacing outdated components with high-efficiency
                    alternatives, we ensure your boilers deliver better
                    performance while reducing energy consumption and
                    operational costs. This service extends the useful life of
                    your asset while meeting current regulatory requirements.
                  </p>
                  <a className="common-btn">
                    <button>Learn More</button>
                  </a>
                </div>
              </div>
              <div className="col-md-6">
                <div className="box">
                  <h3>Prefabricated Steam Pipeline & Pipeline</h3>
                  <p className="textdesc">
                    We design, manufacture, and install prefabricated steam and
                    process pipelines with the highest precision. Fabricated in
                    controlled environments to ensure accuracy and quality, our
                    pipelines minimize on-site welding, reduce installation
                    time, and ensure leak-proof performance. Whether for new
                    installations or system expansions, our prefabricated
                    solutions save time, reduce costs, and guarantee long-term
                    reliability.
                  </p>
                  <a className="common-btn">
                    <button>Learn More</button>
                  </a>
                </div>
              </div>
              <div className="col-md-6">
                <div className="box">
                  <h3>
                    Repair, Reclamation & Recalibration Of Heat Exchangers
                  </h3>
                  <p className="textdesc">
                    Our comprehensive heat exchanger services restore
                    performance, improve efficiency, and extend the life of your
                    equipment. We carry out thorough inspections, precision
                    cleaning, welding repairs, component replacements, and
                    recalibration to meet operational specifications. By
                    reclaiming and reconditioning worn parts, we help reduce
                    replacement costs while maintaining peak thermal
                    performance.
                  </p>
                  <a className="common-btn">
                    <button>Learn More</button>
                  </a>
                </div>
              </div>
              <div className="col-md-6">
                <div className="box">
                  <h3>Autoclaves</h3>
                  <p className="textdesc">
                    We manufacture robust, high-capacity autoclaves designed for
                    reliable sterilization and specialized industrial processes.
                    Built with heavy-duty materials and precision controls, our
                    autoclaves ensure consistent performance, safety, and
                    longevity. They are ideal for industries requiring
                    high-pressure, high-temperature operations, providing years
                    of dependable service with minimal maintenance.
                  </p>
                  <a className="common-btn">
                    <button>Learn More</button>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* PROCESS AUDIT */}
        <section id="process-audit" className="bgimg">
          <div className="container">
            <div className="row">
              <div className="col-md-6">
                <Image src={processAudit} alt="process Audit" />
              </div>
              <div className="col-md-6 content">
                <h5 className="small-head">Process Audit</h5>
                <h2 className="main-head">
                  Plant Audit &<br></br> Performance Assessment
                </h2>
                <p className="textdesc">
                  Our Plant Audit delivers a thorough assessment of your
                  equipment and processes, identifying risks, gaps, and
                  improvement opportunities using advanced tools and benchmarks.
                </p>
                <ol>
                  <li>Detailed equipment condition reports</li>
                  <li>
                    Energy consumption analysis & efficiency recommendations
                  </li>
                  <li>Compliance and safety checks</li>
                  <li>
                    Maintenance & upgrade suggestions for long-term reliability
                  </li>
                  <li>
                    Actionable insights to reduce downtime and operating costs
                  </li>
                </ol>
                <p className="textdesc">
                  Whether you want to enhance performance, cut costs, or ensure
                  regulatory compliance, our Plant Audit gives you the data and
                  guidance you need to make confident, informed decisions.
                </p>
              </div>
            </div>
          </div>
        </section>
        {/* SUCESS */}
        <section id="help-you">
          <div className="container bgimg">
            <div className="row">
              <div className="col-md-6 left">
                <h2 className="main-head">Let’s Power Your Success</h2>
                <p className="textdesc">
                  Partner with us for reliable, high-performance industrial
                  solutions tailored to your needs. From consultation to
                  execution, our experts ensure precision, safety, and
                  efficiency at every step.
                </p>
                <a className="common-btn">
                  <button>Get Started Today</button>
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default page;
