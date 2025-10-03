import React from "react";

const OursERVICE = () => {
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
    {
      id: 3,
      title: "Residential Construction",
      description:
        "Residential construction is a fundamental sector within the construction industry, dedicated to creating living spaces that meet the diverse needs of individuals and families",
      image:
        "https://urbenedge.liveprojectlab.in/uploads/services/small/17383937522.jpg",
    },
    {
      id: 4,
      title: "Corporate Construction",
      description:
        "Corporate construction is a specialized sector within the construction industry that focuses on developing and constructing buildings and facilities designed for business operations.",
      image:
        "https://urbenedge.liveprojectlab.in/uploads/services/small/17383936921.jpg",
    },
  ];

  return (
    <section className="services-section">
      <div className="services-header">
        <span className="services-label">Our Services</span>
        <h2>Our Construction Services</h2>
        <p>
          We offer a diverse array of construction services, spanning
          residential, commercial, and industrial projects.
        </p>
      </div>
      <div className="SERVICEservices-grid">
        {services.map((service) => (
          <div className="services-card" key={service.id}>
            <img
              src={service.image}
              alt={service.title}
              className="services-img"
            />
            <div className="services-info">
              <h3 className="services-title">{service.title}</h3>
              <div className="services-description">
                <p>{service.description}</p>
                <a className="services-btn" href={`/service/${service.id}`}>
                  Read More
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default OursERVICE;
