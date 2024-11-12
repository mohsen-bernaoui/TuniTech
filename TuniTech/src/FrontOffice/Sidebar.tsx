import React, { useEffect } from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarProvider,
  SidebarFooter,
} from "@/components/ui/sidebar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Link, useLocation } from "react-router-dom";
import {
  Home,
  Group,
  Briefcase,
  FileText,
  Calendar,
  Bell,
  User,
  LogOut,
  User2,
  ChevronUp,
  ChartArea,
} from "lucide-react";
import authService from "../services/Auth/authServices";
import userService from "@/services/User/UserService";
const navItems = [
  { icon: Briefcase, label: "Job Offers", href: "/home" },
  // { icon: Home, label: "Dashboard", href: "/home" },
  { icon: Group, label: "Candidates", href: "/candidates" },
  { icon: FileText, label: "Applications", href: "/applications" },
  { icon: Calendar, label: "Interviews", href: "/interviews" },
  { icon: Bell, label: "Notifications", href: "/notifications" },
  { icon: ChartArea,label:"Dashboard",href:"/dashboard" },
  // { icon: User, label: "Profile", href: "/profile" },
];

function SidebarComponent({ isVisible }) {
  const location = useLocation();
  const [userName, setUser] = React.useState(null);
  const handleLogout = () => {
    authService.logout();
    navigate("/login");
  };
  useEffect(() => {
    userService.getLogedInUser().then((data) => {
      setUser(data);
    });
  }, []);
  return (
    <SidebarProvider>
      <Sidebar
        className={`mt-20 transition-transform duration-300 ease-in-out ${
          isVisible ? "translate-x-0" : "-translate-x-full"
        }`}
        // className="mt-20 transition-transform duration-300 ease-in-out"
        variant="floating"
        collapsible="icon"
        style={{ zIndex: 5 }}
      >
        <SidebarHeader>
          <SidebarMenu>
            <SidebarMenuItem>
              <span className="flex flex-col gap-0.5 leading-none font-semibold">
                Modules
              </span>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarHeader>

        <SidebarContent>
          <SidebarGroup>
            <SidebarMenu>
              {navItems.map((item) => (
                <SidebarMenuItem key={item.href}>
                  <Link to={item.href}>
                    <SidebarMenuButton
                      className={`flex items-center px-5 py-3 text-gray-700 hover:bg-gray-200 ${
                        location.pathname === item.href ? "bg-gray-200" : ""
                      }`}
                    >
                      <item.icon className="w-5 h-5 mr-3" />
                      {item.label}
                    </SidebarMenuButton>
                  </Link>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>

        {/* Sidebar Footer (Sticky at the Bottom) */}
        <SidebarFooter
          className="absolute bottom-0 left-0 right-0 bg-background"
          style={{ position: "sticky", bottom: 0 }}
        >
          <SidebarMenu>
            <SidebarMenuItem>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <SidebarMenuButton>
                    <User2 /> {userName?.firstName}
                    <ChevronUp className="ml-auto" />
                  </SidebarMenuButton>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  side="top"
                  className="w-[--radix-popper-anchor-width]"
                >
                  <DropdownMenuItem>
                    <SidebarMenuButton className="flex items-center px-5 py-3 text-black hover:bg-gray-200 bg-gray-100 ">
                      <Link to="/profile" className="flex items-center w-full">
                        <User className="w-5 h-5 mr-3" />
                        <span>See my Profile</span>
                      </Link>
                    </SidebarMenuButton>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <span>Billing</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <SidebarMenuButton
                      onClick={handleLogout}
                      className="flex items-center px-5 py-3 text-white hover:bg-red-700 bg-red-600 hover:text-white"
                    >
                      <LogOut className="w-5 h-5 mr-3" />
                      LogOut
                    </SidebarMenuButton>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
    </SidebarProvider>
  );
}

export default SidebarComponent;
