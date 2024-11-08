import React from "react";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import SvgComponent from "./Ressources/Others/SvgComponent";
import { Link, useLocation } from "react-router-dom";
import { Home, User, Briefcase, FileText, Calendar, Bell } from "lucide-react";

const navItems = [
  { icon: Home, label: "Dashboard", href: "/home" },
  { icon: Briefcase, label: "Job Offers", href: "/job-offers" },
  { icon: FileText, label: "Applications", href: "/applications" },
  { icon: Calendar, label: "Interviews", href: "/interviews" },
  { icon: Bell, label: "Notifications", href: "/notifications" },
];

function Navbar({ toggleSidebar }) {
  const location = useLocation();

  return (
    <nav className="fixed top-0 left-0 w-full bg-white shadow-md z-40">
      <div className="container mx-auto px-6 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-8">
            <div className="h-16 w-48 flex items-center scale-150">
              <SvgComponent />
            </div>
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={toggleSidebar}
            >
              <Menu className="h-6 w-6" />
            </Button>
            <div className="flex items-center space-x-6">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  to={item.href}
                  className={`flex items-center px-3 py-2 rounded-md transition-colors text-sm ${
                    location.pathname === item.href
                      ? "bg-blue-500 text-white"
                      : "text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  <item.icon className="w-4 h-4 mr-2" />
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
