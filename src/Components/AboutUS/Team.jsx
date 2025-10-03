import React from "react";

const teamMembers = [
  {
    name: "Yaw Doe",
    role: "Hahaya",
    image: "2 (20).jpg",
    linkedin: "ddd",
  },
  {
    name: "Mark Doe",
    role: "Senior Developer",
    image: "333 (7).jpeg",
    linkedin: "https://google.com",
  },
  {
    name: "Mark Doe",
    role: "Manager",
    image: "333 (8).jpeg",
  },
  {
    name: "John Doe",
    role: "Team Lead",
    image: "333 (9).jpeg",
  },
  {
    name: "Mohit Singh",
    role: "Web Developer",
    image: "Construct.jpeg",
    linkedin: "http://google.com",
  },
];

const Team = () => {
  return (
    <section className="team-section">
      <div className="team-container">
        <div className="team-header">
          <span className="team-label">Team</span>
          <h2>Our Team</h2>
          <p>
            We specialize in a wide range of construction services, including
            residential, commercial, and industrial projects.
          </p>
        </div>
        <div className="team-grid">
          {teamMembers.map((member, index) => (
            <div className="team-card" key={index}>
              <img src={member.image} alt={member.name} className="team-img" />
              <div className="team-body">
                <h3 className="team-name">{member.name}</h3>
                <p className="team-role">{member.role}</p>
                {member.linkedin && (
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="team-linkedin"
                  >
                    <i className="bi bi-linkedin"></i>
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
