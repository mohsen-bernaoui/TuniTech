import React from "react";
import Navbar from "./Navbar";
import { Outlet } from "react-router-dom";
import Footer1 from "./Footer/Footer";

const Layout = () => {
  return (
    <div className="min-h-screen flex flex-col  bg-gray-50 dark:bg-gray-900">
      {/* Navbar at the top */}
      <header className="w-full z-10">
        <Navbar />
      </header>

      {/* Main content area with flex-grow to take available space */}
      <main className="flex-grow overflow-y-auto p-4">
        <Outlet />
      </main>

      {/* Footer at the bottom */}
      <footer className="w-full">
        <Footer1 />
      </footer>
    </div>
  );
};

export default Layout;
