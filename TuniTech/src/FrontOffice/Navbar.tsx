"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import {
  X,
  Menu,
  User,
  Briefcase,
  LogIn,
  UserPlus,
  Home,
  FileText,
  Settings,
  HelpCircle,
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
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import LoginComponent from "./Auth/login";
import RegisterComponent from "./Auth/register";

const SignInForm = () => <LoginComponent />;
const RegisterForm = () => <RegisterComponent />;

const menuItems = [
  {
    name: "Home",
    icon: Home,
    description: "Navigate to your personalized dashboard and analytics",
    href: "/home",
    subItems: [
      {
        name: "Dashboard",
        href: "/dashboard",
        description: "View your personalized dashboard",
      },
      {
        name: "Analytics",
        href: "/analytics",
        description: "Explore detailed analytics and insights",
      },
    ],
  },
  {
    name: "Jobs",
    icon: Briefcase,
    description: "Manage your job applications and career opportunities",
    href : "/jobs",
    subItems: [
      {
        name: "My Applications",
        href: "/jobs/applications",
        description: "Track and manage your job applications",
      },
    ],
  },
  {
    name: "Resources",
    icon: FileText,
    description: "Access educational content and career development resources",
    subItems: [
      {
        name: "Articles",
        href: "/resources/articles",
        description: "Read informative articles on various topics",
      },
      {
        name: "Tutorials",
        href: "/resources/tutorials",
        description: "Learn new skills with step-by-step tutorials",
      },
      {
        name: "Webinars",
        href: "/resources/webinars",
        description: "Attend live and recorded webinars",
      },
    ],
  },
  {
    name: "Settings",
    icon: Settings,
    description: "Customize your account settings and preferences",
    subItems: [
      {
        name: "Profile",
        href: "/profile",
        description: "Update your personal information and resume",
      },
      {
        name: "Preferences",
        href: "/settings/preferences",
        description: "Adjust your account preferences",
      },
      {
        name: "Security",
        href: "/settings/security",
        description: "Manage your account security settings",
      },
    ],
  },
];

export default function Component() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeForm, setActiveForm] = useState<"signin" | "register">("signin");
  const [alternatingText, setAlternatingText] = useState("Sign In");

  useEffect(() => {
    const interval = setInterval(() => {
      setAlternatingText((prev) =>
        prev === "Sign In" ? "Register" : "Sign In"
      );
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const btn = document.querySelector("button.mobile-menu-button");
    const menu = document.querySelector(".mobile-menu");

    if (btn && menu) {
      btn.addEventListener("click", () => {
        menu.classList.toggle("hidden");
      });
    }

    return () => {
      if (btn) {
        btn.removeEventListener("click", () => {});
      }
    };
  }, []);

  return (
    <div className="bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      <nav className="bg-white dark:bg-gray-800 shadow-lg transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex">
              <div className="flex-shrink-0 flex items-center">
                <Link to="/" className="text-2xl font-bold text-primary">
                  Logo
                </Link>
              </div>
              <div className="hidden sm:ml-6 sm:flex sm:items-center">
                <NavigationMenu>
                  <NavigationMenuList>
                    {menuItems.map((item) => (
                      <NavigationMenuItem key={item.name}>
                        <NavigationMenuTrigger className="flex items-center">
                          <item.icon className="mr-2 h-4 w-4" />
                          {item.name}
                        </NavigationMenuTrigger>
                        <NavigationMenuContent>
                          <ul className="grid gap-3 p-6 md:w-[400px] lg:w-[500px]">
                            <li className="row-span-3">
                              <NavigationMenuLink asChild>
                                <a
                                  className="flex h-full w-full select-none flex-col justify-end rounded-md bg-gradient-to-b from-muted/50 to-muted p-6 no-underline outline-none focus:shadow-md"
                                  href={item.href}
                                >
                                  <item.icon className="h-6 w-6" />
                                  <div className="mb-2 mt-4 text-lg font-medium">
                                    {item.name}
                                  </div>
                                  <p className="text-sm leading-tight text-muted-foreground">
                                    {item.description}
                                  </p>
                                </a>
                              </NavigationMenuLink>
                            </li>
                            {item.subItems.map((subItem) => (
                              <li key={subItem.name}>
                                <NavigationMenuLink asChild>
                                  <a
                                    href={subItem.href}
                                    className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                                  >
                                    <div className="text-sm font-medium leading-none">
                                      {subItem.name}
                                    </div>
                                    <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                                      {subItem.description}
                                    </p>
                                  </a>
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
            <div className="hidden sm:ml-6 sm:flex sm:items-center">
              <Dialog open={isOpen} onOpenChange={setIsOpen}>
                <DialogTrigger asChild>
                  <Button className="bg-white shadow-lg border border-gray-200 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary rounded-md p-2 transition duration-300">
                    <RainbowButton>
                      <WordRotate
                        className="font-bold text-black dark:text-white"
                        words={["Sign In", "Register"]}
                      />
                    </RainbowButton>
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[425px] bg-white dark:bg-gray-800 rounded-lg shadow-xl transition-all duration-300">
                  <div className="flex flex-col items-center mb-4">
                    <div className="flex justify-center space-x-4 mb-4">
                      <Button
                        onClick={() => setActiveForm("signin")}
                        variant={
                          activeForm === "signin" ? "default" : "outline"
                        }
                        disabled={activeForm === "signin"}
                        className="flex items-center"
                      >
                        <LogIn className="mr-2 h-4 w-4" />
                        Sign In
                      </Button>
                      <Button
                        onClick={() => setActiveForm("register")}
                        variant={
                          activeForm === "register" ? "default" : "outline"
                        }
                        disabled={activeForm === "register"}
                        className="flex items-center"
                      >
                        <UserPlus className="mr-2 h-4 w-4" />
                        Register
                      </Button>
                    </div>
                    <button
                      onClick={() => setIsOpen(false)}
                      className="absolute top-2 right-2 p-1 focus:outline-none"
                      aria-label="Close"
                    >
                      <X className="h-6 w-6 text-gray-600 dark:text-gray-400" />
                    </button>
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
            </div>
            <div className="-mr-2 flex items-center sm:hidden">
              <button
                type="button"
                className="mobile-menu-button inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary"
                aria-controls="mobile-menu"
                aria-expanded="false"
              >
                <span className="sr-only">Open main menu</span>
                <Menu className="block h-6 w-6" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <div className="hidden mobile-menu sm:hidden" id="mobile-menu">
          <div className="pt-2 pb-3 space-y-1">
            {menuItems.map((item) => (
              <div key={item.name}>
                <Link
                  to="#"
                  className="border-transparent text-gray-500 hover:bg-gray-50 hover:border-gray-300 hover:text-gray-700 block pl-3 pr-4 py-2 border-l-4 text-base font-medium"
                >
                  <item.icon className="inline-block mr-2 h-5 w-5" />
                  {item.name}
                </Link>
                <p className="text-sm text-gray-500 pl-10 pr-4 py-1">
                  {item.description}
                </p>
                {item.subItems.map((subItem) => (
                  <Link
                    key={subItem.name}
                    to={subItem.href}
                    className="border-transparent text-gray-500 hover:bg-gray-50 hover:border-gray-300 hover:text-gray-700 block pl-10 pr-4 py-2 border-l-4 text-sm font-medium"
                  >
                    {subItem.name}
                    <p className="text-xs text-gray-400 mt-1">
                      {subItem.description}
                    </p>
                  </Link>
                ))}
              </div>
            ))}
          </div>
        </div>
      </nav>
    </div>
  );
}
