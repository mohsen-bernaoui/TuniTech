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
import Particles from "../Ressources/Others/particles";

function LoginComponent() {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const [emailError, setEmailError] = useState<string>("");
  const [passwordError, setPasswordError] = useState<string>("");
  const navigate = useNavigate();

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email.trim());
  };

  const validatePassword = (password: string) => {
    return password.length >= 6;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setError(null);
    setEmailError("");
    setPasswordError("");

    let valid = true;
    if (!validateEmail(email)) {
      setEmailError("Please enter a valid email address.");
      valid = false;
    }
    if (!validatePassword(password)) {
      setPasswordError("Password must be at least 6 characters.");
      valid = false;
    }

    if (!valid) return;

    try {
      const { token } = await authService.login(email, password);
      if (token) {
        localStorage.setItem("token", token);
        navigate("/home");
      }
    } catch (error: any) {
      console.error("Login error:", error);

      if (error.response) {
        if (error.response.status === 401) {
          setError("Invalid email or password. Please try again.");
        } else if (error.response.status === 500) {
          setError("There was a problem with the server. Please try again later.");
        } else {
          setError("An unexpected error occurred. Please try again.");
        }
      } else {
        setError("An unexpected error occurred. Please try again.");
      }
    }
  };

  return (
    
    <div className="relative flex h-[800px] w-full flex-col items-center justify-center overflow-hidden rounded-lg border bg-background md:shadow-xl">
        <Particles
          className="absolute inset-0 z-10"
          quantity={500}
          ease={8000}
          color="#000000"
        />
        <div className="container mx-auto h-full flex items-center justify-center z-20">
          <div className="flex flex-col lg:flex-row lg:items-center w-3/4 max-w-7xl">
            <div className="flex flex-col lg:flex-1 h-full z-30">
              <div className="flex h-full items-center px-2">
                <Card className="bg-background/95">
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
                          aria-describedby={emailError ? "email-error" : undefined}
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
                          aria-describedby={passwordError ? "password-error" : undefined}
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
            <div className="flex-1 hidden lg:block z-30">
              <div className="bg-light rounded-md w-full aspect-video h-full flex-1">
                <div className="w-[600px] h-[600px]">
                  <LoginLogoComponent />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
  
    
  );
    
}

export default LoginComponent;
