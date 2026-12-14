
import { useState } from "react";
import { ArrowLeft, Eye, EyeOff } from "lucide-react";
import { Link, useNavigate } from "react-router";
import { login } from "../services/authService";

const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");
  const [passwordVisible, setPasswordVisible] = useState(false);
  // const [confirmVisible, setConfirmVisible] = useState(false);
const navigate = useNavigate();
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async(e) => {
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
  const response = await login({
   email: formData.email,
   password: formData.password,
 });
 if(response){
  localStorage.setItem("token",response.token);
    localStorage.setItem("user", JSON.stringify(response.user));

  localStorage.setItem("userId", response.user.id);
 }
 console.log(response);
 navigate('/');
} catch (error) {
  setError(error.response?.data?.message||"Login failed")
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
            className="flex items-center gap-2 text-primary text-sm font-semibold mb-4 hover:gap-3 transition-all"
          >
            <ArrowLeft size={18} />
            Back
          </Link>

          <div className="text-center mb-5">

            <h1 className="text-3xl font-extrabold text-secondary">
              Shop<span className="text-primary">zy</span>
            </h1>

            <h2 className="text-xl font-bold text-secondary mt-3">
              Welcome Back!
            </h2>

            <p className="text-gray-500 text-xs mt-1">
              Login to continue shopping with Shopzy
            </p>

          </div>
          <form onSubmit={handleSubmit} className="space-y-3">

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
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  className={`${inputClass} pr-11`}
                />

                <button
                  type="button"
                  onClick={() => setPasswordVisible(!passwordVisible)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-primary"
                >
                  {passwordVisible ? (
                    <EyeOff size={19} />
                  ) : (
                    <Eye size={19} />
                  )}
                </button>

              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-secondary mb-1.5">
                Confirm Password
              </label>

              <div className="relative">

                <input
                  type="password"
                  name="confirmPassword"
                  placeholder="Confirm your password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className={`${inputClass} pr-11`}
                />

                <button
                  type="button"
         
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-primary"
                >
              
                </button>

              </div>
            </div>

            <div className="flex justify-end">
              <Link
                to="/forgot-password"
                className="text-xs text-primary font-semibold hover:underline"
              >
                Forgot Password?
              </Link>
            </div>

            {/* Error */}
            {error && (
              <p className="text-xs text-red-500">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="btn-primary w-full py-2.5"
            >
              Login
            </button>

          </form>


          <p className="text-center text-sm text-gray-500 mt-5">
            Don't have an account?{" "}
            <Link
              to="/register"
              className="text-primary font-semibold hover:underline"
            >
              Create Account
            </Link>
          </p>

        </div>
      </div>
    </div>
  );
};

export default Login;
