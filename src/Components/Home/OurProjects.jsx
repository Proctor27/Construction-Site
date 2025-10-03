import React from "react";
import { Link } from "react-router-dom";
import parse from "html-react-parser";

const OurProjects = ({ project, slide }) => {
  return (
    <section className="projects-section">
      {project && parse(project)}

      <div className="projects-grid">
        {Array.isArray(slide) &&
          slide.map(({ id, img, title, sdesc }) => (
            // {slide.map((project) => (
            <div className="projects-card" key={id}>
              <img
                src={img || "/default-image.jpg"}
                alt={title}
                className="projects-img"
              />
              <div className="projects-info">
                <h3 className="projects-title">{title}</h3>
                <div className="projects-description">
                  <p>{sdesc}</p>
                  <Link to={`/project/${id}`} className="projects-btn">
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

export default OurProjects;
