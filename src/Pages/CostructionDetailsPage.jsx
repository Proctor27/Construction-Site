import React, { Fragment, useEffect } from "react";
import Navbar from "../Components/Common/Navbar";

import Footer from "../Components/Common/Footer";

import HeroConstruct from "../Components/ConstructionDetails/HeroConstruct";
import Testimonials from "../Components/Home/Testimonials";
import Details from "../Components/ConstructionDetails/Details";

const CostructionDetailsPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  });
  return (
    <Fragment>
      <Navbar />
      <HeroConstruct />
      <Details />
      <Testimonials />

      <Footer />
    </Fragment>
  );
};

export default CostructionDetailsPage;
