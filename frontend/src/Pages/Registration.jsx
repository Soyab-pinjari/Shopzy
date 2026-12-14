
import { useState } from "react";
import { ArrowLeft, Eye, EyeOff } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { register } from "../services/authService";

const Registration = () => {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");
  const [passwordVisible, setPasswordVisible] = useState(false);
const navigate = useNavigate();
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit =async (e) => {
    e.preventDefault();
    setError("");

    if (Object.values(formData).some((value) => !value.trim())) {
      setError("Please fill all fields.");
      return;
    }

    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    try {
       const response = await register({
  username: formData.username,
  email: formData.email,
  password: formData.password,
});
 console.log(response);

    navigate('/login');
    } catch (error) {
      console.log("registraion error",error);
  setError(error.response?.data?.message||"Registration failed")
    }
  
  };

  const inputClass =
    "w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-orange-100";

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4 py-5">

      <div className="w-full max-w-md">

        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-5 sm:p-6">
          <Link
            to="/"
            className="flex items-center gap-2 text-primary text-sm font-semibold mb-4 "
          >
            <ArrowLeft size={18} />
            Back
          </Link>


          <div className="text-center mb-5">
            <h1 className="text-3xl font-extrabold text-secondary">
              Shop<span className="text-primary">zy</span>
            </h1>

            <h2 className="text-xl font-bold text-secondary mt-3">
              Create Account
            </h2>

            <p className="text-gray-500 text-xs mt-1">
              Your One Stop Shopping Destination
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3">

            <div>
              <label className="block text-sm font-semibold text-secondary mb-1.5">
                Full Name
              </label>

              <input
                type="text"
                name="username"
                placeholder="Enter your full name"
                value={formData.username}
                onChange={handleChange}
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-secondary mb-1.5">
                Email Address
              </label>

              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-secondary mb-1.5">
                Password
              </label>

              <div className="relative">
                <input
                  type={passwordVisible ? "text" : "password"}
                  name="password"
                  placeholder="Create a password"
                  value={formData.password}
                  onChange={handleChange}
                  className={`${inputClass} pr-11`}
                />

                <button
                  type="button"
                  onClick={() => setPasswordVisible(!passwordVisible)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-primary"
                  aria-label={passwordVisible ? "Hide password" : "Show password"}
                >
                  {passwordVisible ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>
            </div>


            <div>
              <label className="block text-sm font-semibold text-secondary mb-1.5">
                Confirm Password
              </label>

              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm your password"
                value={formData.confirmPassword}
                onChange={handleChange}
                className={inputClass}
              />
            </div>

            {error && (
              <p className="text-xs text-red-500">
                {error}
              </p>
            )}

            {/* Submit */}
            <button
              type="submit"
              className="btn-primary w-full py-2.5"
            >
              Create Account
            </button>

          </form>
          <p className="text-center text-sm text-gray-500 mt-4">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-primary font-semibold hover:underline"
            >
              Login
            </Link>
          </p>

        </div>
      </div>
    </div>
  );
};

export default Registration;
