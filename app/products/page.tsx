import React from "react";
import "./style.css";
import Image from "next/image";
import Link from "next/link";
import CommonBanner from "../common/comonbanner";
import { HiArrowRight } from "react-icons/hi2";
import ShellandTubeHeatExchangers from "../assests/Shell and Tube Heat Exchangers product.webp";
import AirCooledHeatExchangersproduct from "../assests/Air-Cooled Heat Exchangers product.webp";
import CustomBuiltBoilers from "../assests/Custom Built Boilers.webp";
import PressureVessels from "../assests/gallery1.webp";
import HeatRecoverySystems from "../assests/Air-Cooled Heat Exchangers.webp";
import ReplacementofBoilerComponents from "../assests/Replacement of Boiler Components.webp";
import HighTemperatureandPressureEquipment from "../assests/High Temperature and Pressure Equipment.webp";
import SkidMountedUnits from "../assests/Skid Mounted Units.webp";
import PollutionControlEquipment from "../assests/Pollution Control Equipment.webp";
import keyadvantages from "../assests/key advantages.webp";
const products = [
  {
    src: ShellandTubeHeatExchangers,
    alt: "Shell and Tube Heat Exchangers",
    title: "Shell and Tube Heat Exchangers",
    desc: "Efficient, durable, and versatile heat transfer systems for demanding industrial operations.",
  },
  {
    src: AirCooledHeatExchangersproduct,
    alt: "Air-Cooled Heat Exchangers product",
    title: "Air-Cooled Heat Exchangers",
    desc: "Cooling systems designed for minimal water usage and optimal energy savings.",
  },
  {
    src: CustomBuiltBoilers,
    alt: "Custom Built Boilers",
    title: "Custom Built Boilers",
    desc: "Tailor-engineered boilers that meet your exact pressure, temperature, and space requirements.",
  },
  {
    src: PressureVessels,
    alt: "Pressure Vessels",
    title: "Pressure Vessels",
    desc: "Built to withstand extreme pressures, our vessels meet strict industry standards for safety and reliability in critical applications.",
  },
  {
    src: HeatRecoverySystems,
    alt: "Heat Recovery Systems",
    title: "Heat Recovery Systems",
    desc: "Reduce energy waste and improve operational efficiency with our advanced heat recovery solutions, tailored for industrial use.",
  },
  {
    src: ReplacementofBoilerComponents,
    alt: "Replacement of Boiler Components",
    title: "Replacement of Boiler Components",
    desc: "High-quality replacement components designed for maximum durability, performance.",
  },
  {
    src: HighTemperatureandPressureEquipment,
    alt: "High Temperature and Pressure Equipment",
    title: "High Temperature and Pressure Equipment",
    desc: "Robust, precision-built equipment capable of handling demanding high-temperature.",
  },
  {
    src: SkidMountedUnits,
    alt: "Skid Mounted Units",
    title: "Skid Mounted Units",
    desc: "Compact, pre-assembled systems for easy transportation, quick installation, and minimal on-site disruption.",
  },
  {
    src: PollutionControlEquipment,
    alt: "Pollution Control Equipment",
    title: "Pollution Control Equipment",
    desc: "Advanced solutions for reducing emissions, managing waste, and meeting environmental compliance standards.",
  },
];
const page = () => {
  return (
    <>
      <div id="products-page">
        {/* BANNER */}
        <CommonBanner
          title="Explore Our Products"
          description="  We design and manufacture a comprehensive range of industrial
                equipment built for performance, safety, and reliability.
                Explore our products below to find the right solution for your
                needs."
          breadcrumb={[
            { label: "Home", href: "/" },
            { label: "/" },
            { label: "Products" },
          ]}
        />
        {/* ALL PRODUCTS */}
        <section id="all-products">
          <div className="container">
            <div className="row">
              <h5 className="small-head">Products</h5>
              <h2 className="main-head">What are you looking for?</h2>
              <p className="textdesc">
                Explore our diverse product range below and browse the
                categories to discover the solutions best suited to your needs."
              </p>
            </div>
            <div className="row top">
              {products.map((product, index) => (
                <div
                  className={`col-lg-4 col-md-6 mobile-space-remove ${
                    index % 2 === 0 ? "left" : "right"
                  }`}
                  key={index}
                >
                  <div className="product-box">
                    <Image src={product.src} alt={product.alt} />
                    <div className="content">
                      <h3>{product.title}</h3>
                      <p className="textdesc">{product.desc}</p>
                      <Link className="common-btn" href="/contact-us">
                        <button>
                          Learn More <HiArrowRight />
                        </button>
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
        {/* KEY ADVANTAGES */}
        <section id="key-advantages">
          <div className="container">
            <div className="row">
              <div className="col-lg-6 col-md-12 left tablet-space-remove">
                <h5 className="small-head">Key Advantages</h5>
                <h2 className="main-head">Why Our Products Stand Out</h2>
                <p className="textdesc">
                  Our products are designed to deliver maximum value through
                  quality, performance, and longevity, ensuring you get
                  equipment that works harder, lasts longer, and performs better
                  in any environment.
                </p>
                <div className="all-icon-list">
                  <div className="icon-list">
                    <h4>High-Quality Materials</h4>
                    <p>
                      Crafted from premium-grade components that withstand wear,
                      corrosion, and extreme conditions, ensuring durability and
                      consistent output.
                    </p>
                  </div>
                  <div className="icon-list">
                    <h4>Precision Engineering</h4>
                    <p>
                      Designed with accuracy and care for safe, efficient, and
                      hassle-free performance, even in demanding operations.
                    </p>
                  </div>
                  <div className="icon-list">
                    <h4>Energy Efficiency</h4>
                    <p>
                      Optimized to reduce energy use and operating costs while
                      promoting sustainability and eco-friendly practices.
                    </p>
                  </div>
                  <div className="icon-list">
                    <h4>Global Compliance</h4>
                    <p>
                      Certified to meet and exceed top international standards,
                      guaranteeing safety, quality, and operational excellence.
                    </p>
                  </div>
                </div>
                <a className="common-btn">
                  <button>Contact Now</button>
                </a>
              </div>
              <div className="col-lg-6 col-md-12 tablet-space-remove">
                <Image src={keyadvantages} alt="key advantages" />
              </div>
            </div>
          </div>
        </section>
        {/* HELP YOU */}
        <section id="help-you">
          <div className="container bgimg">
            <div className="row">
              <div className="col-lg-6 col-md-2"></div>
              <div className="col-lg-6 col-md-10 left">
                <h2 className="main-head">How can we help you?</h2>
                <p className="textdesc">
                  From product selection to custom engineering, our team is here
                  to provide the right solutions for your needs. Let’s connect
                  and turn your requirements into results.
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
