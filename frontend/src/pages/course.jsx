import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { AlertCircle, Clock, Filter, Search, Star, X } from "lucide-react";
import { apiUrl } from "../api";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800&q=80";

const CATEGORY_OPTIONS = [
  "Web Development",
  "Data Science",
  "AI & Machine Learning",
  "UI/UX Design",
  "Cybersecurity",
  "Cloud Computing",
  "Mobile App Development",
  "Business & Marketing",
];

const PLATFORM_OPTIONS = ["Udemy", "Coursera", "YouTube", "Apna College"];
const LEVEL_OPTIONS = ["Beginner", "Intermediate", "Advanced"];

function formatPrice(price) {
  if (price === 0 || price === "0") return "Free";
  return `₹${Number(price).toLocaleString("en-IN")}`;
}

export default function CoursesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [allCourses, setAllCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showFilters, setShowFilters] = useState(false);

  const searchParam = searchParams.get("search") || "";
  const categoryParam = searchParams.get("category") || "";
  const urlKey = `${searchParam}::${categoryParam}`;
  const [prevUrlKey, setPrevUrlKey] = useState(urlKey);

  const [filters, setFilters] = useState({
    search: searchParam,
    category: categoryParam,
    platform: "",
    level: "",
    rating: "",
    isFree: false,
  });

  if (urlKey !== prevUrlKey) {
    setPrevUrlKey(urlKey);
    setFilters((prev) => ({
      ...prev,
      search: searchParam,
      category: categoryParam,
    }));
  }

  useEffect(() => {
    let active = true;
    const fetchCourses = async () => {
      setLoading(true);
      setError("");

      try {
        const query = new URLSearchParams();
        if (searchParam) query.set("search", searchParam);
        const queryString = query.toString();
        const url = `${apiUrl("/api/courses")}${queryString ? `?${queryString}` : ""
          }`;
        const response = await fetch(url);

        if (!response.ok) {
          throw new Error(`Unable to load courses (${response.status}).`);
        }

        const data = await response.json();
        if (!Array.isArray(data)) {
          throw new Error("Unexpected response while loading courses.");
        }

        if (active) setAllCourses(data);
      } catch (err) {
        console.error("Failed to fetch courses", err);
        if (active) setError(err.message || "Unable to load courses.");
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchCourses();
    return () => {
      active = false;
    };
  }, [searchParam]);

  const filteredCourses = allCourses.filter((course) => {
    if (filters.search) {
      const q = filters.search.toLowerCase();
      const matchesTitle = (course.title || "").toLowerCase().includes(q);
      const matchesInstructor = (course.instructor || "")
        .toLowerCase()
        .includes(q);
      const matchesCategory = (course.category || "").toLowerCase().includes(q);
      if (!matchesTitle && !matchesInstructor && !matchesCategory) return false;
    }

    if (
      filters.category &&
      (course.category || "").toLowerCase() !== filters.category.toLowerCase()
    ) {
      return false;
    }

    if (filters.platform && course.platform !== filters.platform) return false;

    if (
      filters.level &&
      (course.level || "").toLowerCase() !== filters.level.toLowerCase()
    ) {
      return false;
    }

    if (filters.rating && (course.rating || 0) < parseFloat(filters.rating)) {
      return false;
    }

    if (filters.isFree && Number(course.price) > 0) return false;

    return true;
  });

  const activeFilterCount = [
    filters.search,
    filters.category,
    filters.platform,
    filters.level,
    filters.rating,
    filters.isFree ? "free" : "",
  ].filter(Boolean).length;

  const clearFilters = () => {
    setFilters({
      search: "",
      category: "",
      platform: "",
      level: "",
      rating: "",
      isFree: false,
    });
    if (searchParam || categoryParam) {
      setSearchParams({});
    }
  };

  return (
    <div className="flex-1 bg-slate-50">
      {/* HEADER */}
      <section className="relative overflow-hidden bg-slate-950 text-white py-12 sm:py-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(55% 70% at 50% 0%, rgba(79, 70, 229, 0.25) 0%, rgba(15, 23, 42, 0) 75%)",
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="fluid-page-title font-extrabold text-white mb-3">
            Course Catalog
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto">
            Explore {allCourses.length} curated courses across top learning
            platforms. Filter by category, level, platform, or rating.
          </p>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          {/* FILTER SIDEBAR / MOBILE DRAWER */}
          {showFilters && (
            <div
              className="fixed inset-0 z-40 bg-slate-950/50 backdrop-blur-xs lg:hidden"
              onClick={() => setShowFilters(false)}
              aria-hidden="true"
            />
          )}

          <aside
            className={`${showFilters
                ? "fixed inset-y-0 left-0 z-50 w-80 max-w-[85vw] overflow-y-auto p-4 bg-slate-50 shadow-2xl"
                : "hidden"
              } lg:block lg:static lg:w-72 lg:shrink-0 lg:p-0 lg:bg-transparent lg:shadow-none`}
          >
            <search>
              <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-xs lg:sticky lg:top-24">
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-100">
                  <h2 className="font-bold text-base text-slate-900 flex items-center gap-2">
                    <Filter className="w-4 h-4 text-indigo-600" aria-hidden="true" />
                    <span>Filters</span>
                    {activeFilterCount > 0 && (
                      <span className="ml-1 px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 text-xs font-semibold">
                        {activeFilterCount}
                      </span>
                    )}
                  </h2>

                  <button
                    type="button"
                    onClick={() => setShowFilters(false)}
                    className="lg:hidden p-1.5 rounded-lg text-slate-500 hover:bg-slate-100"
                    aria-label="Close filters"
                  >
                    <X className="w-5 h-5" aria-hidden="true" />
                  </button>
                </div>

                <div className="space-y-5">
                  <div>
                    <label
                      htmlFor="filter-search"
                      className="block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-2"
                    >
                      Search
                    </label>
                    <div className="relative">
                      <Search
                        className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                        aria-hidden="true"
                      />
                      <input
                        id="filter-search"
                        type="search"
                        autoCorrect="off"
                        autoCapitalize="none"
                        spellCheck={false}
                        placeholder="Title, skill, instructor..."
                        value={filters.search}
                        onChange={(e) =>
                          setFilters({ ...filters, search: e.target.value })
                        }
                        className="w-full pl-9 pr-3 py-2.5 bg-white border border-slate-300 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-600 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="filter-category"
                      className="block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-2"
                    >
                      Category
                    </label>
                    <select
                      id="filter-category"
                      value={filters.category}
                      onChange={(e) =>
                        setFilters({ ...filters, category: e.target.value })
                      }
                      className="w-full px-3 py-2.5 bg-white border border-slate-300 rounded-xl text-sm text-slate-900 focus:border-indigo-600 focus:outline-none"
                    >
                      <option value="">All Categories</option>
                      {CATEGORY_OPTIONS.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="filter-platform"
                      className="block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-2"
                    >
                      Platform
                    </label>
                    <select
                      id="filter-platform"
                      value={filters.platform}
                      onChange={(e) =>
                        setFilters({ ...filters, platform: e.target.value })
                      }
                      className="w-full px-3 py-2.5 bg-white border border-slate-300 rounded-xl text-sm text-slate-900 focus:border-indigo-600 focus:outline-none"
                    >
                      <option value="">All Platforms</option>
                      {PLATFORM_OPTIONS.map((plat) => (
                        <option key={plat} value={plat}>
                          {plat}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="filter-level"
                      className="block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-2"
                    >
                      Level
                    </label>
                    <select
                      id="filter-level"
                      value={filters.level}
                      onChange={(e) =>
                        setFilters({ ...filters, level: e.target.value })
                      }
                      className="w-full px-3 py-2.5 bg-white border border-slate-300 rounded-xl text-sm text-slate-900 focus:border-indigo-600 focus:outline-none"
                    >
                      <option value="">All Levels</option>
                      {LEVEL_OPTIONS.map((lvl) => (
                        <option key={lvl} value={lvl}>
                          {lvl}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="filter-rating"
                      className="block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-2"
                    >
                      Minimum Rating
                    </label>
                    <select
                      id="filter-rating"
                      value={filters.rating}
                      onChange={(e) =>
                        setFilters({ ...filters, rating: e.target.value })
                      }
                      className="w-full px-3 py-2.5 bg-white border border-slate-300 rounded-xl text-sm text-slate-900 focus:border-indigo-600 focus:outline-none"
                    >
                      <option value="">All Ratings</option>
                      <option value="4">4+ Stars</option>
                      <option value="3">3+ Stars</option>
                      <option value="2">2+ Stars</option>
                    </select>
                  </div>

                  <div className="pt-1">
                    <label className="inline-flex items-center gap-2.5 text-sm text-slate-700 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={filters.isFree}
                        onChange={(e) =>
                          setFilters({ ...filters, isFree: e.target.checked })
                        }
                        className="w-4 h-4 rounded accent-indigo-600"
                      />
                      <span className="font-medium">Free courses only</span>
                    </label>
                  </div>

                  <button
                    type="button"
                    onClick={clearFilters}
                    disabled={activeFilterCount === 0}
                    className="w-full px-4 py-2.5 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 disabled:opacity-50 rounded-xl transition-colors"
                  >
                    Reset Filters
                  </button>
                </div>
              </div>
            </search>
          </aside>

          {/* RESULTS GRID */}
          <div className="flex-1 min-w-0 w-full">
            <div className="flex items-center justify-between gap-4 mb-6">
              <p className="text-sm text-slate-600">
                Showing{" "}
                <span className="font-semibold text-slate-900">
                  {filteredCourses.length}
                </span>{" "}
                of{" "}
                <span className="font-semibold text-slate-900">
                  {allCourses.length}
                </span>{" "}
                courses
              </p>

              <button
                type="button"
                onClick={() => setShowFilters(true)}
                className="lg:hidden inline-flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 text-slate-800 rounded-xl text-sm font-medium shadow-xs hover:bg-slate-50"
              >
                <Filter className="w-4 h-4 text-indigo-600" aria-hidden="true" />
                <span>Filters</span>
                {activeFilterCount > 0 && (
                  <span className="px-1.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 text-xs font-semibold">
                    {activeFilterCount}
                  </span>
                )}
              </button>
            </div>

            {loading ? (
              <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6" aria-busy="true">
                {[0, 1, 2, 3, 4, 5].map((item) => (
                  <div
                    key={item}
                    className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden animate-pulse"
                  >
                    <div className="h-44 bg-slate-200" />
                    <div className="p-5 space-y-3">
                      <div className="h-3.5 w-20 bg-slate-200 rounded" />
                      <div className="h-5 w-4/5 bg-slate-200 rounded" />
                      <div className="h-3.5 w-1/2 bg-slate-200 rounded" />
                    </div>
                  </div>
                ))}
              </div>
            ) : error ? (
              <div
                role="alert"
                className="bg-red-50 border border-red-200 rounded-2xl p-6 flex items-start gap-3 text-red-800"
              >
                <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h2 className="font-semibold text-sm mb-1">
                    Could not load courses
                  </h2>
                  <p className="text-sm text-red-700">{error}</p>
                </div>
              </div>
            ) : filteredCourses.length === 0 ? (
              <div className="bg-white border border-slate-200/80 rounded-2xl p-12 text-center shadow-xs">
                <h2 className="text-lg font-bold text-slate-900 mb-2">
                  No matching courses found
                </h2>
                <p className="text-sm text-slate-600 mb-6">
                  Try widening your search terms or clearing active filters.
                </p>
                <button
                  type="button"
                  onClick={clearFilters}
                  className="px-5 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 transition-colors"
                >
                  Clear All Filters
                </button>
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredCourses.map((course) => (
                  <Link
                    key={course._id}
                    to={`/courses/${course._id}`}
                    className="group bg-white rounded-2xl overflow-hidden border border-slate-200/80 shadow-xs hover:shadow-lg hover:border-indigo-200 transition-all duration-300 flex flex-col"
                  >
                    <div className="relative h-44 overflow-hidden bg-slate-100">
                      <img
                        src={course.image || FALLBACK_IMAGE}
                        alt={course.title}
                        onError={(e) => {
                          e.currentTarget.src = FALLBACK_IMAGE;
                        }}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <span className="absolute top-3 right-3 bg-white/95 backdrop-blur-xs px-2.5 py-1 rounded-full text-xs font-semibold text-slate-900 shadow-xs border border-slate-200/80">
                        {formatPrice(course.price)}
                      </span>
                    </div>

                    <div className="p-5 flex-1 flex flex-col">
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-md bg-indigo-50 text-indigo-700 text-xs font-semibold">
                          {course.platform}
                        </span>
                        <span className="text-xs text-slate-500 font-medium">
                          {course.category}
                        </span>
                      </div>

                      <h3 className="text-base font-bold text-slate-900 mb-1.5 line-clamp-2 group-hover:text-indigo-700 transition-colors">
                        {course.title}
                      </h3>

                      <p className="text-xs text-slate-600 mb-4">
                        {course.instructor}
                      </p>

                      <div className="mt-auto pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
                        <div className="flex items-center gap-1 font-medium text-slate-900">
                          <Star
                            className="w-3.5 h-3.5 fill-amber-400 text-amber-500"
                            aria-hidden="true"
                          />
                          <span>{(course.rating || 0).toFixed(1)}</span>
                        </div>

                        <div className="flex items-center gap-3">
                          <span className="inline-flex items-center gap-1 text-slate-500">
                            <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>{course.duration}</span>
                          </span>
                          <span className="px-2 py-0.5 bg-slate-100 text-slate-700 rounded-md font-medium">
                            {course.level}
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
