import React from "react";
import parse from "html-react-parser";
const reasons = [
  {
    title: "Innovative Engineering",
    description:
      "We integrate advanced technologies and creative design to deliver efficient, future-ready structures.",
    icon: "/ccc.jpeg",
  },
  {
    title: "Safety First Culture",
    description:
      "Every project begins and ends with safety. Our teams commit to best practices that protect lives and property.",
    icon: "/c (6).jpeg",
  },
  {
    title: "Client-Centered Approach",
    description:
      "We collaborate closely with clients to ensure every detail reflects their vision, values, and goals.",
    icon: "/c (2).jpeg",
  },
];

const WhyChooseUs = ({ choose }) => {
  return (
    <section className="why-section">
      <div className="why-container">
        {choose && parse(choose)}
        <div className="why-grid">
          {reasons.map((reason, index) => (
            <div className="why-card" key={index}>
              <div className="why-icon">
                <img src={reason.icon} alt={reason.title} />
              </div>
              <h3 className="why-title">{reason.title}</h3>
              <p className="why-description">{reason.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
