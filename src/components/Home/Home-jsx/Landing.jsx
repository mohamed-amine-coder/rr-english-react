import React from "react";
import Navbar from "./Navbar";
import Welcome from "./Welcome";
import Introduction from "./Introduction";
import Method from './Method'
import Footer from "./Footer";
import "../Home-css/Landing.css";
function Landing() {
  return (
    <div>
      <Navbar />
      <Welcome />
      <Introduction />
      {/* <Method /> */}
      <Footer />
    </div>
  );
}

export default Landing;
