"use client";

import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import {
  User,
  Briefcase,
  Home,
  FileText,
  Settings,
  ChevronUp,
  LogOut,
} from "lucide-react";
import WordRotate from "@/components/ui/word-rotate";
import { RainbowButton } from "@/components/ui/rainbow-button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import LoginComponent from "./Auth/login";
import RegisterComponent from "./Auth/register";
import { jwtDecode } from "jwt-decode";
import { Separator } from "@radix-ui/react-separator";
import userService from "@/services/User/UserService";
import { DropdownMenu } from "@radix-ui/react-dropdown-menu";
import {
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import authService from "@/services/Auth/authServices";

// Dummy Sign In and Register forms
const SignInForm = () => <LoginComponent />;
const RegisterForm = () => <RegisterComponent />;

// Define navigation items
const menuItems = [
  { name: "Home", icon: Home, href: "/home", description: "Go to homepage" },
  {
    name: "Jobs",
    icon: Briefcase,
    href: "/jobs",
    description: "Manage job applications",
    subItems: [{ name: "My Applications", href: "/jobs/applications" }],
  },
  {
    name: "Resources",
    icon: FileText,
    description: "Career development resources",
    subItems: [
      { name: "Articles", href: "/resources/articles" },
      { name: "Tutorials", href: "/resources/tutorials" },
    ],
  },
  {
    name: "Settings",
    icon: Settings,
    description: "Account settings",
    subItems: [{ name: "Profile", href: "/profile" }],
    protected: true, // Only logged-in users
  },
  {
    name: "Dashboard",
    icon: User,
    href: "/dashboard",
    description: "Admin Dashboard",
    adminOnly: true, // Only admin users
  },
];

export default function NavbarComponent() {
  const [Username, setUsername] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [activeForm, setActiveForm] = useState("signin");
  const [alternatingText, setAlternatingText] = useState("Sign In");

  // Check login status and role
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  useEffect(() => {
    let token = localStorage.getItem("token");
    if (token) {
      userService.getLogedInUser().then((data) => {
        setUsername(data.firstName);
      });
    }
  }, []);
  useEffect(() => {
    const interval = setInterval(() => {
      setAlternatingText((prev) =>
        prev === "Sign In" ? "Register" : "Sign In"
      );
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  // Check if user is logged in and if they're an admin
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      setIsLoggedIn(true);
      const decodedToken = jwtDecode(token);
      setIsAdmin(decodedToken?.role === "Admin");
    }
  }, []);
  const handleLogout = () => {
    authService.logout();
  };

  // Filter menu items based on authentication and role
  const visibleMenuItems = menuItems.filter((item) => {
    if (item.protected && !isLoggedIn) return false;
    if (item.adminOnly && !isAdmin) return false;
    return true;
  });

  return (
    <div className="bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      <nav className="bg-white dark:bg-gray-800 shadow-lg transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            {/* Logo Section */}
            <div className="flex">
              <div className="flex-shrink-0 flex items-center">
                <Link to="/" className="text-2xl font-bold text-primary">
                  Logo
                </Link>
              </div>

              {/* Navigation Menu */}
              <div className="hidden sm:ml-6 sm:flex sm:items-center">
                <NavigationMenu>
                  <NavigationMenuList>
                    {visibleMenuItems.map((item) => (
                      <NavigationMenuItem key={item.name}>
                        <NavigationMenuTrigger className="flex items-center">
                          <item.icon className="mr-2 h-4 w-4" />
                          {item.name}
                        </NavigationMenuTrigger>
                        <NavigationMenuContent>
                          <ul className="grid gap-3 p-6 md:w-[400px] lg:w-[500px]">
                            <li className="row-span-3">
                              <NavigationMenuLink asChild>
                                <Link to={item.href}>
                                  <div className="p-6">
                                    <item.icon className="h-6 w-6" />
                                    <div className="text-lg font-medium">
                                      {item.name}
                                    </div>
                                    <p className="text-sm text-muted-foreground">
                                      {item.description}
                                    </p>
                                  </div>
                                </Link>
                              </NavigationMenuLink>
                            </li>
                            {item.subItems?.map((subItem) => (
                              <li key={subItem.name}>
                                <NavigationMenuLink asChild>
                                  <Link to={subItem.href}>
                                    <div className="p-3">
                                      {subItem.name}
                                      <p className="text-xs text-muted-foreground">
                                        {subItem.description}
                                      </p>
                                    </div>
                                  </Link>
                                </NavigationMenuLink>
                              </li>
                            ))}
                          </ul>
                        </NavigationMenuContent>
                      </NavigationMenuItem>
                    ))}
                  </NavigationMenuList>
                </NavigationMenu>
              </div>
            </div>

            {/* Sign In / Register Button or Logged In Status */}
            <div className="hidden sm:flex sm:items-center">
              {!isLoggedIn ? (
                <Dialog open={isOpen} onOpenChange={setIsOpen}>
                  <DialogTrigger asChild>
                    <Button className="bg-white shadow-lg border border-gray-200 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary rounded-md p-2 transition duration-300">
                      <RainbowButton>
                        <WordRotate
                          className="font-bold text-black dark:text-white"
                          words={[alternatingText]}
                        />
                      </RainbowButton>
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-[425px] bg-white dark:bg-gray-800 rounded-lg shadow-xl transition-all duration-300">
                    <div className="flex justify-center space-x-9 mb-4">
                      <Button onClick={() => setActiveForm("signin")}>
                        Sign In
                      </Button>
                      <Separator orientation="vertical" />
                      <Button onClick={() => setActiveForm("register")}>
                        Register
                      </Button>
                    </div>
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeForm}
                        initial={{
                          x: activeForm === "signin" ? -300 : 300,
                          opacity: 0,
                        }}
                        animate={{ x: 0, opacity: 1 }}
                        exit={{
                          x: activeForm === "signin" ? 300 : -300,
                          opacity: 0,
                        }}
                        transition={{ duration: 0.3 }}
                      >
                        {activeForm === "signin" ? (
                          <SignInForm />
                        ) : (
                          <RegisterForm />
                        )}
                      </motion.div>
                    </AnimatePresence>
                  </DialogContent>
                </Dialog>
              ) : (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button>
                      <User className="w-5 h-5 mr-2" />
                      {Username}
                      <ChevronUp className="ml-auto" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent
                    className="w-60 rounded-xl"
                    align="center"
                    side="bottom"
                  >
                    <DropdownMenuLabel className="text-xs text-muted-foreground">
                      Settings
                    </DropdownMenuLabel>
                    <DropdownMenuItem>
                      <Button className="flex items-center w-full h-full text-black hover:bg-gray-200 bg-gray-100 ">
                        <Link
                          to="/profile"
                          className="flex items-center w-full"
                        >
                          <User className="w-5 h-5 mr-3" />
                          <span>See my Profile</span>
                        </Link>
                      </Button>
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <span>Billing</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <Button
                        onClick={handleLogout}
                        className="flex items-center w-full h-full text-white hover:bg-red-700 bg-red-600 hover:text-white"
                      >
                        <LogOut className="w-5 h-5 mr-3" />
                        LogOut
                      </Button>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                  </DropdownMenuContent>
                </DropdownMenu>
              )}
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
}
