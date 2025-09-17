"use client";
import Image from "next/image";
import IsoCertifiedCompany from "../assests/iso-certified-company.webp";
import ibr from "../assests/ibr.webp";
import ASME from "../assests/ASME.webp";
import Conformité from "../assests/Conformité.webp";
import "./style.css";
const worldwide = () => {
  return (
    <>
      <section id="quality">
        <div className="container">
          <div className="row">
            <div className="col-lg-4 col-md-12 mobile-space-remove">
              <h5 className="small-head">Quality</h5>
              <h2 className="main-head">Globally Certified Boilers</h2>
              <p className="textdesc">
                We build every boiler to meet the world’s most rigorous quality
                and safety standards—because your operations demand nothing
                less.
              </p>
            </div>
            <div className="col-lg-8 col-md-12 mobile-space-remove right">
              <div className="icon-group">
                <Image
                  src={IsoCertifiedCompany}
                  alt="Iso Certified Company"
                  className="IsoCertifiedCompany"
                />
                <Image src={ibr} alt="ibr" className="ibr" />
                <Image src={ASME} alt="ASME" className="ASME" />
                <Image
                  src={Conformité}
                  alt="Conformité"
                  className="Conformité"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default worldwide;
