import React, { Fragment, useEffect, useState } from "react";
import Navbar from "../Components/Common/Navbar";
import Hero from "../Components/Home/Hero";
import Footer from "../Components/Common/Footer";
import AboutUs from "../Components/Home/AboutUs";
import Services from "../Components/Home/Services";
import WhyChooseUs from "../Components/Home/WhyChooseUs";
import OurProjects from "../Components/Home/OurProjects";
import Testimonials from "../Components/Home/Testimonials";
import Blog from "../Components/Home/Blog";
import axios from "axios";
import AppUrl from "../api/AppUrl";

const HomePage = () => {
  const [hero, setHero] = useState("");
  const [about, setAbout] = useState("");
  const [blog, setBlog] = useState("");
  const [project, setProject] = useState("");
  const [service, setServices] = useState("");
  const [testimonials, setTestimonials] = useState("");
  const [choose, setChoose] = useState("");
  const [ProjectSlide, setProjectSlide] = useState([]);
  const [serviceSlide, setServiceSlide] = useState([]);

 useEffect(() => {
  window.scrollTo(0, 0);

  axios.get(AppUrl.SiteInfo)
    .then((response) => {
      if (response.status === 200) {
        const data = response.data[0];
        setHero(data.hero);
        setAbout(data.aboutus);
        setBlog(data.blog);
        setProject(data.projects);
        setServices(data.services);
        setTestimonials(data.testimonials);
        setChoose(data.choose);
      }
    })
    .catch((error) => {
      console.error("Failed to fetch SiteInfo:", error);
    });

  axios.get(AppUrl.Project)
    .then((response) => {
      if (response.status === 200) {
        setProjectSlide(response.data);
      }
    })
    .catch((error) => {
      console.error("Failed to fetch Project content:", error);
    });

     axios.get(AppUrl.Service)
    .then((response) => {
      if (response.status === 200) {
        setServiceSlide(response.data);
      }
    })
    .catch((error) => {
      console.error("Failed to fetch Service content:", error);
    });
}, []); //empty dependencies to prevent infinite loop

  return (
    <Fragment>
      <Navbar />
      <Hero hero={hero} />
      <AboutUs about={about} />
      <Services service={service} sliding={serviceSlide} />
      <WhyChooseUs choose={choose} />
      <OurProjects project={project} slide={ProjectSlide} />
      <Testimonials testimonials1={testimonials} />
      <Blog blog={blog} />
      <Footer />
    </Fragment>
  );
};

export default HomePage;
