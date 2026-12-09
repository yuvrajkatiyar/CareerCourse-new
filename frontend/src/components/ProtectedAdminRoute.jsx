import { Link, Navigate } from "react-router-dom";
import { ArrowLeft, ShieldAlert } from "lucide-react";

export default function ProtectedAdminRoute({ children }) {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if (role !== "admin") {
    return (
      <div className="flex-1 bg-slate-50 flex items-center justify-center px-4 py-16">
        <div className="w-full max-w-md">
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200/80 p-8 text-center">
            <div className="mx-auto mb-5 flex items-center justify-center w-14 h-14 rounded-2xl bg-red-50 border border-red-100">
              <ShieldAlert className="w-7 h-7 text-red-600" aria-hidden="true" />
            </div>

            <h1 className="text-2xl font-bold text-slate-900 mb-2">
              Access Denied
            </h1>

            <p className="text-sm text-slate-600 leading-relaxed mb-7">
              You don&apos;t have permission to access the admin dashboard. Please
              sign in with an administrator account.
            </p>

            <div className="space-y-2.5">
              <Link
                to="/admin-login"
                className="inline-flex items-center justify-center w-full bg-slate-900 text-white text-sm font-medium py-2.5 px-5 rounded-xl hover:bg-indigo-600 transition-colors"
              >
                Go to Admin Login
              </Link>

              <Link
                to="/"
                className="inline-flex items-center justify-center gap-2 w-full bg-slate-100 py-2.5 px-5 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-200 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                Back to CareerCourse
              </Link>
            </div>
          </div>

          <p className="text-center text-xs text-slate-500 mt-5">
            CareerCourse • Admin Portal
          </p>
        </div>
      </div>
    );
  }

  return children;
}
