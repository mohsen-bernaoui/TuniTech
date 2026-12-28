import React from "react";
import Navbar from "./Navbar";
import { Outlet } from "react-router-dom";
import Footer1 from "./Footer/Footer";

const Layout = () => {
  return (
    <div className="min-h-screen flex flex-col  bg-gray-50 dark:bg-gray-900">
      {/* Navbar at the top */}
      <header className="z-10 w-full">
        <Navbar />
      </header>

      {/* Main content area with flex-grow to take available space */}
      <main className="flex-grow overflow-y-auto p-4">
        <Outlet />
      </main>

      <Footer1 />
    </div>
  );
};

export default Layout;
