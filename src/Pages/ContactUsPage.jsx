import React, { Fragment, useEffect } from "react";
import Navbar from "../Components/Common/Navbar";

import Footer from "../Components/Common/Footer";
import HeroContact from "../Components/ContactUS/HeroContact";
import ContactUs from "../Components/ContactUS/ContactUs";

const ContactUsPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  });
  return (
    <Fragment>
      <Navbar />
      <HeroContact />
      <ContactUs />
      <Footer />
    </Fragment>
  );
};

export default ContactUsPage;
