import React, { Fragment, useEffect } from "react";
import Navbar from "../Components/Common/Navbar";

import Footer from "../Components/Common/Footer";

import Heroblog from "../Components/Blog/Heroblog";
import Blog from "../Components/Home/Blog";

const BlogPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  });
  return (
    <Fragment>
      <Navbar />
      <Heroblog />
      <Blog />

      <Footer />
    </Fragment>
  );
};

export default BlogPage;
