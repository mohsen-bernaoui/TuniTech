// src/components/Layouts/SidebarLayout.tsx
import React from "react";
import Sidebar from "./Sidebar"; // Import your Sidebar component
import { Outlet } from "react-router-dom"; // Outlet renders nested routes

const SidebarLayout = () => {
  return (
    <div style={{ display: "flex" }}>
      <Sidebar />
      <div style={{ flex: 1, padding: "20px" }}>
        <Outlet /> {/* This renders the child route */}
      </div>
    </div>
  );
};

export default SidebarLayout;
