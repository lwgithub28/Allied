"use client";
import Image from "next/image";
import world from "../assests/world.webp";
import "./style.css";
const worldwide = () => {
  return (
    <>
      <section id="worldwide">
        <div className="container">
          <div className="row">
            <h5 className="small-head">Fieldwork</h5>
            <h2 className="main-head">Global Presence</h2>
            <Image src={world} alt="world" />
            <div className="top-coutries">
              <h3>Top Countries</h3>
              <ol>
                <li>India</li>
                <li>Australia </li>
                <li>Thailand</li>
                <li>Kenya</li>
              </ol>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default worldwide;
