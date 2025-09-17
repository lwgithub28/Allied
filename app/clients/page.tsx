import "./style.css";
import Image from "next/image";
import Link from "next/link";
import CommonBanner from "../common/comonbanner";
import kuantumpapers from "../assests/kuantum papers.webp";
import aggarwalwoodcrafts from "../assests/aggarwal wood crafts.webp";
import balrampurchinimillslimited from "../assests/balrampur chini mills limited.webp";
import bilt from "../assests/bilt.webp";
import bajajHindustan from "../assests/bajaj industan.webp";
import BharatStarch from "../assests/bharat starch.webp";
import BirlaSugar from "../assests/Birla-Sugar.webp";
import BioCorn from "../assests/bio-corn.webp";
import zircon from "../assests/zircon.webp";
import cimmco from "../assests/cimmco.webp";
import DCMSHRIRAM from "../assests/DCM-SHRIRAM.webp";
import DSCL from "../assests/DSCL.webp";
import dhampur from "../assests/dhampur.webp";
import duncangoenka from "../assests/duncan goenka.webp";
import dwarikesh from "../assests/dwarikesh.webp";
import foosterwheelar from "../assests/foster wheeler india.webp";
import AdityaBirlaGrasim from "../assests/Aditya_Birla_Grasim.webp";
import IITKharagpur from "../assests/IIT_Kharagpur.webp";
import harinagar from "../assests/harinagar.webp";
import ISGEC from "../assests/ISGEC.webp";
import jp from "../assests/j&p.webp";
import jktyre from "../assests/jk-tyre.webp";
import kmsugarmills from "../assests/kmsugar-mills.webp";
import KalpataruPowerTransmissionLimited from "../assests/Kalpataru Power Transmission Limited.webp";
import kci from "../assests/kci.webp";
import kesarenterpricises from "../assests/kesar-enterpricises.webp";
import KTkinetics from "../assests/KT_kinetics.webp";
import lakshmisugarmills from "../assests/lakshmi-sugar-mills.webp";
import mahaan from "../assests/mahaan.webp";
import marutipapers from "../assests/maruti-papers.webp";
import metalwarecorporation from "../assests/metal-ware-corporation.webp";
import Modienterprises from "../assests/Modi-enterprises.webp";
import AP from "../assests/ap.webp";
import NarindraGroupOfIndustries from "../assests/narindra group of industries.webp";
import NSC from "../assests/NSC.webp";
import NuchemLimited from "../assests/nuchem limited.webp";
import occl from "../assests/occl.webp";
import oilandgasplant from "../assests/oil and gas plant.webp";
import oswaloverseas from "../assests/oswal overseas.webp";
import pamwitissues from "../assests/pamwi tissues.webp";
import piccadily from "../assests/piccadily.webp";
import punjabchemicals from "../assests/punjab chemicals.webp";
import RanaSugarsLimited from "../assests/Rana Sugars Limited.webp";
import rosasugarworks from "../assests/rosa sugar works.webp";
import satialogo from "../assests/satia-logo.webp";
import sarayaindustries from "../assests/saraya-industries.webp";
import sbecsugar from "../assests/sbec sugar.webp";
import shakumbharisugar from "../assests/shakumbhari sugar.webp";
import shantiboilers from "../assests/shanti boilers.webp";
import shreyans from "../assests/shreyans group.webp";
import shadilalenterprises from "../assests/shadilal enterprises.webp";
import specialsteellogo from "../assests/specialsteel_logo.webp";
import starpaper from "../assests/star paper.webp";
import italexvinylflooring from "../assests/italex vinyl flooring.webp";
import ACCLimitedlogo from "../assests/ACC_Limited_logo.webp";
import theoudhsugarmills from "../assests/the oudh sugar mills.webp";
import pragbosmi from "../assests/prag bosmi.webp";
import saraswatisugarmills from "../assests/saraswati sugar mills.webp";
import theseksarlagroup from "../assests/the seksarla group.webp";
import simbhaolisugars from "../assests/simbhaoli sugars.webp";
import Thyssenkrupp from "../assests/Thyssenkrupp.webp";
import triveni from "../assests/triveni.webp";
import UpperGangesSugarIndustriesLimited from "../assests/Upper-Ganges-Sugar-&-Industries-Limited.webp";
import mahayogiorganics from "../assests/mahayogi organics.webp";
// Clients Data
const clients = [
  { src: kuantumpapers, alt: "kuantumpapers", title: "kuantumpapers" },
  {
    src: aggarwalwoodcrafts,
    alt: "aggarwalwoodcrafts",
    title: "aggarwalwoodcrafts",
  },
  {
    src: balrampurchinimillslimited,
    alt: "balrampurchinimillslimited",
    title: "balrampurchinimillslimited",
  },
  { src: bilt, alt: "bilt", title: "bilt", className: "bilt" },
  { src: bajajHindustan, alt: "bajajHindustan", title: "bajajHindustan" },
  { src: BharatStarch, alt: "Bharat Starch", title: "Bharat Starch" },
  {
    src: BirlaSugar,
    alt: "Birla-Sugar",
    title: "Birla-Sugar",
    className: "Birla-Sugar",
  },
  { src: BioCorn, alt: "Bio-Corn", title: "Bio-Corn", className: "BioCorn" },
  { src: zircon, alt: "zircon", title: "zircon" },
  { src: cimmco, alt: "cimmco", title: "cimmco", className: "cimmco" },
  {
    src: DCMSHRIRAM,
    alt: "DCM-SHRIRAM",
    title: "DCM-SHRIRAM",
    className: "DCMSHRIRAM",
  },
  { src: DSCL, alt: "DSCL", title: "DSCL", className: "DSCL" },
  { src: dhampur, alt: "dhampur", title: "dhampur", className: "dhampur" },
  {
    src: duncangoenka,
    alt: "duncangoenka",
    title: "duncangoenka",
    className: "duncangoenka",
  },
  {
    src: dwarikesh,
    alt: "dwarikesh",
    title: "dwarikesh",
    className: "dwarikesh",
  },
  {
    src: foosterwheelar,
    alt: "foosterwheelar",
    title: "foosterwheelar",
    className: "foosterwheelar",
  },
  {
    src: AdityaBirlaGrasim,
    alt: "Aditya_Birla_Grasim",
    title: "Aditya_Birla_Grasim",
    className: "Aditya_Birla_Grasim",
  },
  {
    src: IITKharagpur,
    alt: "IIT_Kharagpur",
    title: "IIT_Kharagpur",
    className: "IIT_Kharagpur",
  },
  {
    src: harinagar,
    alt: "harinagar",
    title: "harinagar",
    className: "harinagar",
  },
  { src: ISGEC, alt: "ISGEC", title: "ISGEC", className: "ISGEC" },
  { src: jp, alt: "jp", title: "jp", className: "jp" },
  { src: jktyre, alt: "jk-tyre", title: "jk-tyre", className: "jktyre" },
  {
    src: kmsugarmills,
    alt: "kmsugarmills",
    title: "kmsugarmills",
    className: "kmsugarmills",
  },
  {
    src: KalpataruPowerTransmissionLimited,
    alt: "Kalpataru-Power-Transmission-Limited",
    title: "Kalpataru-Power-Transmission-Limited",
    className: "Kalpataru-Power-Transmission-Limited",
  },
  {
    src: kci,
    alt: "kci",
    title: "kci",
    className: "kci",
  },
  {
    src: kesarenterpricises,
    alt: "kesar-enterpricises",
    title: "kesar-enterpricises",
    className: "kesar-enterpricises",
  },
  {
    src: KTkinetics,
    alt: "KT_kinetics",
    title: "KT_kinetics",
    className: "KT_kinetics",
  },
  {
    src: lakshmisugarmills,
    alt: "lakshmi-sugar-mills",
    title: "lakshmi-sugar-mills",
    className: "lakshmi-sugar-mills",
  },
  { src: mahaan, alt: "mahaan", title: "mahaan", className: "mahaan" },
  {
    src: marutipapers,
    alt: "maruti-papers",
    title: "maruti-papers",
    className: "maruti-papers",
  },
  {
    src: metalwarecorporation,
    alt: "metalware-corporation",
    title: "metalware-corporation",
    className: "metalware-corporation",
  },
  {
    src: Modienterprises,
    alt: "Modi-enterprises",
    title: "Modi-enterprises",
    className: "Modi-enterprises",
  },
  {
    src: AP,
    alt: "AP",
    title: "AP",
    className: "AP",
  },
  {
    src: NarindraGroupOfIndustries,
    alt: "Narindra Group Of Industries",
    title: "Narindra Group Of Industries",
    className: "Narindra-Group-Of-Industries",
  },
  {
    src: NSC,
    alt: "NSC",
    title: "NSC",
    className: "NSC",
  },
  {
    src: NuchemLimited,
    alt: "Nuchem Limited",
    title: "Nuchem Limited",
    className: "Nuchem-Limited",
  },
  {
    src: occl,
    alt: "occl",
    title: "occl",
    className: "occl",
  },
  {
    src: oilandgasplant,
    alt: "oil and gas plant",
    title: "oil and gas plant",
    className: "oil-and-gas-plant",
  },
  {
    src: oswaloverseas,
    alt: "oswal overseas",
    title: "oswal overseas",
    className: "oswaloverseas",
  },
  {
    src: pamwitissues,
    alt: "pamwi tissues",
    title: "pamwi tissues",
    className: "pamwitissues",
  },
  {
    src: piccadily,
    alt: "piccadily",
    title: "piccadily",
    className: "piccadily",
  },
  {
    src: punjabchemicals,
    alt: "punjab chemicals",
    title: "punjab chemicals",
    className: "punjabchemicals",
  },
  {
    src: RanaSugarsLimited,
    alt: "Rana Sugars Limited",
    title: "Rana Sugars Limited",
    className: "RanaSugarsLimited",
  },
  {
    src: rosasugarworks,
    alt: "rosa sugar works",
    title: "rosa sugar works",
    className: "rosasugarworks",
  },
  {
    src: satialogo,
    alt: "satialogo",
    title: "satialogo",
    className: "satialogo",
  },
  {
    src: sarayaindustries,
    alt: "saraya industries",
    title: "saraya industries",
    className: "sarayaindustries",
  },
  {
    src: sbecsugar,
    alt: "sbecsugar",
    title: "sbecsugar",
    className: "sbecsugar",
  },
  {
    src: shakumbharisugar,
    alt: "shakumbhari sugar",
    title: "shakumbhari sugar",
    className: "shakumbharisugar",
  },
  {
    src: shantiboilers,
    alt: "shanti boilers",
    title: "shanti boilers",
    className: "shantiboilers",
  },
  {
    src: shreyans,
    alt: "shreyans",
    title: "shreyans",
    className: "shreyans",
  },
  {
    src: shadilalenterprises,
    alt: "shadilal enterprises",
    title: "shadilal enterprises",
    className: "shadilalenterprises",
  },
  {
    src: specialsteellogo,
    alt: "specialsteel-logo",
    title: "specialsteel-logo",
    className: "specialsteellogo",
  },
  {
    src: starpaper,
    alt: "star paper",
    title: "star paper",
    className: "starpaper",
  },
  {
    src: italexvinylflooring,
    alt: "italex vinyl flooring",
    title: "italex vinyl flooring",
    className: "italexvinylflooring",
  },
  {
    src: ACCLimitedlogo,
    alt: "ACC Limited logo",
    title: "ACC Limited logo",
    className: "ACCLimitedlogo",
  },
  {
    src: theoudhsugarmills,
    alt: "the oudh sugar mills",
    title: "the oudh sugar mills",
    className: "theoudhsugarmills",
  },
  {
    src: pragbosmi,
    alt: "pragbosmi",
    title: "pragbosmi",
    className: "pragbosmi",
  },
  {
    src: saraswatisugarmills,
    alt: "saraswati sugar mills",
    title: "saraswati sugar mills",
    className: "saraswatisugarmills",
  },
  {
    src: theseksarlagroup,
    alt: "the seksarla group",
    title: "the seksarla group",
    className: "theseksarlagroup",
  },
  {
    src: simbhaolisugars,
    alt: "simbhaoli sugars",
    title: "simbhaoli sugars",
    className: "simbhaolisugars",
  },
  {
    src: Thyssenkrupp,
    alt: "Thyssenkrupp",
    title: "Thyssenkrupp",
    className: "Thyssenkrupp",
  },
  {
    src: triveni,
    alt: "triveni",
    title: "triveni",
    className: "triveni",
  },
  {
    src: UpperGangesSugarIndustriesLimited,
    alt: "Upper Ganges Sugar Industries Limited",
    title: "Upper Ganges Sugar Industries Limited",
    className: "UpperGangesSugarIndustriesLimited",
  },
  {
    src: mahayogiorganics,
    alt: "maha yogi organics",
    title: "maha yogi organics",
    className: "mahayogiorganics",
  },
];
const page = () => {
  return (
    <>
      <div id="clients">
        {/* BANNER */}
        <CommonBanner
          title="Clients"
          description="Since 1970, we’ve been proud to earn the trust of leading brands and institutions, building lasting relationships founded on excellence and integrity."
          breadcrumb={[
            { label: "Home", href: "/" },
            { label: "/" },
            { label: "Clients" },
          ]}
        />
        {/* OUR VALUED CLIENTS */}
        <section id="our-valued-clients" className="bgimg">
          <div className="container">
            <div className="row">
              <h5 className="small-head">Clients</h5>
              <h2 className="main-head">Our Valued Clients</h2>
              <p className="textdesc">
                Over the years, we’ve had the privilege of working with an
                exceptional range of companies and organizations. Each client
                represents our dedication to delivering outstanding service,
                consistent quality, and long-lasting relationships.
              </p>
            </div>
            <div className="row all-clients">
              {clients.map((client, index) => (
                <div className="col-lg-3 col-md-6 col-6" key={index}>
                  <div className="client-box">
                    <Image
                      src={client.src}
                      alt={client.alt}
                      title={client.title}
                      className={client.className || ""}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
        {/* CTA */}
        <section id="cta">
          <div className="container bgimg">
            <div className="row">
              <h2 className="main-head">
                Join Our Growing List of Satisfied Clients
              </h2>
              <p className="textdesc">
                Trusted by leading brands for over 50 years, we deliver quality
                and results you can count on.
              </p>
              <Link className="common-btn" href="/contact-us">
                <button>Contact Us</button>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default page;
