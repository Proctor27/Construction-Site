import React, { Fragment } from "react";
import HomePage from "../Pages/HomePage";
import { Route, Routes } from "react-router-dom";
import AboutUsPage from "../Pages/AboutUsPage";
import ServicesPage from "../Pages/ServicesPage";
import ProjectPage from "../Pages/ProjectPage";
import BlogPage from "../Pages/BlogPage";
import ContactUsPage from "../Pages/ContactUsPage";
import CostructionDetailsPage from "../Pages/CostructionDetailsPage";
import ProjectDetailsPage from "../Pages/ProjectDetailsPage";

const AppRoute = () => {
  return (
    <Fragment>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/About" element={<AboutUsPage />} />
        <Route path="/Services" element={<ServicesPage />} />
        <Route path="/Project" element={<ProjectPage />} />
        <Route path="/Blog" element={<BlogPage />} />
        <Route path="/Contact" element={<ContactUsPage />} />
        <Route path="/Construction" element={<CostructionDetailsPage />} />
        <Route path="/ProjectDetails" element={<ProjectDetailsPage />} />
      </Routes>
    </Fragment>
  );
};

export default AppRoute;
