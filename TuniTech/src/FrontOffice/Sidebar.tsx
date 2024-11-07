import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Home,
  User,
  GalleryVerticalEnd,
  Search,
  Briefcase,
  FileText,
  Calendar,
  Bell,
} from "lucide-react";
import authService from "../services/Auth/authServices";
import JobOffer from "./Joboffer"; // Make sure this matches the filename

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarInput,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";

// Define the navigation items
const navItems = [
  { icon: Home, label: "Dashboard", href: "/home" },
  // { icon: Briefcase, label: "Job Offers", href: "/job-offers" },
  // { icon: FileText, label: "Applications", href: "/applications" },
  // { icon: Calendar, label: "Interviews", href: "/interviews" },
  // { icon: Bell, label: "Notifications", href: "/notifications" },
  { icon: User, label: "Profile", href: "/profile" },
];

function Sidebars() {
  const location = useLocation(); // Get the current route path
  const navigate = useNavigate(); // Hook to navigate programmatically

  const handleLogout = () => {
    authService.logout(); // Calls the logout function from authService
    navigate("/login"); // Redirect to the login page after logout
  };
  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton size="lg" asChild>
                <a href="#">
                  <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
                    <GalleryVerticalEnd className="size-4" />
                  </div>
                  <div className="flex flex-col gap-0.5 leading-none">
                    <span className="font-semibold">Documentation</span>
                    <span>v1.0.0</span>
                  </div>
                </a>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
          <form>
            <SidebarGroup className="py-0">
              <SidebarGroupContent className="relative">
                <Label htmlFor="search" className="sr-only">
                  Search
                </Label>
                <SidebarInput
                  id="search"
                  placeholder="Search the docs..."
                  className="pl-8"
                />
                <Search className="pointer-events-none absolute left-2 top-1/2 size-4 -translate-y-1/2 select-none opacity-50" />
              </SidebarGroupContent>
            </SidebarGroup>
          </form>
        </SidebarHeader>

        <SidebarContent>
          <SidebarGroup>
            <SidebarMenu>
              {/* Render the navigation items */}
              {navItems.map((item) => (
                <SidebarMenuItem key={item.href}>
                  <Link to={item.href}>
                    <SidebarMenuButton
                      className={`flex items-center px-5 py-3 text-gray-700 hover:bg-gray-200 ${
                        location.pathname === item.href ? "bg-gray-200" : ""
                      }`} // Apply active link class
                    >
                      <item.icon className="w-5 h-5 mr-3" />
                      {item.label}
                    </SidebarMenuButton>
                  </Link>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>

          <div className="p-5">
            <button
              onClick={handleLogout}
              className="w-full py-2 px-4 bg-red-500 text-white rounded hover:bg-red-600"
            >
              Logout
            </button>
          </div>
        </SidebarContent>
      </Sidebar>

      {/* Main content area */}
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center gap-2 border-b px-4">
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="mr-2 h-4" />
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem className="hidden md:block">
                <BreadcrumbLink href="#">
                  Building Your Application
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator className="hidden md:block" />
              <BreadcrumbItem>
                <BreadcrumbPage>Data Fetching</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </header>
        <div className="flex flex-1 flex-col gap-4 p-4">
          <JobOffer />
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}

export default Sidebars;
