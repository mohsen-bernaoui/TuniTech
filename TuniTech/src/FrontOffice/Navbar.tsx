"use client";

import { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, LogOut, Menu, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { session } from "@/services/session";
import LoginComponent from "./Auth/login";
import RegisterComponent from "./Auth/register";
import userService from "@/services/User/UserService";
import authService from "@/services/Auth/authServices";

const SignInForm = () => <LoginComponent />;
const RegisterForm = () => <RegisterComponent />;

const menuItems = [
  { name: "Home", href: "/home" },
  { name: "Jobs", href: "/jobs" },
  { name: "Applications", href: "/applications", signedIn: true },
  { name: "Interviews", href: "/interviews", signedIn: true },
  { name: "Notifications", href: "/notifications", signedIn: true },
  { name: "Dashboard", href: "/dashboard", adminOnly: true },
];

export default function NavbarComponent() {
  const [username, setUsername] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [activeForm, setActiveForm] = useState("signin");

  // Read on every page change, so the menu follows sign in and sign out without a reload.
  useLocation();
  const { signedIn: isLoggedIn, admin: isAdmin } = session();
  useEffect(() => {
    if (!isLoggedIn) return;
    userService
      .getLogedInUser()
      .then((data) => setUsername(data.firstName))
      .catch(() => {}); // the name is decoration; the menu works without it
  }, [isLoggedIn]);

  const links = menuItems.filter((item) => (!item.signedIn || isLoggedIn) && (!item.adminOnly || isAdmin));
  const account = username || "Account";

  return (
    <nav aria-label="Main" className="border-b bg-card">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link to="/" className="text-2xl font-bold text-primary">
          TuniTech
        </Link>

        <ul className="hidden flex-1 items-center gap-1 lg:flex">
          {links.map((item) => (
            <li key={item.href}>
              <NavLink
                to={item.href}
                className={({ isActive }) =>
                  `rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                    isActive ? "bg-secondary text-foreground" : "text-muted-foreground hover:text-foreground"
                  }`
                }
              >
                {item.name}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="hidden lg:block">
          {!isLoggedIn ? (
            <Dialog open={isOpen} onOpenChange={setIsOpen}>
              <DialogTrigger asChild>
                <Button>Sign In</Button>
              </DialogTrigger>
              <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-[425px]">
                <DialogTitle className="sr-only">Sign in or register</DialogTitle>
                <div className="mb-4 flex justify-center gap-2">
                  <Button variant={activeForm === "signin" ? "default" : "ghost"} aria-pressed={activeForm === "signin"} onClick={() => setActiveForm("signin")}>
                    Sign In
                  </Button>
                  <Button variant={activeForm === "register" ? "default" : "ghost"} aria-pressed={activeForm === "register"} onClick={() => setActiveForm("register")}>
                    Register
                  </Button>
                </div>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={activeForm}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.15 }}
                  >
                    {activeForm === "signin" ? <SignInForm /> : <RegisterForm />}
                  </motion.div>
                </AnimatePresence>
              </DialogContent>
            </Dialog>
          ) : (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline">
                  <User className="mr-2 h-4 w-4" />
                  {account}
                  <ChevronDown className="ml-2 h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-48" align="end">
                <DropdownMenuItem asChild>
                  <Link to="/profile">
                    <User className="mr-2 h-4 w-4" /> Profile
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onSelect={() => authService.logout()}>
                  <LogOut className="mr-2 h-4 w-4" /> Sign out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="icon" className="lg:hidden" aria-label="Menu">
              <Menu className="h-5 w-5" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-56" align="end">
            {links.map((item) => (
              <DropdownMenuItem key={item.href} asChild className="py-2.5">
                <Link to={item.href}>{item.name}</Link>
              </DropdownMenuItem>
            ))}
            <DropdownMenuSeparator />
            {isLoggedIn ? (
              <>
                <DropdownMenuItem asChild className="py-2.5">
                  <Link to="/profile">Profile</Link>
                </DropdownMenuItem>
                <DropdownMenuItem className="py-2.5" onSelect={() => authService.logout()}>
                  Sign out
                </DropdownMenuItem>
              </>
            ) : (
              <DropdownMenuItem asChild className="py-2.5">
                <Link to="/login">Sign in</Link>
              </DropdownMenuItem>
            )}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </nav>
  );
}
