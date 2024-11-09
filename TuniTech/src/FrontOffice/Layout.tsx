import React, { useState } from "react";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import { Outlet } from "react-router-dom";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import Footer1 from "./Footer/Footer";

const Layout = () => {
  const [isSidebarVisible, setIsSidebarVisible] = useState(true);

  const toggleSidebar = () => {
    setIsSidebarVisible(!isSidebarVisible);
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Navbar toggleSidebar={toggleSidebar} />

      {/* Sidebar Toggle Button */}
      <Button
        className="absolute top-4 left-4 z-20 p-2 bg-sidebar-primary text-white rounded-md hover:bg-sidebar-primary-dark"
        onClick={toggleSidebar}
      >
        <Menu className="w-5 h-5" />
      </Button>

      {/* Sidebar */}
      <div
        className={`fixed left-0 top-0 h-full transition-transform duration-300 ease-in-out ${
          isSidebarVisible ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <Sidebar isVisible={isSidebarVisible} />
      </div>

      {/* Main content */}
      <div
        className={`flex-1 overflow-auto pt-16 transition-all duration-300 ease-in-out ${
          isSidebarVisible ? "md:ml-64" : "ml-0"
        }`}
        // className="flex-1 overflow-auto pt-16 transition-all duration-300 ease-in-out "
      >
        <div className="container m-auto p-4">
          <Outlet />
        </div>
        {/* Footer that stays at the bottom */}
        <Footer1 />
      </div>
    </div>
  );
};

export default Layout;
