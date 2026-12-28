import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import authService from "../../services/Auth/authServices";
import { useNavigate } from "react-router-dom"; // Import useNavigate for React Router v6

// Spaces, dashes, brackets and a leading + are how people type numbers. Tunisian ones have 8 digits.
const validatePhone = (phone: string) => /^\+?\d{8,15}$/.test(phone.replace(/[\s().-]/g, ""));

const isAdult = (dob: string) => {
  const latest = new Date();
  latest.setFullYear(latest.getFullYear() - 18);
  return new Date(dob) <= latest;
};

function RegisterComponent() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    firstName: "",
    lastName: "",
    dob: "",
    gender: "",
    phone: "",
    address: "",
  });

  const [errors, setErrors] = useState<any>({});
  const navigate = useNavigate(); // Initialize the navigate function

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleGenderChange = (value: string) => {
    setFormData((prev) => ({ ...prev, gender: value }));
  };

  const validateForm = () => {
    const newErrors: any = {};
    const {
      email,
      password,
      firstName,
      lastName,
      dob,
      gender,
      phone,
      address,
    } = formData;

    if (!firstName) newErrors.firstName = "First name is required";
    if (!lastName) newErrors.lastName = "Last name is required";
    if (!email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = "Email is invalid";
    }
    if (!password) newErrors.password = "Password is required";
    else if (password.length < 6)
      newErrors.password = "Password must be at least 6 characters";
    if (!dob || !isAdult(dob))
      newErrors.dob = "You must be at least 18 years old";
    if (!gender) newErrors.gender = "Gender is required";
    if (!phone) newErrors.phone = "Phone number is required";
    else if (!validatePhone(phone))
      newErrors.phone = "Enter a phone number with 8 to 15 digits";
    if (!address) newErrors.address = "Address is required";

    return newErrors;
  };

  const [failure, setFailure] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const formErrors = validateForm();
    setErrors(formErrors);

    if (Object.keys(formErrors).length > 0) {
      return; // Prevent form submission if there are validation errors
    }

    setFailure("");
    try {
      const message = await authService.register(formData);
      if (message === "User created") {
        navigate("/home");
      } else {
        alert(message);
      }
    } catch (error) {
      setFailure((error as Error).message);
    }

  };

  return (
    <Card className="mx-auto my-8 max-w-sm">
      <CardHeader>
        <h1 className="text-2xl font-semibold tracking-tight">Create your account</h1>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <Label
                  htmlFor="firstName"
                  className="text-sm font-medium text-gray-700"
                >
                  First Name
                </Label>
                <Input
                  id="firstName"
                  name="firstName"
                  autoComplete="given-name"
                  aria-invalid={!!errors.firstName}
                  aria-describedby={errors.firstName ? "firstName-error" : undefined}
                  className="mt-1"
                  placeholder="Enter your first name"
                  value={formData.firstName}
                  onChange={handleChange}
                />
                {errors.firstName && (
                  <p id="firstName-error" className="text-sm text-red-700">{errors.firstName}</p>
                )}
              </div>
              <div>
                <Label
                  htmlFor="lastName"
                  className="text-sm font-medium text-gray-700"
                >
                  Last Name
                </Label>
                <Input
                  id="lastName"
                  name="lastName"
                  autoComplete="family-name"
                  aria-invalid={!!errors.lastName}
                  aria-describedby={errors.lastName ? "lastName-error" : undefined}
                  className="mt-1"
                  placeholder="Enter your last name"
                  value={formData.lastName}
                  onChange={handleChange}
                />
                {errors.lastName && (
                  <p id="lastName-error" className="text-sm text-red-700">{errors.lastName}</p>
                )}
              </div>
            </div>
            <div>
              <Label
                htmlFor="email"
                className="text-sm font-medium text-gray-700"
              >
                Email
              </Label>
              <Input
                id="email"
                name="email"
                autoComplete="email"
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? "email-error" : undefined}
                type="email"
                className="mt-1"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
              />
              {errors.email && (
                <p id="email-error" className="text-sm text-red-700">{errors.email}</p>
              )}
            </div>
            <div>
              <Label
                htmlFor="password"
                className="text-sm font-medium text-gray-700"
              >
                Password
              </Label>
              <Input
                id="password"
                name="password"
                autoComplete="new-password"
                aria-invalid={!!errors.password}
                aria-describedby={errors.password ? "password-error" : undefined}
                type="password"
                className="mt-1"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
              />
              {errors.password && (
                <p id="password-error" className="text-sm text-red-700">{errors.password}</p>
              )}
            </div>
            <div>
              <Label
                htmlFor="dob"
                className="text-sm font-medium text-gray-700"
              >
                Date of Birth
              </Label>
              <Input
                id="dob"
                name="dob"
                autoComplete="bday"
                aria-invalid={!!errors.dob}
                aria-describedby={errors.dob ? "dob-error" : undefined}
                type="date"
                className="mt-1"
                value={formData.dob}
                onChange={handleChange}
              />
              {errors.dob && (
                <p id="dob-error" className="text-sm text-red-700">{errors.dob}</p>
              )}
            </div>
            <div>
              <Label
                htmlFor="gender"
                className="text-sm font-medium text-gray-700"
              >
                Gender
              </Label>
              <Select
                onValueChange={handleGenderChange}
                value={formData.gender}
              >
                <SelectTrigger aria-label="Gender" aria-invalid={!!errors.gender} aria-describedby={errors.gender ? "gender-error" : undefined} className="mt-1">
                  <SelectValue placeholder="Select your gender" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Male">Male</SelectItem>
                  <SelectItem value="Female">Female</SelectItem>
                </SelectContent>
              </Select>
              {errors.gender && (
                <p id="gender-error" className="text-sm text-red-700">{errors.gender}</p>
              )}
            </div>
            <div>
              <Label
                htmlFor="phone"
                className="text-sm font-medium text-gray-700"
              >
                Phone Number
              </Label>
              <Input
                id="phone"
                name="phone"
                autoComplete="tel"
                aria-invalid={!!errors.phone}
                aria-describedby={errors.phone ? "phone-error" : undefined}
                type="tel"
                className="mt-1"
                placeholder="Enter your phone number"
                value={formData.phone}
                onChange={handleChange}
              />
              {errors.phone && (
                <p id="phone-error" className="text-sm text-red-700">{errors.phone}</p>
              )}
            </div>
            <div>
              <Label
                htmlFor="address"
                className="text-sm font-medium text-gray-700"
              >
                Address
              </Label>
              <Input
                id="address"
                name="address"
                autoComplete="street-address"
                aria-invalid={!!errors.address}
                aria-describedby={errors.address ? "address-error" : undefined}
                className="mt-1"
                placeholder="Enter your address"
                value={formData.address}
                onChange={handleChange}
              />
              {errors.address && (
                <p id="address-error" className="text-sm text-red-700">{errors.address}</p>
              )}
            </div>
            {failure && (
              <p role="alert" className="text-sm text-red-700">{failure}</p>
            )}
            <div>
              <Button type="submit" className="w-full">
                Register
              </Button>
            </div>
          </form>
        </div>
      </CardContent>
    </Card>
  );
}

export default RegisterComponent;
