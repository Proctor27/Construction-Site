import React, { Fragment, useEffect, useState } from "react";
import Navbar from "../Components/Common/Navbar";

import AboutUs from "../Components/Home/AboutUs";
import Footer from "../Components/Common/Footer";
import HeroABout from "../Components/AboutUS/HeroABout";
import Testimonials from "../Components/Home/Testimonials";
import Team from "../Components/AboutUS/Team";
import axios from "axios";
import AppUrl from "../api/AppUrl";

const AboutUsPage = () => {
  const [about, setAbout] = useState("");
  const [testimonials, setTestimonials] = useState("");
  useEffect(() => {
    window.scrollTo(0, 0);
    axios
      .get(AppUrl.SiteInfo)
      .then((response) => {
        if (response.status === 200) {
          const jsonData2 = response.data[0]["aboutus"];

          const jsonData6 = response.data[0]["testimonials"];

          setAbout(jsonData2);

          setTestimonials(jsonData6);
        }
      })
      .catch((error) => {
        console.error("Failed to fetch About Us content:", error);
        this.setState({ loading: false });
      });
  });
  return (
    <Fragment>
      <Navbar />
      <HeroABout />

      <AboutUs about={about} />
      <Team />
      <Testimonials testimonials1={testimonials} />
      <Footer />
    </Fragment>
  );
};

export default AboutUsPage;
