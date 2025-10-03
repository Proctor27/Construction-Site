import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
// import { Link } from "react-router-dom";
import parse from "html-react-parser";
const Hero = ({ hero }) => {
  useEffect(() => {
    AOS.init({ duration: 1200 });
  }, []);

  return parse(hero);

  // <section className="hero-section">
  //   <div className="hero-overlay">
  //     <div className="hero-container">
  //       <div className="hero-content" data-aos="fade-up">
  //         <span
  //           className="hero-welcome"
  //           data-aos="fade-up"
  //           data-aos-delay="100"
  //         >
  //           Welcome Amazing Constructions
  //         </span>
  //         <h1 data-aos="fade-up" data-aos-delay="200">
  //           Crafting dreams with <br /> precision and excellence.
  //         </h1>
  //         <p data-aos="fade-up" data-aos-delay="400">
  //           We excel at transforming visions into reality through
  //           outstanding craftsmanship and precise attention to detail. With
  //           years of experience and a dedication to quality.
  //         </p>
  //         <div
  //           className="hero-buttons"
  //           data-aos="fade-up"
  //           data-aos-delay="600"
  //         >
  //           <Link to="/Contact" className="btn btn-primary large">
  //             Contact Now
  //           </Link>
  //           <Link to="/Project" className="btn btn-secondary large ms-2">
  //             View Projects
  //           </Link>
  //         </div>
  //       </div>
  //     </div>
  //   </div>
  // </section>
};

export default Hero;
