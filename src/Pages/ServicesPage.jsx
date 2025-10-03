import React, { Fragment, useEffect } from "react";
import Navbar from "../Components/Common/Navbar";

import Footer from "../Components/Common/Footer";

import OursERVICE from "../Components/SERVICES/sERVICES.JSX";
import HeroService from "../Components/SERVICES/HeroService";

const ServicesPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  });
  return (
    <Fragment>
      <Navbar />
      <HeroService />
      <OursERVICE />
      <Footer />
    </Fragment>
  );
};

export default ServicesPage;
