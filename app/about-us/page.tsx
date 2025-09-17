import Image from "next/image";
import Link from "next/link";
import CommonBanner from "../common/comonbanner";
import FunFact from "../common/funfact";
import WorldWide from "../common/worldwide";
import Certified from "../common/certified";
import ContactUs from "../common/contactus";
import Gallery from "../common/gallery";
import { TbTool } from "react-icons/tb";
import { IoRocket } from "react-icons/io5";
import { MdTimer } from "react-icons/md";
import { FaHandshakeAngle } from "react-icons/fa6";
import PoweringIndustrialHeatingwithTrust from "../assests/Powering industrial Heating with Trust.webp";
import OurDNAIndustrialRootsFutureReadyVision from "../assests/Our DNA Industrial Roots Future-Ready Vision.webp";
import vision from "../assests/vision.webp";
import mission from "../assests/mision.webp";
import WhyAlliedAlloy from "../assests/why allied alloy.webp";
import "./style.css";
const page = () => {
  return (
    <>
      <div id="about-us">
        {/* BANNER */}
        <CommonBanner
          title="Welcome to Allied Alloy Products"
          description="At Allied Alloy Products, we innovate where heat meets industry. Our thermal systems are designed to power production, reduce energy loss, and ensure maximum uptime across the globe."
          breadcrumb={[
            { label: "Home", href: "/" },
            { label: "/" },
            { label: "About Us" },
          ]}
        />
        {/* BUILT ON LEGACY. POWERED BY INNOVATION */}
        <section id="powered-by-innovation" className="bgimg">
          <div className="container">
            <div className="row">
              <h5 className="small-head">
                Built on Legacy. Powered by Innovation.
              </h5>
              <h2 className="main-head">
                Since 1970, Powering industrial Heating with Trust.
              </h2>
            </div>
            <div className="row top">
              <div className="col-lg-5 col-md-12 tablet-space-remove mobile-space-remove">
                <Image
                  src={PoweringIndustrialHeatingwithTrust}
                  alt="Air-Pollution-Equipement"
                />
              </div>
              <div className="col-lg-7 col-md-12 tablet-space-remove mobile-space-remove right">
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
                <Link className="common-btn" href="/contact-us">
                  <button>Contact Us</button>
                </Link>
              </div>
            </div>
          </div>
        </section>
        {/* FUNFACT */}
        <FunFact />
        {/* QUALITY. RELIABILITY. INTEGRITY. */}
        <section id="quality-reliability-integrity">
          <div className="container">
            <div className="row">
              <div className="col-lg-6 col-md-12 mobile-space-remove">
                <h5 className="small-head">Quality. Reliability. Integrity.</h5>
                <h2 className="main-head">Our Commitment to You</h2>
              </div>
            </div>
            <div className="row Commitment-box">
              <div className="col-md-6 left mobile-space-remove">
                <div className="box">
                  <h4>Quality First</h4>
                  <p className="textdesc">
                    We believe quality is non-negotiable. Every product we
                    manufacture is subjected to rigorous testing and built to
                    meet the highest industry standards. Our customers trust us
                    to deliver solutions that are safe, long-lasting, and
                    reliable under extreme industrial conditions. Quality is not
                    just a benchmark—it’s our foundation.
                  </p>
                </div>
              </div>
              <div className="col-md-6 right mobile-space-remove">
                <div className="box">
                  <h4>Innovation That Delivers</h4>
                  <p className="textdesc">
                    Innovation is at the heart of everything we do. From
                    energy-efficient boiler systems to advanced material
                    engineering, we continuously invest in new technologies,
                    custom designs, and smarter manufacturing practices. Our
                    goal is to provide future-ready systems that not only meet
                    but anticipate the evolving needs of modern industries.
                  </p>
                </div>
              </div>
              <div className="col-md-6 left mobile-space-remove">
                <div className="box">
                  <h4>Accountability Always</h4>
                  <p className="textdesc">
                    We take full ownership of every project—from design to
                    delivery. With a proven track record of on-time, on-budget
                    execution, our clients experience minimal risk and maximum
                    peace of mind. No shortcuts, no compromises—just dependable,
                    accountable performance every step of the way.
                  </p>
                </div>
              </div>
              <div className="col-md-6 right mobile-space-remove">
                <div className="box">
                  <h4>Collaboration Built In</h4>
                  <p className="textdesc">
                    We believe true success comes from partnership. That’s why
                    we prioritize open communication, transparency, and customer
                    collaboration. As a locally empowered, globally connected
                    partner, we make working with us simple, flexible, and
                    solution-oriented—turning clients into long-term allies.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* BUILT DIFFERENT */}
        <section id="built-different">
          <div className="container">
            <div className="row">
              <div className="col-lg-6 col-md-12 mobile-space-remove">
                <h5 className="small-head">Built Different</h5>
                <h2 className="main-head">
                  Our DNA: Industrial Roots Future-Ready Vision.
                </h2>
                <p className="textdesc">
                  At Allied Alloy Products, a boiler is more than a machine—it's
                  the heartbeat of production. Every system we build reflects
                  our deep industrial understanding and future-focused mindset.
                  Our DNA blends intelligence, resilience, and sustainability
                  into every solution we deliver.
                </p>
                <div className="icon-list">
                  <div className="icon">
                    <div className="icon-inner">
                      <TbTool />
                    </div>
                  </div>
                  <div className="content">
                    <h4>Precision Engineering</h4>
                    <p className="textdesc">
                      Built to perform with accuracy and minimal maintenance.
                    </p>
                  </div>
                </div>
                <div className="icon-list">
                  <div className="icon">
                    <div className="icon-inner">
                      <IoRocket />
                    </div>
                  </div>
                  <div className="content">
                    <h4>Smart Functionality</h4>
                    <p className="textdesc">
                      Intelligent systems for real-time control and efficiency.
                    </p>
                  </div>
                </div>
                <div className="icon-list">
                  <div className="icon">
                    <div className="icon-inner">
                      <MdTimer />
                    </div>
                  </div>
                  <div className="content">
                    <h4>On-Time Delivery</h4>
                    <p className="textdesc">
                      Strict timelines, zero compromise on quality.
                    </p>
                  </div>
                </div>
                <div className="icon-list">
                  <div className="icon">
                    <div className="icon-inner">
                      <FaHandshakeAngle />
                    </div>
                  </div>
                  <div className="content">
                    <h4>Trusted Partnerships</h4>
                    <p className="textdesc">
                      We grow with clients through integrity and support.
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-lg-6 col-md-12 mobile-space-remove">
                <Image
                  src={OurDNAIndustrialRootsFutureReadyVision}
                  alt="Our DNA Industrial Roots Future Ready Vision"
                />
              </div>
            </div>
          </div>
        </section>
        {/* MISSION & VISION */}
        <section id="mission-vision">
          <div className="container">
            <div className="row">
              <h5 className="small-head">Mission & Vision</h5>
              <h2 className="main-head">
                Vision for Tomorrow. Mission for Today.
              </h2>
            </div>
            <div className="row top">
              <div className="col-md-6 left mobile-space-remove">
                <div className="box">
                  <Image src={vision} alt="Vision" />
                  <div className="content">
                    <h4>Our Vision</h4>
                    <p>
                      To revolutionize industrial heating by becoming the most
                      trusted and innovative provider of intelligent,
                      sustainable, and high-performance boiler systems—globally
                      recognized for engineering precision and long-term value.
                      <br></br>
                      <br></br>
                      We envision a future where energy systems are not only
                      efficient but environmentally responsible, contributing to
                      a cleaner, smarter industrial ecosystem.
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-md-6 right mobile-space-remove">
                <div className="box">
                  <div className="content">
                    <h4>Mission</h4>
                    <p>
                      At Allied Alloy Products, our mission is to deliver
                      intelligent and sustainable thermal solutions that empower
                      industries to operate with greater efficiency,
                      reliability, and environmental responsibility.
                      <br></br>
                      <br></br>
                      We are dedicated to designing and manufacturing
                      high-performance boiler systems that meet the evolving
                      needs of our clients—combining indigenous expertise with
                      modern innovation.
                    </p>
                  </div>
                  <Image src={mission} alt="mission" />
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* WHY ALLIED ALLOY? */}
        <section id="why-allied-alloy">
          <div className="container">
            <div className="row">
              <div className="col-lg-5 col-md-12 left mobile-space-remove">
                <h5 className="small-head">Why Allied Alloy?</h5>
                <h2 className="main-head">
                  What Makes Allied Alloy the Industry’s First Choice
                </h2>
                <p className="textdesc">
                  Allied Alloy is more than a boiler manufacturer—we’re your
                  partner in industrial performance. From rugged builds to
                  custom-engineered systems, we deliver safety, efficiency, and
                  long-term reliability.
                </p>
                <Image src={WhyAlliedAlloy} alt="Why Allied Alloy" />
              </div>
              <div className="col-lg-7 col-md-12 right mobile-space-remove">
                <div className="container">
                  <div className="row">
                    <div className="col-md-6">
                      <div className="box">
                        <h4>Robust Engineering</h4>
                        <p>
                          Built with high-grade materials to withstand extreme
                          pressures and demanding industrial use—engineered to
                          last.
                        </p>
                      </div>
                      <div className="box">
                        <h4>Certified Safety</h4>
                        <p>
                          Complies with IBR, ISO, and global safety standards.
                          Equipped with critical fail-safes and pressure control
                          systems.
                        </p>
                      </div>
                      <div className="box">
                        <h4>End-to-End Support</h4>
                        <p>
                          From design to installation and ongoing service—your
                          boiler partner at every stage.
                        </p>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="box">
                        <h4>Efficient Performance</h4>
                        <p>
                          Optimized for maximum output with minimal fuel. Boost
                          efficiency across gas, oil, or solid fuel systems.
                        </p>
                      </div>
                      <div className="box">
                        <h4>Custom Solutions</h4>
                        <p>
                          Tailored designs for your exact fuel type, output, and
                          plant layout—no one-size-fits-all approach.
                        </p>
                      </div>
                      <div className="box">
                        <h4>Advanced Automation</h4>
                        <p>
                          Integrated smart controls and monitoring for safer,
                          smarter, and more efficient boiler operation.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* INSIDE ALLIED ALLOY */}
        <Gallery />
        {/* WORLDWIDE */}
        <WorldWide />
        {/* QUALITY */}
        <Certified />
        {/* CONTACT US */}
        <ContactUs />
        {/* HELP YOU */}
      </div>
    </>
  );
};

export default page;
