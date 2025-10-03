import React, { Fragment, useEffect, useState } from "react";
import Navbar from "../Components/Common/Navbar";

import Footer from "../Components/Common/Footer";

import HeroProject from "../Components/Projects/HeroProject";
import OurProjects from "../Components/Home/OurProjects";
import axios from "axios";
import AppUrl from "../api/AppUrl";
const ProjectPage = () => {
  const [ProjectSlide, setProjectSlide] = useState([]);
  const [project, setProject] = useState("");
  useEffect(() => {
    window.scrollTo(0, 0);
    axios
      .get(AppUrl.SiteInfo)
      .then((response) => {
        if (response.status === 200) {
          const data = response.data[0];

          setProject(data.projects);
        }
      })
      .catch((error) => {
        console.error("Failed to fetch SiteInfo:", error);
      });
    axios
      .get(AppUrl.Project)
      .then((response) => {
        if (response.status === 200) {
          setProjectSlide(response.data);
        }
      })
      .catch((error) => {
        console.error("Failed to fetch Project content:", error);
      });
  }, []);
  return (
    <Fragment>
      <Navbar />
      <HeroProject />
      <OurProjects project={project} slide={ProjectSlide} />

      <Footer />
    </Fragment>
  );
};

export default ProjectPage;
