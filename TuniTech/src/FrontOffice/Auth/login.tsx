import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import authService from "../../services/Auth/authServices";
import { useNavigate } from "react-router-dom";
import LoginLogoComponent from "../Ressources/Others/MrmLogin";

function LoginComponent() {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const [emailError, setEmailError] = useState<string>("");
  const [passwordError, setPasswordError] = useState<string>("");
  const navigate = useNavigate(); // Used for navigation after successful login

  // Email validation helper function
  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email.trim()); // Trim the email before validation
  };

  // Password validation helper function
  const validatePassword = (password: string) => {
    return password.length >= 6; // Password must be at least 6 characters long
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Reset error messages
    setError(null);
    setEmailError("");
    setPasswordError("");

    // Validate inputs
    let valid = true;
    if (!validateEmail(email)) {
      setEmailError("Please enter a valid email address.");
      valid = false;
    }
    if (!validatePassword(password)) {
      setPasswordError("Password must be at least 6 characters.");
      valid = false;
    }

    if (!valid) return; // Prevent submission if validation fails

    try {
      const { token } = await authService.login(email, password);
      if (token) {
        localStorage.setItem("token", token);
        navigate("/home"); // Navigate to a new route (you can replace "/home" with the correct path)
      }
    } catch (error: any) {
      console.error("Login error:", error);

      // Show specific error message based on the error
      if (error.response) {
        if (error.response.status === 401) {
          // 401 means Unauthorized (incorrect credentials)
          setError("Invalid email or password. Please try again.");
        } else if (error.response.status === 500) {
          // 500 means Internal Server Error (server issue)
          setError(
            "There was a problem with the server. Please try again later."
          );
        } else {
          setError("An unexpected error occurred. Please try again.");
        }
      } else {
        setError("An unexpected error occurred. Please try again.");
      }
    }
  };

  return (
    <div className="w-full h-full  lg:py-40 overflow-hidden">
      {" "}
      {/* Full screen height with no overflow */}{" "}
      {/* Flex layout to center content */}
      <div className="container mx-auto h-full flex items-center justify-center">
        <div className="flex flex-col lg:flex-row gap-2 lg:items-center w-1/2 max-w-7xl">
          {" "}
          {/* Flex container for form and image */}
          {/* Login Form */}
          <div className="flex gap-4 flex-col lg:flex-1 h-full">
            {" "}
            {/* Flex column for form */}
            <div className="flex h-full items-center px-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl">Login</CardTitle>
                  <CardDescription>
                    Enter your email below to login to your account
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="grid gap-4">
                    <div className="grid gap-2">
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="m@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        aria-describedby={
                          emailError ? "email-error" : undefined
                        }
                      />
                      {emailError && (
                        <p id="email-error" className="text-sm text-red-600">
                          {emailError}
                        </p>
                      )}
                    </div>
                    <div className="grid gap-2">
                      <div className="flex items-center">
                        <Label htmlFor="password">Password</Label>
                        <button
                          type="button"
                          onClick={() => navigate("/password-recovery")}
                          className="ml-auto inline-block text-sm underline"
                        >
                          Forgot your password?
                        </button>
                      </div>
                      <Input
                        id="password"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        aria-describedby={
                          passwordError ? "password-error" : undefined
                        }
                      />
                      {passwordError && (
                        <p id="password-error" className="text-sm text-red-600">
                          {passwordError}
                        </p>
                      )}
                    </div>
                    {error && <p className="text-sm text-red-600">{error}</p>}
                    <Button type="submit" className="w-full">
                      Login
                    </Button>
                  </form>
                  <div className="mt-4 text-center text-sm">
                    Don't have an account?{" "}
                    <a
                      href="/register"
                      className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                    >
                      Sign up
                    </a>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
          {/* Image Section */}
          <div className="flex-1 hidden py-20 lg:block">
            <div className="bg-light rounded-md w-full aspect-video h-full flex-1">
              <LoginLogoComponent />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LoginComponent;
