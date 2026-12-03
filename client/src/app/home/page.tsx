import React from "react";
import Banner from "./banner/page";
import AllActivities from "../component/home/allActivity";
import HomeBlogSection from "../component/home/BlogSection";

const HomePage = () => {
  return (
    <div className="w-full">
      <Banner />

      <AllActivities />

      <HomeBlogSection />
    </div>
  );
};

export default HomePage;