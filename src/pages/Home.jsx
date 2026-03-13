import React from "react";
import Banner from "../components/Banner";
import MainPanel from "../components/MainPanel";

const Home = () => {
  return (
    <div className="w-full min-h-screen">
      <Banner />
      <MainPanel />
    </div>
  );
};

export default Home