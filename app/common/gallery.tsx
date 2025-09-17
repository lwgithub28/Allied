"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import "./style.css";
import gallery1 from "../assests/gallery1.webp";
import gallery2 from "../assests/gallery2.webp";
import gallery3 from "../assests/gallery3.webp";
const gallery = () => {
  return (
    <>
      <section id="inside-allied-alloy">
        <div className="container">
          <div className="row">
            <h5 className="small-head">Inside Allied Alloy</h5>
            <h2 className="main-head">Our Galley</h2>
          </div>
        </div>
        <div className="container-fluid p-0 no-x-scroll">
          <div className="row">
            <div className="col-md-4">
              <Image src={gallery1} alt="gallery1" />
            </div>
            <div className="col-md-4">
              <Image src={gallery2} alt="gallery2" />
            </div>
            <div className="col-md-4">
              <Image src={gallery3} alt="gallery3" />
            </div>
          </div>
          <div className="row">
            <Link className="common-btn" href="/gallery">
              <button>View Full Gallery</button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default gallery;
