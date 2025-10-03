import React from "react";
import { Link } from "react-router-dom";
import parse from "html-react-parser";
const Services = ({ service,sliding }) => {
  const services = [
    {
      id: 13,
      title: "Shail",
      description: "shailtest",
      image:
        "https://urbenedge.liveprojectlab.in/uploads/services/small/175804053513.jpg",
    },
    {
      id: 5,
      title: "두레Specialty Construction",
      description:
        "Specialty construction is a niche sector within the construction industry that focuses on projects requiring specialized skills, materials, and techniques.",
      image:
        "https://urbenedge.liveprojectlab.in/uploads/services/small/17569138845.jpg",
    },
    {
      id: 4,
      title: "Industrial Construction",
      description:
        "Industrial construction is a specialized sector within the construction industry that focuses on the design, development, and construction of facilities for industrial use.",
      image:
        "https://urbenedge.liveprojectlab.in/uploads/services/small/17383938204.jpg",
    },
    {
      id: 3,
      title: "Building Construction",
      description:
        "Building construction is a broad and essential sector within the construction industry that focuses on the creation of structures designed for human occupancy and use.",
      image:
        "https://urbenedge.liveprojectlab.in/uploads/services/small/17383937823.jpg",
    },
  ];

  return (
    <section className="services-section">
      {service && parse(service)}
      <div className="services-grid">
        {sliding.map((service) => (
          <div className="services-card" key={service.id}>
            <img
              src={service.img}
              alt={service.title}
              className="services-img"
            />
            <div className="services-info">
              <h3 className="services-title">{service.title}</h3>
              <div className="services-description">
                <p>{service.sdesc}</p>
                <Link to="Construction" className="projects-btn">
                  Read More
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
