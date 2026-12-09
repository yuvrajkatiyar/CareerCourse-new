import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Compass, Rocket } from "lucide-react";

export default function About() {
  return (
    <div className="flex-1 bg-slate-50">
      {/* HERO */}
      <section className="relative overflow-hidden bg-slate-950 text-white py-16 sm:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(55% 70% at 50% 0%, rgba(79, 70, 229, 0.25) 0%, rgba(15, 23, 42, 0) 75%)",
          }}
        />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="fluid-page-title font-extrabold text-white mb-4">
            About CareerCourse
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            CareerCourse helps students and professionals discover the best
            online courses for their future careers—making learning clear,
            comparable, and personalized.
          </p>
        </div>
      </section>

      {/* MISSION */}
      <section className="py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold mb-5 text-slate-900">
                Our Mission
              </h2>
              <p className="text-slate-600 text-base sm:text-lg leading-relaxed mb-5 max-w-[60ch]">
                Our mission is to guide learners toward the right learning path
                by bringing courses from top platforms worldwide into one place.
              </p>
              <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-[60ch]">
                Whether you want to become a developer, designer, data
                scientist, or entrepreneur, CareerCourse helps you match
                courses to your goals and budget.
              </p>
            </div>

            <div>
              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1200&q=80"
                alt="Students collaborating on laptops"
                className="rounded-3xl shadow-md border border-slate-200/80 w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-16 sm:py-20 bg-white border-y border-slate-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-center mb-12 text-slate-900">
            Why Choose CareerCourse?
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-7">
              <div className="w-11 h-11 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-4">
                <BookOpen className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="text-lg font-bold mb-2 text-slate-900">
                Course Comparison
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Compare courses across platforms like Udemy, Coursera, YouTube,
                and more at a glance.
              </p>
            </div>

            <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-7">
              <div className="w-11 h-11 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-4">
                <Compass className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="text-lg font-bold mb-2 text-slate-900">
                Career Guidance
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Get structured skill roadmaps and course matches based on your
                interests and experience level.
              </p>
            </div>

            <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-7">
              <div className="w-11 h-11 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-4">
                <Rocket className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="text-lg font-bold mb-2 text-slate-900">
                Skill Growth
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Focus on practical, in-demand skills that prepare you for real
                career transitions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {[
              { num: "50K+", label: "Courses Listed" },
              { num: "100+", label: "Learning Platforms" },
              { num: "2M+", label: "Students Helped" },
              { num: "4.8", label: "Average Rating" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="bg-white border border-slate-200/80 rounded-2xl shadow-xs p-6 text-center"
              >
                <div className="text-3xl font-extrabold text-indigo-600 mb-1.5">
                  {stat.num}
                </div>
                <p className="text-sm text-slate-600">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-slate-900 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">
            Start Your Learning Journey Today
          </h2>
          <p className="text-base sm:text-lg text-slate-300 mb-8 max-w-2xl mx-auto">
            Explore curated courses and discover the right career path for your
            future.
          </p>

          <Link
            to="/course"
            className="inline-flex items-center gap-2 bg-indigo-600 text-white px-7 py-3.5 rounded-xl font-semibold hover:bg-indigo-500 transition-colors"
          >
            <span>Explore Courses</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
