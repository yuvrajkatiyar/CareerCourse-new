import { Link } from "react-router-dom";
import { GraduationCap } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800/80 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* BRAND */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link to="/" className="inline-flex items-center gap-2.5 mb-4">
              <div className="bg-gradient-to-br from-indigo-500 to-violet-600 p-2 rounded-xl">
                <GraduationCap className="w-5 h-5 text-white" aria-hidden="true" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white">
                Career<span className="text-indigo-400">Course</span>
              </span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed max-w-xs">
              Discover and compare curated online courses from top platforms
              worldwide. Build skills tailored to your career goals.
            </p>
          </div>

          {/* COMPANY */}
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-200 mb-4">
              Company
            </h2>
            <ul className="space-y-3 text-sm list-none m-0 p-0">
              <li>
                <Link
                  to="/about"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* RESOURCES */}
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-200 mb-4">
              Resources
            </h2>
            <ul className="space-y-3 text-sm list-none m-0 p-0">
              <li>
                <Link
                  to="/course"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Browse Courses
                </Link>
              </li>
              <li>
                <Link
                  to="/carrerquiz"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Career Quiz
                </Link>
              </li>
            </ul>
          </div>

          {/* LEGAL */}
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-200 mb-4">
              Legal
            </h2>
            <ul className="space-y-3 text-sm list-none m-0 p-0">
              <li>
                <Link
                  to="/privacypolicy"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  to="/disclaimer"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Disclaimer
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800/80 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} CareerCourse. All rights reserved.</p>
          <p>Curated learning discovery across top global platforms.</p>
        </div>
      </div>
    </footer>
  );
}
