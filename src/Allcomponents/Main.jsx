import React from "react";
import Navbar from './Navbar'
import Home from "./Home";
import Shopping from "./Shopping";
import Review from "./Review";
import Services from "./Services";
import Footer from "./Footer";
import Message from "./Message";
import Quote from "./Quote";

function Main() {
  return (
    <div className="w-screen h-screen overflow-x-hidden overflow-y-auto">
      <Navbar />
      <div className="pt-32" id="Home"></div>
      <Home />
      <Quote />
      <Message />
      <Shopping />
      <Review />
      <Services />
      <Footer />
    </div>
  );
}

export default Main;
