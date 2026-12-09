import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Brain,
  CheckCircle2,
  Clock,
  Cloud,
  Code,
  Database,
  Palette,
  Search,
  Shield,
  Smartphone,
  Sparkles,
  Star,
  TrendingUp,
} from "lucide-react";
import { apiUrl } from "../api";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800&q=80";

const categories = [
  {
    name: "Web Development",
    icon: Code,
    badge: "bg-blue-50 text-blue-600 ring-blue-100",
  },
  {
    name: "Data Science",
    icon: Database,
    badge: "bg-purple-50 text-purple-600 ring-purple-100",
  },
  {
    name: "AI & Machine Learning",
    icon: Brain,
    badge: "bg-indigo-50 text-indigo-600 ring-indigo-100",
  },
  {
    name: "UI/UX Design",
    icon: Palette,
    badge: "bg-rose-50 text-rose-600 ring-rose-100",
  },
  {
    name: "Cybersecurity",
    icon: Shield,
    badge: "bg-amber-50 text-amber-600 ring-amber-100",
  },
  {
    name: "Cloud Computing",
    icon: Cloud,
    badge: "bg-cyan-50 text-cyan-600 ring-cyan-100",
  },
  {
    name: "Mobile App Development",
    icon: Smartphone,
    badge: "bg-emerald-50 text-emerald-600 ring-emerald-100",
  },
  {
    name: "Business & Marketing",
    icon: TrendingUp,
    badge: "bg-orange-50 text-orange-600 ring-orange-100",
  },
];

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Software Developer",
    content:
      "CareerCourse helped me transition from marketing to tech. I found the right bootcamp and landed my dream job in 6 months.",
  },
  {
    name: "Michael Chen",
    role: "Data Analyst",
    content:
      "Comparing courses across platforms saved me hours of research and hundreds in fees before committing to a track.",
  },
  {
    name: "Emily Rodriguez",
    role: "UX Designer",
    content:
      "The career quiz pointed me in the right direction right away. The recommended courses matched my exact skill gaps.",
  },
];

function formatPrice(price) {
  if (price === 0 || price === "0") return "Free";
  return `₹${Number(price).toLocaleString("en-IN")}`;
}

export default function HomePage() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [topCourses, setTopCourses] = useState([]);
  const [topCoursesLoading, setTopCoursesLoading] = useState(true);

  const handleSearch = (e) => {
    e.preventDefault();
    const query = searchQuery.trim();
    if (!query) {
      navigate("/course");
      return;
    }
    navigate(`/course?search=${encodeURIComponent(query)}`);
  };

  useEffect(() => {
    let active = true;
    const fetchTopCourses = async () => {
      try {
        const response = await fetch(apiUrl("/api/courses"));
        const data = await response.json();

        if (active && Array.isArray(data)) {
          const sorted = [...data].sort(
            (a, b) => (b.rating || 0) - (a.rating || 0)
          );
          setTopCourses(sorted.slice(0, 4));
        }
      } catch (error) {
        console.error("Failed to fetch top courses", error);
      } finally {
        if (active) setTopCoursesLoading(false);
      }
    };

    fetchTopCourses();
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="w-full">
      {/* HERO */}
      <section className="relative overflow-hidden bg-slate-950 text-white py-16 sm:py-22 lg:py-26">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(60% 55% at 50% 0%, rgba(99, 102, 241, 0.28) 0%, rgba(15, 23, 42, 0) 75%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 left-1/2 -translate-x-1/2 w-[48rem] h-64 rounded-full bg-violet-600/15 blur-3xl"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">


            <h1 className="fluid-hero-title font-extrabold text-white mb-5">
              Find the Right Courses for Your Career
            </h1>

            <p className="text-base sm:text-lg text-slate-300 mb-9 max-w-2xl mx-auto leading-relaxed">
              Compare top-rated online courses across platforms by skill, level,
              and budget or take our quick quiz for a tailored learning path.
            </p>

            {/* SEARCH BAR */}
            <search>
              <form
                onSubmit={handleSearch}
                className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-2 max-w-2xl mx-auto mb-8 shadow-2xl shadow-black/25"
              >
                <div className="flex flex-col sm:flex-row gap-2">
                  <div className="min-w-0 flex-1 flex items-center bg-white rounded-xl px-4">
                    <Search
                      className="w-5 h-5 text-slate-400 shrink-0"
                      aria-hidden="true"
                    />
                    <label htmlFor="home-search" className="sr-only">
                      Search courses, skills, or career paths
                    </label>
                    <input
                      id="home-search"
                      name="search"
                      type="search"
                      autoCorrect="off"
                      autoCapitalize="none"
                      spellCheck={false}
                      placeholder="Search courses, skills, or instructors..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="min-w-0 flex-1 bg-transparent border-none outline-none px-3 py-3 text-base text-slate-900 placeholder:text-slate-400"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto px-6 py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-500 transition-colors font-semibold text-sm sm:text-base whitespace-nowrap cursor-pointer"
                  >
                    Search Courses
                  </button>
                </div>
              </form>
            </search>

            {/* CTA BUTTONS */}
            <div className="flex flex-col sm:flex-row gap-3.5 justify-center">
              <Link
                to="/course"
                className="w-full sm:w-auto px-7 py-3 bg-white text-slate-900 rounded-xl hover:bg-slate-100 transition-colors font-semibold text-sm sm:text-base inline-flex items-center justify-center gap-2 shadow-sm"
              >
                <span>Explore Catalog</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>

              <Link
                to="/carrerquiz"
                className="w-full sm:w-auto px-7 py-3 bg-white/10 text-white border border-white/20 rounded-xl hover:bg-white/15 transition-colors font-semibold text-sm sm:text-base inline-flex items-center justify-center"
              >
                Take Career Quiz
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="py-14 sm:py-18 bg-slate-50 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-2">
              Explore Popular Categories
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Jump straight into curated courses by discipline.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-5">
            {categories.map((category) => (
              <Link
                key={category.name}
                to={`/course?category=${encodeURIComponent(category.name)}`}
                className="group bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-md hover:border-indigo-200 hover:-translate-y-0.5 transition-all flex flex-col items-center text-center"
              >
                <div
                  className={`w-12 h-12 rounded-xl ring-1 ring-inset flex items-center justify-center mb-3.5 transition-transform group-hover:scale-105 ${category.badge}`}
                >
                  <category.icon className="w-6 h-6" aria-hidden="true" />
                </div>
                <h3 className="font-semibold text-sm sm:text-base text-slate-900 group-hover:text-indigo-700 transition-colors">
                  {category.name}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* TOP COURSES */}
      <section className="py-14 sm:py-18 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end gap-4 mb-9">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-1.5">
                Top Rated Courses
              </h2>
              <p className="text-sm sm:text-base text-slate-600">
                Highest-rated picks across learning platforms.
              </p>
            </div>

            <Link
              to="/course"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 hover:text-indigo-700 self-start sm:self-auto"
            >
              <span>View all courses</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          {topCoursesLoading ? (
            <div className="grid md:grid-cols-2 gap-6" aria-busy="true">
              {[0, 1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="bg-slate-50 rounded-2xl border border-slate-200/80 overflow-hidden animate-pulse"
                >
                  <div className="h-52 bg-slate-200" />
                  <div className="p-6 space-y-3">
                    <div className="h-4 w-24 bg-slate-200 rounded" />
                    <div className="h-6 w-3/4 bg-slate-200 rounded" />
                    <div className="h-4 w-1/2 bg-slate-200 rounded" />
                  </div>
                </div>
              ))}
            </div>
          ) : topCourses.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-10 text-center">
              <p className="text-slate-600">No courses available right now.</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-6">
              {topCourses.map((course) => (
                <Link
                  key={course._id}
                  to={`/courses/${course._id}`}
                  className="group bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden hover:shadow-lg hover:border-indigo-200 transition-all flex flex-col"
                >
                  <div className="relative h-52 overflow-hidden bg-slate-100">
                    <img
                      src={course.image || FALLBACK_IMAGE}
                      alt={course.title}
                      onError={(e) => {
                        e.currentTarget.src = FALLBACK_IMAGE;
                      }}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <span className="absolute top-3 right-3 px-3 py-1 rounded-full bg-white/95 backdrop-blur-xs text-slate-900 text-xs font-semibold shadow-xs border border-slate-200/80">
                      {formatPrice(course.price)}
                    </span>
                  </div>

                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex items-center justify-between gap-3 mb-2.5">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-md bg-indigo-50 text-indigo-700 text-xs font-semibold">
                        {course.platform}
                      </span>
                      <span className="text-xs font-medium text-slate-500">
                        {course.level}
                      </span>
                    </div>

                    <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-1.5 group-hover:text-indigo-700 transition-colors">
                      {course.title}
                    </h3>

                    <p className="text-sm text-slate-600 mb-5">
                      {course.instructor}
                    </p>

                    <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between text-xs sm:text-sm text-slate-600">
                      <div className="flex items-center gap-1.5 font-medium text-slate-900">
                        <Star
                          className="w-4 h-4 text-amber-500 fill-amber-400"
                          aria-hidden="true"
                        />
                        <span>{(course.rating || 0).toFixed(1)}</span>
                      </div>

                      <div className="flex items-center gap-1.5 text-slate-500">
                        <Clock className="w-4 h-4" aria-hidden="true" />
                        <span>{course.duration}</span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-14 sm:py-18 bg-slate-50 border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-2">
              What Learners Say
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Stories from students and career switchers using CareerCourse.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.name}
                className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs flex flex-col"
              >
                <div className="flex gap-1 mb-4" aria-label="5 out of 5 stars">
                  {[0, 1, 2, 3, 4].map((star) => (
                    <Star
                      key={star}
                      className="w-4 h-4 text-amber-500 fill-amber-400"
                      aria-hidden="true"
                    />
                  ))}
                </div>

                <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6 flex-1">
                  &ldquo;{testimonial.content}&rdquo;
                </p>

                <div className="pt-4 border-t border-slate-100">
                  <div className="font-semibold text-sm text-slate-900">
                    {testimonial.name}
                  </div>
                  <div className="text-xs text-slate-500">
                    {testimonial.role}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="relative overflow-hidden bg-slate-900 text-white py-14 sm:py-18">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(50% 80% at 10% 50%, rgba(79, 70, 229, 0.25) 0%, rgba(15, 23, 42, 0) 70%)",
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 text-center lg:text-left">
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
                Not Sure Where to Start?
              </h2>
              <p className="text-slate-300 text-base sm:text-lg mb-7 max-w-xl mx-auto lg:mx-0">
                Take our quick career quiz to uncover your ideal skill track and
                curated course recommendations.
              </p>

              <ul className="space-y-3 mb-8 text-sm sm:text-base text-slate-200 list-none p-0 m-0 inline-block text-left">
                {[
                  "Personalized career track recommendations",
                  "Curated courses filtered to your interests",
                  "Clear skill roadmap before you enroll",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2.5">
                    <CheckCircle2
                      className="w-5 h-5 text-indigo-400 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div>
                <Link
                  to="/carrerquiz"
                  className="bg-indigo-600 text-white px-7 py-3.5 rounded-xl hover:bg-indigo-500 transition-colors inline-flex items-center justify-center gap-2 font-semibold text-sm sm:text-base shadow-sm"
                >
                  <span>Start Career Quiz</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="bg-white/5 border border-white/10 rounded-2xl p-4 sm:p-6 backdrop-blur-xs">
                <div className="grid grid-cols-2 gap-3 sm:gap-4">
                  {[
                    { num: "50K+", label: "Courses Indexed" },
                    { num: "100+", label: "Platforms Covered" },
                    { num: "2M+", label: "Learners Guided" },
                    { num: "4.8", label: "Average Rating" },
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      className="bg-slate-950/60 border border-white/10 rounded-xl p-5 text-center"
                    >
                      <div className="text-2xl sm:text-3xl font-extrabold text-indigo-400 mb-1">
                        {stat.num}
                      </div>
                      <div className="text-xs sm:text-sm text-slate-300">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
