import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { Briefcase, Eye, EyeOff, CheckCircle } from "lucide-react";

export default function Login() {
  const [searchParams] = useSearchParams();
  const [tab, setTab] = useState(searchParams.get("mode") === "register" ? "register" : "login");
  const [showPass, setShowPass] = useState(false);
  const [done, setDone] = useState(false);
  const navigate = useNavigate();

  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const upd = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  if (done) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4">
        <div className="bg-white rounded-2xl border border-gray-200 p-10 text-center max-w-sm w-full">
          <div className="w-14 h-14 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle size={26} className="text-green-500" />
          </div>
          <h2 className="text-xl font-bold text-gray-900 mb-2">
            {tab === "login" ? "Welcome back!" : "Account created!"}
          </h2>
          <p className="text-gray-500 text-sm mb-6">You're now signed in to devhire.</p>
          <button
            onClick={() => navigate("/jobs")}
            className="bg-brand-600 text-white font-semibold px-8 py-3 rounded-xl hover:bg-brand-700 transition-colors text-sm"
          >
            Browse jobs →
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2">
            <div className="w-9 h-9 bg-brand-600 rounded-xl flex items-center justify-center">
              <Briefcase size={17} className="text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900">devhire<span className="text-brand-600">.</span></span>
          </Link>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 p-8">
          {/* Tab switcher */}
          <div className="flex bg-gray-100 rounded-xl p-1 mb-7">
            {[["login", "Sign in"], ["register", "Create account"]].map(([key, label]) => (
              <button
                key={key}
                onClick={() => setTab(key)}
                className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${
                  tab === key
                    ? "bg-white text-gray-900 shadow-sm"
                    : "text-gray-500 hover:text-gray-700"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="space-y-4">
            {tab === "register" && (
              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">
                  Full name
                </label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => upd("name", e.target.value)}
                  placeholder="Jane Smith"
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">
                Email
              </label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => upd("email", e.target.value)}
                placeholder="you@company.com"
                className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
              />
            </div>

            <div>
              <div className="flex justify-between mb-1.5">
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                  Password
                </label>
                {tab === "login" && (
                  <button className="text-xs text-brand-600 hover:text-brand-700">
                    Forgot password?
                  </button>
                )}
              </div>
              <div className="relative">
                <input
                  type={showPass ? "text" : "password"}
                  value={form.password}
                  onChange={(e) => upd("password", e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-4 py-2.5 pr-11 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {tab === "register" && (
              <label className="flex items-start gap-2.5 cursor-pointer">
                <input type="checkbox" className="mt-0.5 w-4 h-4 rounded border-gray-300 text-brand-600 focus:ring-brand-500" />
                <span className="text-xs text-gray-500 leading-relaxed">
                  I agree to devhire's{" "}
                  <span className="text-brand-600">Terms of Service</span> and{" "}
                  <span className="text-brand-600">Privacy Policy</span>
                </span>
              </label>
            )}

            <button
              onClick={() => setDone(true)}
              className="w-full bg-brand-600 text-white font-semibold py-3 rounded-xl hover:bg-brand-700 transition-colors text-sm mt-2"
            >
              {tab === "login" ? "Sign in" : "Create account"}
            </button>
          </div>

          {/* Divider */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-100" />
            </div>
            <div className="relative flex justify-center">
              <span className="px-3 bg-white text-xs text-gray-400">or continue with</span>
            </div>
          </div>

          {/* OAuth */}
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: "GitHub", icon: "github" },
              { label: "Google", icon: "google" },
            ].map(({ label, icon }) => (
              <button
                key={label}
                onClick={() => setDone(true)}
                className="flex items-center justify-center gap-2 border border-gray-200 rounded-xl py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-50 hover:border-gray-300 transition-all"
              >
                <img
                  src={`https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/${icon}.svg`}
                  alt={label}
                  className="w-4 h-4 opacity-60"
                  onError={(e) => { e.target.style.display = "none"; }}
                />
                {label}
              </button>
            ))}
          </div>
        </div>

        <p className="text-center text-xs text-gray-400 mt-6">
          {tab === "login" ? (
            <>Don't have an account?{" "}
              <button onClick={() => setTab("register")} className="text-brand-600 font-medium">Sign up free</button>
            </>
          ) : (
            <>Already have an account?{" "}
              <button onClick={() => setTab("login")} className="text-brand-600 font-medium">Sign in</button>
            </>
          )}
        </p>
      </div>
    </div>
  );
}
