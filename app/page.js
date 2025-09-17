"use client";
import Image from "next/image";
import Slider from "react-slick";
import Link from "next/link";
import FunFact from "./common/funfact";
import WorldWide from "./common/worldwide";
import Certified from "./common/certified";
import ContactUs from "./common/contactus";
import Help from "./common/help";
import { RiArrowRightLine } from "react-icons/ri";
import playbutton from "./assests/play-button.webp";
import alliedAlloyProducts from "./assests/allied-alloy-products.webp";
import AirPollutionEquipement from "./assests/Air-Pollution-Equipement.webp";
import PetrochemicalOilPlants from "./assests/Petrochemical & Oil Plants.webp";
import ChemicalProcessPlants from "./assests/Chemical Process Plants.webp";
import PharmaceuticalPlants from "./assests/Pharmaceutical Plants.webp";
import SugarDistilleries from "./assests/Sugar & Distilleries.webp";
import PulpPaperMills from "./assests/Pulp & Paper Mills.webp";
import FoodProcessingPlants from "./assests/Food Processing Plants.webp";
import WoodProcessingIndustry from "./assests/Wood Processing Industry.webp";
import PowerPlants from "./assests/Power Plants.webp";
import UBends from "./assests/U Bends.webp";
import FurnaceWallOpeningTube from "./assests/Furnace Wall Opening Tube.webp";
import Headers from "./assests/Headers.webp";
import Spout from "./assests/Spout.webp";
import VentPipe from "./assests/Vent Pipe.webp";
import PipesTubes from "./assests/Pipes & Tubes.webp";
import ManipulatedTubePanels from "./assests/Manipulated Tube & Panels.webp";
import StuddedPanel from "./assests/Studded Panel.webp";
import Bellow from "./assests/Bellow.webp";
import ShellandTubeHeatExchangers from "./assests/Shell and Tube Heat Exchangers.webp";
import AirCooledHeatExchangers from "./assests/Air-Cooled Heat Exchangers.webp";
import CustomBuiltBoilers from "./assests/Custom Built Boilers.webp";
import PressureVessels from "./assests/Pressure Vessels.webp";
import "./globals.css";
import "./home.css";
const page = () => {
  const settings = {
    dots: true,
    autoplay: true,
    infinite: false,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 3000, // large desktop & desktop
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 1024, // tablets
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 768, // mobile
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  const data = [
    {
      img: ShellandTubeHeatExchangers,
      title: "Shell and Tube Heat Exchangers",
      desc: "Efficient, durable, and versatile heat transfer systems for demanding industrial operations.",
    },
    {
      img: AirCooledHeatExchangers,
      title: "Air-Cooled Heat Exchangers",
      desc: "Cooling systems designed for minimal water usage and optimal energy savings.",
    },
    {
      img: CustomBuiltBoilers,
      title: "Custom Built Boilers",
      desc: "Tailor-engineered boilers that meet your exact pressure, temperature, and space requirements.",
    },
    {
      img: PressureVessels,
      title: "Pressure Vessels",
      desc: "High-integrity vessels providing safe storage and handling of pressurized gases.",
    },
    {
      img: CustomBuiltBoilers,
      title: "Pressure Vessels",
      desc: "High-integrity vessels providing safe storage and handling of pressurized gases.",
    },
  ];
  const products = [
    {
      img: UBends,
      title: "U Bends",
      details: [
        "Material: Heat-resistant alloy",
        "Temp Range: Up to 1200°C",
        "Use: Furnace/boiler wall access",
        "Features: Corrosion-resistant, easy to install",
        "Sizes: Custom options available",
      ],
    },
    {
      img: FurnaceWallOpeningTube,
      title: "Furnace Wall Opening Tube",
      details: [
        "Material: Heat-resistant alloy",
        "Temp Range: Up to 1200°C",
        "Use: Furnace/boiler wall access",
        "Features: Corrosion-resistant, easy to install",
        "Sizes: Custom options available",
      ],
    },
    {
      img: Headers,
      title: "Headers",
      details: [
        "Material: Heat-resistant alloy",
        "Temp Range: Up to 1200°C",
        "Use: Furnace/boiler wall access",
        "Features: Corrosion-resistant, easy to install",
        "Sizes: Custom options available",
      ],
    },
    {
      img: Spout,
      title: "Spout",
      details: [
        "Material: Heat-resistant alloy",
        "Temp Range: Up to 1200°C",
        "Use: Furnace/boiler wall access",
        "Features: Corrosion-resistant, easy to install",
        "Sizes: Custom options available",
      ],
    },
    {
      img: VentPipe,
      title: "Vent Pipe",
      details: [
        "Material: Heat-resistant alloy",
        "Temp Range: Up to 1200°C",
        "Use: Furnace/boiler wall access",
        "Features: Corrosion-resistant, easy to install",
        "Sizes: Custom options available",
      ],
    },
    {
      img: PipesTubes,
      title: "Pipes & Tubes",
      details: [
        "Material: Heat-resistant alloy",
        "Temp Range: Up to 1200°C",
        "Use: Furnace/boiler wall access",
        "Features: Corrosion-resistant, easy to install",
        "Sizes: Custom options available",
      ],
    },
    {
      img: ManipulatedTubePanels,
      title: "Manipulated Tube & Panels",
      details: [
        "Material: Heat-resistant alloy",
        "Temp Range: Up to 1200°C",
        "Use: Furnace/boiler wall access",
        "Features: Corrosion-resistant, easy to install",
        "Sizes: Custom options available",
      ],
    },
    {
      img: StuddedPanel,
      title: "Studded Panel",
      details: [
        "Material: Heat-resistant alloy",
        "Temp Range: Up to 1200°C",
        "Use: Furnace/boiler wall access",
        "Features: Corrosion-resistant, easy to install",
        "Sizes: Custom options available",
      ],
    },
    {
      img: Bellow,
      title: "Bellow",
      details: [
        "Material: Heat-resistant alloy",
        "Temp Range: Up to 1200°C",
        "Use: Furnace/boiler wall access",
        "Features: Corrosion-resistant, easy to install",
        "Sizes: Custom options available",
      ],
    },
  ];
  const serviceData = [
    {
      col: 1,
      items: [
        {
          title: "Custom Built Boilers",
          desc: "Tailor-made boiler systems designed to meet your specific industrial heating requirements.",
          link: "/custom-built-boilers",
        },
        {
          title: "Spares for Generators & Steam User’s Equipment",
          desc: "Reliable spare parts for uninterrupted performance of generators & steam systems.",
          link: "/spares-generators-steam",
        },
        {
          title: "Repair, Reclamation & Recalibration of Heat Exchangers",
          desc: "Extend lifespan and restore performance with expert repair and recalibration services.",
          link: "/heat-exchanger-repair",
        },
      ],
    },
    {
      col: 2,
      items: [
        {
          title: "Up-gradation of Boilers",
          desc: "Boost efficiency and compliance by modernizing your existing boiler systems.",
          link: "/boiler-upgradation",
        },
        {
          title: "Prefabricated Steam Pipeline & Pipeline",
          desc: "Pre-engineered steam piping solutions for faster installation and reduced downtime.",
          link: "/prefabricated-steam-pipeline",
        },
        {
          title: "Autoclaves",
          desc: "High-pressure sterilization units built for durability and precision in industrial applications.",
          link: "/autoclaves",
        },
      ],
    },
  ];
  const industries = [
    {
      img: PetrochemicalOilPlants,
      alt: "allied-Alloy-Products",
      title: "Petrochemical & Oil Plants",
      desc: "Facilities that refine crude oil and produce petrochemical-based products.",
    },
    {
      img: ChemicalProcessPlants,
      alt: "Chemical Process Plants",
      title: "Chemical Process Plants",
      desc: "Plants that manufacture chemicals through controlled industrial processes.",
    },
    {
      img: PharmaceuticalPlants,
      alt: "Pharmaceutical Plants",
      title: "Pharmaceutical Plants",
      desc: "Heavy-duty steam systems for curing, processing, and material prep.",
    },
    {
      img: SugarDistilleries,
      alt: "Sugar & Distilleries",
      title: "Sugar & Distilleries",
      desc: "Units that process sugarcane or beet into sugar and produce alcoholic spirit",
    },
    {
      img: PulpPaperMills,
      alt: "Pulp & Paper Mills",
      title: "Pulp & Paper Mills",
      desc: "Industries that convert wood and other materials into paper and related products.",
    },
    {
      img: FoodProcessingPlants,
      alt: "Food Processing Plants",
      title: "Food Processing Plants",
      desc: "Factories that prepare, package, and preserve food products for consumption.",
    },
    {
      img: WoodProcessingIndustry,
      alt: "Wood Processing Industry",
      title: "Wood Processing Industry",
      desc: "Facilities that cut, treat, and manufacture wood products.",
    },
    {
      img: PowerPlants,
      alt: "Power Plants",
      title: "Power Plants",
      desc: "Stations that generate electricity from various energy sources.",
    },
  ];
  return (
    <>
      <div id="home">
        {/* BANNER */}
        <section id="banner" className="bgimg">
          <div className="container">
            <div className="row">
              <div className="content">
                <Image src={playbutton} alt="playbutton" />
                <h1 className="main-head">
                  Precision-Powered Boiler Solutions
                </h1>
                <p className="textdesc">
                  From manufacturing to energy, Allied Alloy delivers
                  industrial-grade steam boilers built for performance, safety,
                  and longevity.
                </p>
                <Link className="common-btn" href="/products">
                  <button>Explore Our Boilers</button>
                </Link>
              </div>
            </div>
          </div>
        </section>
        {/* YEARS */}
        <section id="years">
          <div className="container">
            <div className="row years-inner">
              <h2 className="number">50+</h2>
              <p className="textdesc">Years Of Industry Leadership</p>
            </div>
          </div>
        </section>
        {/* ALLIED ALLOY PRODUCTS */}
        <section id="allied-alloy-products">
          <div className="container">
            <div className="row">
              <div className="col-lg-6 col-md-12 left mobile-space-remove tablet-space-remove">
                <h5 className="small-head">Welcome</h5>
                <h2 className="main-head">Allied Alloy Products</h2>
                <p className="textdesc">
                  Allied Alloy Products founded in 1970 by Mr. D.P Bantra after
                  a successful and long tenure with Indian Sugar & General
                  Engineering Corporation, (ISGEC). The idea was simple: to
                  develop the boiler and its Products from indigenous techniques
                  and local resources i.e. workforce and local materials. Which
                  enable him to develop the boiler and its pressure parts at a
                  small scale which was believed that time is only possible in
                  large scale industries.<br></br>
                  <br></br> Over 50 Years Later, following his footsteps, Our
                  team of professionals perfected his techniques and
                  infrastructure. Which enable us to design and manufacture
                  complicated products of high efficiency. Hence, which enable
                  us to serve our esteem client's with best possible product.
                </p>
                <Link className="common-btn" href="/about-us">
                  <button>Learn About Our Legacy</button>
                </Link>
              </div>
              <div className="col-lg-6 col-md-12 mobile-space-remove tablet-space-remove">
                <Image src={alliedAlloyProducts} alt="allied-Alloy-Products" />
              </div>
            </div>
          </div>
        </section>
        {/* PRODUCTS */}
        <section id="products">
          <div className="container">
            <div className="row">
              <h5 className="small-head">Products</h5>
              <h2 className="main-head">Our Products</h2>
              <p className="textdesc">
                Engineered for performance. Built to last. Discover our premium
                thermal and energy solutions.
              </p>
            </div>
            <div className="row">
              <Slider {...settings}>
                {data.map((item, i) => (
                  // <div key={i}>
                  <div className="box" key={i}>
                    <Image src={item.img} alt="Air-Pollution-Equipement" />
                    <div className="content">
                      <h3 className="title">{item.title}</h3>
                      <p className="desc">{item.desc}</p>
                      <Link className="common-btn" href="">
                        <button>Learn More</button>
                      </Link>
                    </div>
                  </div>
                  // </div>
                ))}
              </Slider>
            </div>
          </div>
        </section>
        {/* FUNFACTS */}
        <FunFact />
        {/* PRIME */}
        <section id="prime">
          <div className="container">
            <div className="row">
              <h5 className="small-head">Prime</h5>
              <h2 className="main-head">Our Flagship Products</h2>
              <p className="textdesc">
                Our flagship range features equipment that sets the benchmark in
                thermal engineering and industrial efficiency—trusted across
                sectors, globally.
              </p>
            </div>
            <div className="row prime-top">
              {products.map((p, index) => (
                <div className="col-md-4 mobile-space-remove" key={index}>
                  <div className="icon-box">
                    <Image src={p.img} alt={p.title} />
                    <div className="overlay">
                      <div className="overlay-card">
                        {p.details.map((d, i) => (
                          <p key={i}>{d}</p>
                        ))}
                      </div>
                    </div>
                    <div className="title">{p.title}</div>
                  </div>
                </div>
              ))}

              <div className="col-12 text-center mt-4">
                <Link className="common-btn" href="/products">
                  <button>View All Products</button>
                </Link>
              </div>
            </div>
          </div>
        </section>
        {/* OUR EXPERT SERVICES */}
        <section id="our-expert-services">
          <div className="container">
            <div className="row">
              <div className="col-lg-4 col-md-12 left">
                <h5 className="small-head">Service</h5>
                <h2 className="main-head">Our Expert Services</h2>
                <p className="textdesc">
                  We offer comprehensive services tailored to support your
                  energy systems—from custom boiler construction and equipment
                  upgrades to precision repair and steam pipeline solutions.
                  Whether you're enhancing efficiency or ensuring long-term
                  reliability, our expert team delivers with precision and
                  performance.
                </p>
                <Link className="common-btn" href="/products">
                  <button>Explore Our Boilers</button>
                </Link>
                <Image
                  src={AirPollutionEquipement}
                  alt="Air-Pollution-Equipement"
                />
              </div>
              <div className="col-lg-8 col-md-12 right">
                <div className="row">
                  {serviceData.map((col, colIndex) => (
                    <div
                      key={colIndex}
                      className="col-md-6 mobile-space-remove"
                    >
                      {col.items.map((item, itemIndex) => (
                        <div
                          key={itemIndex}
                          className={`boxes ${
                            itemIndex === 0
                              ? "first"
                              : itemIndex === col.items.length - 1
                              ? "last"
                              : "middle"
                          }`}
                        >
                          <h4>{item.title}</h4>
                          <p className="textdesc">{item.desc}</p>
                          <a href={item.link}>
                            <div className="icon">
                              <RiArrowRightLine />
                            </div>
                          </a>
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* FIELDWORK */}
        <section id="fieldwork">
          <div className="container">
            <div className="row">
              <h5 className="small-head">Fieldwork</h5>
              <h2 className="main-head">Industries We Serve</h2>
            </div>
            <div className="row">
              {industries.map((industry, index) => (
                <div className="col-md-3 mobile-space-remove" key={index}>
                  <div className="box">
                    <div className="image">
                      <Image src={industry.img} alt={industry.alt} />
                    </div>
                    <h4>{industry.title}</h4>
                    <p>{industry.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
        {/* WORLDWIDE */}
        <WorldWide />
        {/* QUALITY */}
        <Certified />
        {/* CONTACT US */}
        <ContactUs />
        {/* HELP YOU */}
        <Help />
      </div>
    </>
  );
};

export default page;
