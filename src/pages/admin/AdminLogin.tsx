import { useState, FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import BASE_URL from "@/ApiUrls/api";
import { Eye, EyeOff } from "lucide-react";
import logoImg from "@/assets/logo.avif";

type ErrorField = "email" | "password" | "";

interface LoginResponse {
  success: boolean;
  message?: string;
  field?: "email" | "password";
}

export default function AdminLogin() {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [error, setError] = useState<string>("");
  const [errorField, setErrorField] = useState<ErrorField>("");
  const [loading, setLoading] = useState<boolean>(false);
  const navigate = useNavigate();

  const clearError = () => {
    setError("");
    setErrorField("");
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();
    clearError();
    setLoading(true);
    try {
      const res = await fetch(`${BASE_URL}/api/admin/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data: LoginResponse = await res.json();

      if (data.success) {
        localStorage.setItem("admin_auth", "1");
        navigate("/admin/dashboard", { replace: true });
      } else {
        setError(data.message || "Login failed");
        setErrorField(data.field || "");
      }
    } catch {
      setError("Server error. Try again.");
    } finally {
      setLoading(false);
    }
  };

  const inputBase =
    "w-full rounded-lg border px-4 py-3 text-sm focus:outline-none focus:ring-1";
  const inputOk =
    "border-slate-300 focus:border-emerald-500 focus:ring-emerald-500";
  const inputBad = "border-red-500 focus:border-red-500 focus:ring-red-500";

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 px-4 py-10">
      <div className="flex w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-2xl">
        {/* Left Side - Image */}
        <div className="hidden w-1/2 items-center justify-center bg-slate-50 md:flex">
          <img
            src="/images/impact-sunrise-village.png"
            alt="Impact Sunrise Village"
            className="h-full w-full object-cover"
          />
        </div>

        {/* Right Side - Form */}
        <div className="flex w-full flex-col justify-center p-8 md:w-1/2 md:p-14">
          {/* Logo */}
          <div className="mb-8 flex justify-center">
            <img
              src={logoImg}
              alt="Company Logo"
              className="h-24 w-auto object-contain"
            />
          </div>

          <div className="mb-8 text-center">
            <h1 className="text-3xl font-bold text-slate-800">Welcome Back!</h1>
            <p className="mt-2 text-sm text-slate-500">Enter your details below</p>
          </div>

          {/* General (non-field) errors, e.g. server/network */}
          {error && !errorField && (
            <div className="mb-6 rounded-lg bg-red-50 p-3 text-center text-sm text-red-600">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email */}
            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errorField === "email") clearError();
                }}
                required
                className={`${inputBase} ${errorField === "email" ? inputBad : inputOk}`}
                placeholder="admin@gmail.com"
              />
              {errorField === "email" && (
                <p className="mt-1 text-xs text-red-600">{error}</p>
              )}
            </div>

            {/* Password */}
            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (errorField === "password") clearError();
                  }}
                  required
                  className={`${inputBase} pr-10 ${errorField === "password" ? inputBad : inputOk}`}
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute inset-y-0 right-0 flex items-center pr-3 text-slate-400 hover:text-slate-600"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {errorField === "password" && (
                <p className="mt-1 text-xs text-red-600">{error}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="mt-6 w-full rounded-lg bg-emerald-600 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-700 disabled:opacity-50"
            >
              {loading ? "Logging in..." : "Log in"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}