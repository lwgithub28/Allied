import React from "react";
type Breadcrumb = {
  label: string;
  href?: string;
};

type Props = {
  title: string;
  description?: string;
  breadcrumb?: Breadcrumb[];
};
const comonbanner = ({ title, description, breadcrumb }: Props) => {
  return (
    <section id="common-banner" className="bgimg">
      <div className="container">
        <div className="row">
          <h1>{title}</h1>
          {description && <p className="textdesc">{description}</p>}

          {breadcrumb && (
            <ul className="breadcrumb">
              {breadcrumb.map((item, i) => (
                <li
                  key={i}
                  className={i === breadcrumb.length - 1 ? "active" : ""}
                >
                  {item.href ? (
                    <a href={item.href}>{item.label}</a>
                  ) : (
                    item.label
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
};

export default comonbanner;
