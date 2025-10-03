import React from "react";

const services = [
  { id: 13, name: "Shail" },
  { id: 5, name: "두레Specialty Construction" },
  { id: 4, name: "Industrial Construction" },
  { id: 3, name: "Building Construction" },
  { id: 2, name: "Residential Construction" },
  { id: 1, name: "Corporate Construction" },
];
const ProjectDetails = () => {
  return (
    <section className="details-section">
      <div className="details-container">
        <div className="details-layout">
          {/* Sidebar */}
          <aside className="details-sidebar">
            <div className="premium-card">
              <h3 className="premium-title">Our Services</h3>
              <ul className="premium-list">
                {services.map((service) => (
                  <li key={service.id}>
                    <a href={`/service/${service.id}`}>
                      <span className="premium-icon">➤</span>
                      {service.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          {/* Main Content */}
          <main className="details-content">
            <div className="details-image">
              <img
                src="https://urbenedge.liveprojectlab.in/uploads/services/large/17569138845.jpg"
                alt="두레Specialty Construction"
              />
            </div>
            <h3 className="details-title">두레Specialty Construction</h3>
            <div className="details-description">
              <p>
                Specialty construction is a niche sector within the construction
                industry that focuses on projects requiring specialized skills,
                materials, and techniques...
              </p>
              <p>
                This sector covers a wide range of construction activities,
                including historic preservation, seismic retrofitting,
                custom-designed structures, and the installation of specialized
                systems in buildings.
              </p>
              <p>
                One of the defining features of specialty construction is its
                focus on addressing specific challenges that go beyond the scope
                of traditional construction methods...
              </p>
              <p>
                Similarly, seismic retrofitting involves strengthening existing
                buildings to withstand earthquakes, which requires specialized
                engineering and construction techniques.
              </p>
              <p>
                Specialty construction often involves close collaboration
                between architects, engineers, craftsmen, and other specialists
                to achieve the desired outcome...
              </p>
              <p>
                As a result, specialty construction is typically characterized
                by a high level of customization and innovation, with each
                project presenting its own set of challenges and solutions.
              </p>
            </div>
          </main>
        </div>
      </div>
    </section>
  );
};

export default ProjectDetails;
