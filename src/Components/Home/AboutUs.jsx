import React, { Fragment } from "react";
import parse from "html-react-parser";

const AboutUs = ({ about }) => {
  return parse(about);
};

export default AboutUs;
