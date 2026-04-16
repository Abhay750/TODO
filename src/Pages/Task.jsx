import React from "react";
import Navbar from "../Components/Navbar";
import Sidenav from "../Components/Sidenav";
import Rightside from "../Components/Rightside";
import { useLocation } from "react-router-dom";
import Upcoming from "./Upcoming";
import Note from "./Note";

const Task = () => {
  const location = useLocation();

  const renderContent = () => {
    if (location.pathname === "/today") {
      return <Rightside />;
    } else if (location.pathname === "/upcoming") {
      return <Upcoming />;
    } else if (location.pathname === "/note") {
      return <Note />;
    } else {
      return <Rightside />;
    }
  };

  return (
    <div className="task w-full min-h-screen text-white bg-black">

      <Navbar />

      <div className="flex flex-col md:flex-row gap-4 p-4">

        <div className="w-full md:w-[250px] lg:w-[280px]">
          <Sidenav />
        </div>
        <div className="flex-1 bg-[#111] rounded-xl p-4 overflow-y-auto">
          {renderContent()}
        </div>

      </div>
    </div>
  );
};

export default Task;