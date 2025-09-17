import React from "react";

const funfact = () => {
  return (
    <>
      <section id="funfacts">
        <div className="container">
          <div className="row">
            <div className="col-lg-3 col-md-6 col-sm-6 col-6 mobile-space-remove tablet-space-remove left">
              <div className="fun-fact-box">
                <h2 className="main-head">
                  900<span>+</span>
                </h2>
                <p className="textdesc">Global Trust, Proven Boilers</p>
              </div>
            </div>
            <div className="col-lg-3 col-md-6 col-sm-6 col-6 mobile-space-remove tablet-space-remove right">
              <div className="fun-fact-box">
                <h2 className="main-head">
                  540<span>+</span>
                </h2>
                <p className="textdesc">Our Customers. Our Partners.</p>
              </div>
            </div>
            <div className="col-lg-3 col-md-6 col-sm-6 col-6 mobile-space-remove tablet-space-remove left">
              <div className="fun-fact-box">
                <h2 className="main-head">
                  25<span>+</span>
                </h2>
                <p className="textdesc">Serving in 25+ Countries</p>
              </div>
            </div>
            <div className="col-lg-3 col-md-6 col-sm-6 col-6 mobile-space-remove tablet-space-remove right">
              <div className="fun-fact-box">
                <h2 className="main-head">
                  192,000<span>+</span>
                </h2>
                <p className="textdesc">Sq. Feet Factory Premises</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default funfact;
