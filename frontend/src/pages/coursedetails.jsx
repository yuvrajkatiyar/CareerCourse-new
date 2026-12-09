import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  AlertCircle,
  ArrowLeft,
  Clock,
  ExternalLink,
  GraduationCap,
  Layers,
  Star,
} from "lucide-react";
import { apiUrl } from "../api";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1200&q=80";

function formatPrice(price) {
  if (price === 0 || price === "0") return "Free";
  return `₹${Number(price).toLocaleString("en-IN")}`;
}

function isSafeHttpUrl(url) {
  if (!url) return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

export default function CourseDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [authNotice, setAuthNotice] = useState("");
  const token = localStorage.getItem("token");

  const handleEnroll = () => {
    if (!token) {
      setAuthNotice("Please log in to continue to the course platform.");
      return;
    }

    if (!isSafeHttpUrl(course?.enrollLink)) {
      setAuthNotice("Enrollment link is currently unavailable for this course.");
      return;
    }

    window.open(course.enrollLink, "_blank", "noopener,noreferrer");
  };

  useEffect(() => {
    let active = true;
    const fetchCourse = async () => {
      setLoading(true);
      setError("");
      try {
        const response = await fetch(apiUrl(`/api/courses/${id}`));
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to load course details.");
        }

        if (active) setCourse(data);
      } catch (err) {
        console.error(err);
        if (active) setError(err.message || "Course not found.");
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchCourse();
    return () => {
      active = false;
    };
  }, [id]);

  if (loading) {
    return (
      <div className="flex-1 bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto bg-white rounded-3xl border border-slate-200/80 overflow-hidden animate-pulse">
          <div className="h-80 bg-slate-200" />
          <div className="p-8 sm:p-10 space-y-4">
            <div className="h-5 w-32 bg-slate-200 rounded" />
            <div className="h-10 w-3/4 bg-slate-200 rounded" />
            <div className="h-20 w-full bg-slate-200 rounded" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !course) {
    return (
      <div className="flex-1 bg-slate-50 flex items-center justify-center px-4 py-16">
        <div className="max-w-md w-full bg-white rounded-2xl border border-slate-200/80 shadow-xs p-8 text-center">
          <AlertCircle
            className="w-10 h-10 text-red-600 mx-auto mb-4"
            aria-hidden="true"
          />
          <h1 className="text-xl font-bold text-slate-900 mb-2">
            Course Unavailable
          </h1>
          <p className="text-sm text-slate-600 mb-6">
            {error || "We could not find the course you requested."}
          </p>
          <Link
            to="/course"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-indigo-600 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Courses</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 bg-slate-50 py-10 sm:py-14 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <Link
          to="/course"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900 mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Course Catalog</span>
        </Link>

        <article className="bg-white rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden">
          <div className="relative h-64 sm:h-96 bg-slate-100">
            <img
              src={course.image || FALLBACK_IMAGE}
              alt={course.title}
              onError={(e) => {
                e.currentTarget.src = FALLBACK_IMAGE;
              }}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="p-6 sm:p-10">
            <div className="flex flex-wrap items-center gap-2.5 mb-5">
              <span className="bg-indigo-50 text-indigo-700 ring-1 ring-inset ring-indigo-200/80 px-3 py-1 rounded-full text-xs font-semibold">
                {course.platform}
              </span>
              <span className="bg-slate-100 text-slate-700 px-3 py-1 rounded-full text-xs font-medium">
                {course.level}
              </span>
              {course.category && (
                <span className="inline-flex items-center gap-1 bg-slate-100 text-slate-700 px-3 py-1 rounded-full text-xs font-medium">
                  <Layers className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
                  <span>{course.category}</span>
                </span>
              )}
            </div>

            <h1 className="fluid-page-title font-extrabold text-slate-900 mb-4">
              {course.title}
            </h1>

            <p className="text-slate-600 text-base sm:text-lg mb-8 leading-relaxed max-w-[65ch]">
              {course.description ||
                "Explore this curated course on its original learning platform."}
            </p>

            {/* STATS */}
            <div className="grid sm:grid-cols-3 gap-4 mb-8">
              <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-5">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-500 mb-1.5">
                  <GraduationCap className="w-4 h-4 text-indigo-600" aria-hidden="true" />
                  <span>Instructor</span>
                </div>
                <p className="text-base sm:text-lg font-bold text-slate-900">
                  {course.instructor}
                </p>
              </div>

              <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-5">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-500 mb-1.5">
                  <Clock className="w-4 h-4 text-indigo-600" aria-hidden="true" />
                  <span>Duration</span>
                </div>
                <p className="text-base sm:text-lg font-bold text-slate-900">
                  {course.duration}
                </p>
              </div>

              <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-5">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-500 mb-1.5">
                  <Star
                    className="w-4 h-4 text-amber-500 fill-amber-400"
                    aria-hidden="true"
                  />
                  <span>Rating</span>
                </div>
                <p className="text-base sm:text-lg font-bold text-slate-900">
                  {(course.rating || 0).toFixed(1)} / 5.0
                </p>
              </div>
            </div>

            {authNotice && (
              <div
                role="alert"
                className="mb-6 rounded-xl bg-amber-50 border border-amber-200 px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm text-amber-900"
              >
                <div className="flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" aria-hidden="true" />
                  <span>{authNotice}</span>
                </div>
                {!token && (
                  <button
                    type="button"
                    onClick={() => navigate("/login")}
                    className="px-3.5 py-1.5 rounded-lg bg-amber-900 text-white text-xs font-semibold hover:bg-amber-800 self-start sm:self-auto"
                  >
                    Go to Login
                  </button>
                )}
              </div>
            )}

            {/* ENROLL BAR */}
            <div className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 mb-1">
                  Course Price
                </p>
                <p className="text-3xl sm:text-4xl font-extrabold text-slate-900">
                  {formatPrice(course.price)}
                </p>
              </div>

              <button
                type="button"
                onClick={handleEnroll}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-indigo-600 text-white rounded-xl font-semibold text-base hover:bg-indigo-700 transition-colors shadow-sm cursor-pointer"
              >
                <span>Enroll on {course.platform}</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
