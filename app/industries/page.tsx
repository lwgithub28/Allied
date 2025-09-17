"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import "./style.css";
import Gallery from "../common/gallery";
import CommonBanner from "../common/comonbanner";
import PetrochemicalandOilPlants from "../assests/Petrochemical and Oil Plants image.webp";
import ChemicalProcessPlants from "../assests/Chemical Process Plants image.webp";
import PharmaceuticalPlants from "../assests/Pharmaceutical Plants image.webp";
import SugarDistilleries from "../assests/Sugar & Distilleries image.webp";
import PulpPaperMillsimage from "../assests/Pulp & Paper Mills image.webp";
import FoodProcessingPlants from "../assests/Food Processing Plants image.webp";
import WoodProcessingIndustry from "../assests/Wood Processing Industry image.webp";
import PowerPlants from "../assests/Power Plants image.webp";
const data = [
  {
    title: "Proven Expertise",
    desc: "Decades of cross-industry experience delivering reliable, high-performance solutions backed by deep technical knowledge.",
  },
  {
    title: "Custom Solutions",
    desc: "Tailored designs, equipment, and services developed to match your exact operational goals and challenges.",
  },
  {
    title: "Quality & Compliance",
    desc: "Strict adherence to global safety, performance, and regulatory standards for consistent, dependable results.",
  },
  {
    title: "Sustainability Focus",
    desc: "Eco-friendly, energy-efficient solutions that reduce environmental impact while boosting productivity.",
  },
];
const industries = [
  {
    id: "Petrochemical-and-Oil-Plants",
    title: "Petrochemical and Oil Plants",
    desc: `From upstream exploration to downstream refining, we help
      petrochemical and oil facilities operate with greater
      efficiency, safety, and environmental responsibility. Our
      solutions support crude oil processing, storage, and
      distribution, ensuring smooth operations in this high-demand
      sector. We also assist in upgrading systems, reducing energy
      consumption, and implementing advanced monitoring technologies
      for improved performance and compliance.`,
    img: PetrochemicalandOilPlants,
    imgAlt: "Petrochemical and Oil Plants",
    reverse: false,
  },
  {
    id: "ChemicalProcessPlants",
    title: "Chemical Process Plants",
    desc: `Precision and consistency are vital in chemical manufacturing.
      We supply process equipment, maintenance services, and
      optimization solutions to keep chemical plants producing
      high-quality outputs while meeting strict regulatory
      standards. Our expertise extends to process automation, safety
      enhancements, and waste reduction measures that improve
      profitability and environmental stewardship.`,
    img: ChemicalProcessPlants,
    imgAlt: "Chemical Process Plants",
    reverse: true,
  },
  {
    id: "PharmaceuticalPlants",
    title: "Pharmaceutical Plants",
    desc: `Pharmaceutical production requires uncompromising quality. We
      deliver process solutions and equipment designed to meet GMP
      standards, enabling safe and consistent manufacturing of
      medicines, vaccines, and health supplements. Our services also
      include cleanroom compliance support, advanced filtration
      systems, and process validation to maintain the highest safety
      and efficacy levels.`,
    img: PharmaceuticalPlants,
    imgAlt: "Pharmaceutical Plants",
    reverse: false,
  },
  {
    id: "SugarDistilleries",
    title: "Sugar & Distilleries",
    desc: `We support sugar and distillery units with machinery and
      process solutions that enhance production yields, improve
      energy efficiency, and ensure consistent product quality —
      from sugar refining to spirit distillation. Our approach
      includes integrating automation for precision control,
      minimizing operational downtime, and implementing
      waste-to-energy systems for sustainable growth.`,
    img: SugarDistilleries,
    imgAlt: "Sugar & Distilleries",
    reverse: true,
  },
  {
    id: "PulpPaperMills",
    title: "Pulp & Paper Mills",
    desc: `Paper manufacturing demands a balance of production efficiency
      and environmental care. Our services help mills optimize raw
      material usage, improve pulp processing, and maintain quality
      standards for paper and packaging products. We also provide
      solutions to reduce water consumption, recover energy, and
      enhance recycling processes to meet global sustainability
      expectations.`,
    img: PulpPaperMillsimage,
    imgAlt: "Pulp & Paper Mills",
    reverse: false,
  },
  {
    id: "FoodProcessingPlants",
    title: "Food Processing Plants",
    desc: `Food safety and freshness are non-negotiable. We provide
      solutions that enhance food processing efficiency, preserve
      product quality, and meet stringent hygiene and packaging
      requirements for both domestic and export markets. Our
      expertise covers automated processing lines,
      temperature-controlled systems, and compliance with
      international food safety certifications.`,
    img: FoodProcessingPlants,
    imgAlt: "Food Processing Plants",
    reverse: true,
  },
  {
    id: "WoodProcessingIndustry",
    title: "Wood Processing Industry",
    desc: `From sawmilling to advanced wood treatments, we supply
      equipment and process expertise that help the wood industry
      maximize output, reduce waste, and produce high-quality
      finished products for furniture, construction, and more. We
      also implement sustainable forestry processing methods,
      improve drying techniques, and ensure compliance with
      environmental regulations.`,
    img: WoodProcessingIndustry,
    imgAlt: "Wood Processing Industry",
    reverse: false,
  },
  {
    id: "PowerPlants",
    title: "Power Plants",
    desc: `We work with thermal, hydro, and renewable power facilities to
      ensure efficient, reliable electricity generation. Our
      solutions help minimize downtime, improve operational safety,
      and meet modern energy demands. We also provide system
      upgrades, predictive maintenance technologies, and energy
      optimization strategies to keep plants competitive and
      environmentally responsible.`,
    img: PowerPlants,
    imgAlt: "Power Plants",
    reverse: true,
  },
];
const page = () => {
  return (
    <>
      <div id="industries">
        {/* BANNER */}
        <CommonBanner
          title="Industries We Serve"
          description="We provide innovative solutions, reliable equipment, and expert services for some of the world’s most demanding industries. Our experience spans across diverse sectors, enabling us to understand the unique challenges each one faces and deliver results that matter."
          breadcrumb={[
            { label: "Home", href: "/" },
            { label: "/" },
            { label: "Products" },
          ]}
        />
        {/* CORE STRENGTHS */}
        <section id="core-strengths">
          <div className="container">
            <div className="row">
              <h5 className="small-head">Core Strengths</h5>
              <h2 className="main-head">Why Choose Us Across Industries?</h2>
              <p className="textdesc">
                We combine sector-specific expertise with innovative solutions
                to help businesses in every industry achieve higher efficiency,
                safety, and sustainability. Our proven track record ensures
                reliable performance, no matter your field.
              </p>
            </div>

            <div className="row top">
              {data.map((item, index) => (
                <div
                  className={`col-lg-3 col-md-6 mobile-space-remove ${
                    index % 2 === 0 ? "left" : "right"
                  }`}
                  key={index}
                >
                  <div className="box">
                    <h5>{item.title}</h5>
                    <p>{item.desc}</p>
                    <div className="seprater"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
        {/* ALL INDUSTRIES */}
        <section id="all-industries">
          <div className="container">
            {industries.map(
              ({ id, title, desc, img, imgAlt, reverse }, index) => (
                <div
                  key={id}
                  className={`row top ${id} ${
                    reverse ? "flex-row-reverse" : ""
                  }`}
                >
                  <div className="col-md-4 img mobile-space-remove">
                    <Image src={img} alt={imgAlt} />
                  </div>
                  <div className="col-md-8 mobile-space-remove content">
                    <h2 className="main-head">{title}</h2>
                    <p className="textdesc">{desc}</p>
                  </div>
                </div>
              )
            )}
          </div>
        </section>
        {/* GALLERY */}
        <Gallery />
        {/* CTA */}
        <section id="cta">
          <div className="container bgimg">
            <div className="row">
              <h2 className="main-head">
                No matter your industry, we have the expertise to help you
                succeed.
              </h2>
              <p className="textdesc">
                Need a solution or expert support? We combine industry know-how
                with technical skill to deliver results that matter.
              </p>
              <Link className="common-btn" href="/contact-us">
                <button>Get Started Today</button>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default page;
