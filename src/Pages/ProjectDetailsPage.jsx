import React, { Fragment, useEffect } from "react";
import Navbar from "../Components/Common/Navbar";

import Footer from "../Components/Common/Footer";
import HeroProject from "../Components/ProjectDetails/HeroProject";
import ProjectDetails from "../Components/ProjectDetails/ProjectDetails";
import Testimonials from "../Components/Home/Testimonials";

const ProjectDetailsPage = () => {
  return (
    <Fragment>
      <Navbar />
      <HeroProject />
      <ProjectDetails />
      <Testimonials />

      <Footer />
    </Fragment>
  );
};

export default ProjectDetailsPage;
