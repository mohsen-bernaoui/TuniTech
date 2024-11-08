import React, { useState } from "react";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import { Outlet } from "react-router-dom";

const Layout = () => {
  const [isSidebarVisible, setIsSidebarVisible] = useState(true);

  const toggleSidebar = () => {
    setIsSidebarVisible(!isSidebarVisible);
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Navbar toggleSidebar={toggleSidebar} />
      
      {/* Sidebar with visibility control */}
      <div className={`fixed left-0 top-0 h-full transition-transform duration-300 ease-in-out ${
        isSidebarVisible ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <Sidebar />
      </div>

      {/* Main content */}
      <div className={`flex-1 overflow-auto pt-16 transition-all duration-300 ease-in-out ${
        isSidebarVisible ? 'md:ml-64' : 'ml-0'
      }`}>
        <div className="container mx-auto p-4">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default Layout;
