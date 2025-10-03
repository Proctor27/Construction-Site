import React, { useState } from "react";
import parse from "html-react-parser";
const testimonials = [
  {
    name: "Shivani",
    role: "CTO",
    image:
      "https://urbenedge.liveprojectlab.in/uploads/testimonials/17383942924.jpg",
    feedback:
      "SAASA delivered outstanding results. Their professionalism, attention to detail, and quality commitment were unmatched.",
  },
  {
    name: "Rani",
    role: "Developer",
    image:
      "https://urbenedge.liveprojectlab.in/uploads/testimonials/17383942613.jpg",
    feedback:
      "Working with SAASA was seamless. Their team was responsive, skilled, and truly collaborative throughout the project.",
  },
  {
    name: "Mohit",
    role: "Engineer",
    image:
      "https://urbenedge.liveprojectlab.in/uploads/testimonials/17383942432.jpg",
    feedback:
      "SAASA exceeded expectations. From planning to execution, they brought innovation and precision to every step.",
  },
  {
    name: "Aisha",
    role: "Architect",
    image:
      "https://urbenedge.liveprojectlab.in/uploads/testimonials/17383942432.jpg",
    feedback:
      "Their design and delivery were flawless. SAASA’s team is a benchmark for excellence in construction.",
  },
  {
    name: "Kabir",
    role: "Project Manager",
    image:
      "https://urbenedge.liveprojectlab.in/uploads/testimonials/17383942432.jpg",
    feedback:
      "SAASA’s execution was timely and precise. They truly understand how to deliver complex projects with ease.",
  },
];

const Testimonials = ({ testimonials1 }) => {
  const [activeGroup, setActiveGroup] = useState(0);
  const groupSize = 3;
  const totalGroups = Math.ceil(testimonials.length / groupSize);

  const getVisibleTestimonials = () => {
    const start = activeGroup * groupSize;
    return testimonials.slice(start, start + groupSize);
  };

  return (
    <section className="testimonial-section">
      <div className="testimonial-container">
        {testimonials1 && parse(testimonials1)}

        <div className="testimonial-grid">
          {getVisibleTestimonials().map((t, index) => (
            <div className="testimonial-card" key={index}>
              <div className="testimonial-icon">
                <img src={t.image} alt={t.name} />
              </div>
              <h3 className="testimonial-title">{t.name}</h3>
              <p className="testimonial-role">{t.role}</p>
              <p className="testimonial-feedback">{t.feedback}</p>
            </div>
          ))}
        </div>

        <div className="testimonial-dots">
          {Array.from({ length: totalGroups }).map((_, index) => (
            <span
              key={index}
              className={`dot ${index === activeGroup ? "active" : ""}`}
              onClick={() => setActiveGroup(index)}
            ></span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
