import { useEffect, useId, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { GraduationCap, LogOut, Menu, ShieldCheck, User, X } from "lucide-react";

function getAuthState() {
  return {
    token: localStorage.getItem("token"),
    name: localStorage.getItem("name"),
    role: localStorage.getItem("role"),
  };
}

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const mobileMenuId = useId();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [auth, setAuth] = useState(getAuthState);

  useEffect(() => {
    const syncAuth = () => setAuth(getAuthState());
    window.addEventListener("authchange", syncAuth);
    window.addEventListener("storage", syncAuth);
    return () => {
      window.removeEventListener("authchange", syncAuth);
      window.removeEventListener("storage", syncAuth);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("name");
    localStorage.removeItem("role");
    window.dispatchEvent(new Event("authchange"));
    setMobileOpen(false);
    navigate("/");
  };

  const navItems = [
    { to: "/", label: "Home" },
    { to: "/course", label: "Courses" },
    { to: "/carrerquiz", label: "Career Quiz" },
    { to: "/about", label: "About" },
    ...(auth.token && auth.role === "admin"
      ? [{ to: "/admindashboard", label: "Admin" }]
      : []),
  ];

  const isActivePath = (path) => {
    if (path === "/") return location.pathname === "/";
    if (path === "/course") {
      return (
        location.pathname === "/course" ||
        location.pathname.startsWith("/courses/")
      );
    }
    return location.pathname === path;
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white/85 backdrop-blur-md border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="Primary"
          className="flex items-center justify-between gap-4 min-h-16"
        >
          {/* BRAND */}
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-2.5 min-w-0 shrink-0 group"
          >
            <div className="bg-gradient-to-br from-indigo-600 to-violet-600 p-2 rounded-xl shadow-sm shadow-indigo-600/20 group-hover:shadow-md group-hover:shadow-indigo-600/25 transition-shadow">
              <GraduationCap className="w-5 h-5 text-white" aria-hidden="true" />
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-900">
              Career<span className="text-indigo-600">Course</span>
            </span>
          </Link>

          {/* DESKTOP NAV LINKS */}
          <ul className="hidden md:flex items-center gap-1 list-none m-0 p-0">
            {navItems.map((item) => {
              const active = isActivePath(item.to);
              return (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    aria-current={active ? "page" : undefined}
                    className={`relative px-3.5 py-2 rounded-lg text-sm font-medium transition-colors inline-flex items-center gap-1.5 whitespace-nowrap ${active
                      ? "bg-indigo-50 text-indigo-700 font-semibold ring-1 ring-inset ring-indigo-200/80"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-100/80"
                      }`}
                  >
                    {item.to === "/admindashboard" && (
                      <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                    )}
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* RIGHT ACTIONS */}
          <div className="flex items-center gap-2.5 shrink-0">
            {auth.token ? (
              <div className="hidden sm:flex items-center gap-2.5">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-100 border border-slate-200/80 text-sm text-slate-700 max-w-44">
                  <User className="w-4 h-4 text-indigo-600 shrink-0" aria-hidden="true" />
                  <span className="truncate font-medium">
                    {auth.name || "Account"}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-200 bg-white text-slate-700 hover:text-red-600 hover:border-red-200 hover:bg-red-50 text-sm font-medium transition-colors whitespace-nowrap"
                >
                  <LogOut className="w-4 h-4" aria-hidden="true" />
                  <span>Logout</span>
                </button>
              </div>
            ) : (
              <div className="hidden sm:flex items-center gap-2">
                <Link
                  to="/login"
                  className="px-3.5 py-2 rounded-lg text-sm font-medium text-slate-700 hover:text-slate-900 hover:bg-slate-100 transition-colors whitespace-nowrap"
                >
                  Log in
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-2 rounded-lg bg-slate-900 text-white text-sm font-medium hover:bg-indigo-600 transition-colors shadow-xs whitespace-nowrap"
                >
                  Get Started
                </Link>
              </div>
            )}

            {/* MOBILE MENU BUTTON */}
            <button
              type="button"
              aria-expanded={mobileOpen}
              aria-controls={mobileMenuId}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="md:hidden inline-flex items-center justify-center p-2 rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 transition-colors"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
              <span className="sr-only">
                {mobileOpen ? "Close menu" : "Open menu"}
              </span>
            </button>
          </div>
        </nav>

        {/* MOBILE DRAWER */}
        {mobileOpen && (
          <div
            id={mobileMenuId}
            className="md:hidden border-t border-slate-200/80 py-4 space-y-3"
          >
            <ul className="flex flex-col gap-1 list-none m-0 p-0">
              {navItems.map((item) => {
                const active = isActivePath(item.to);
                return (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      onClick={() => setMobileOpen(false)}
                      aria-current={active ? "page" : undefined}
                      className={`flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${active
                        ? "bg-indigo-50 text-indigo-700 font-semibold ring-1 ring-inset ring-indigo-200/80"
                        : "text-slate-700 hover:bg-slate-100"
                        }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="pt-3 border-t border-slate-200/80">
              {auth.token ? (
                <div className="flex items-center justify-between gap-3 px-1">
                  <div className="flex items-center gap-2 text-sm text-slate-700 min-w-0">
                    <User className="w-4 h-4 text-indigo-600 shrink-0" aria-hidden="true" />
                    <span className="truncate font-medium">
                      {auth.name || "Account"}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-red-200 bg-red-50 text-red-700 text-sm font-medium"
                  >
                    <LogOut className="w-4 h-4" aria-hidden="true" />
                    <span>Logout</span>
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-2">
                  <Link
                    to="/login"
                    onClick={() => setMobileOpen(false)}
                    className="text-center px-4 py-2.5 rounded-lg border border-slate-200 bg-white text-slate-700 text-sm font-medium hover:bg-slate-50"
                  >
                    Log in
                  </Link>
                  <Link
                    to="/register"
                    onClick={() => setMobileOpen(false)}
                    className="text-center px-4 py-2.5 rounded-lg bg-slate-900 text-white text-sm font-medium hover:bg-indigo-600"
                  >
                    Get Started
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
