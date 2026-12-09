export default function Disclaimer() {
  const sections = [
    {
      title: "Course Ownership",
      body: "CareerCourse does not own, create, or host any of the courses displayed on this platform. All courses belong to their respective owners, instructors, and learning platforms such as Udemy, Coursera, edX, and others.",
    },
    {
      title: "Third-Party Platforms",
      body: "Our platform helps users discover and compare courses from external learning websites. When you choose to enroll in a course, you are redirected to the original platform where the course is hosted.",
    },
    {
      title: "Accuracy of Information",
      body: "We work to keep course details, pricing, ratings, and descriptions accurate and current, but we cannot guarantee that all third-party information will always reflect real-time changes.",
    },
    {
      title: "Trademarks & Copyrights",
      body: "All trademarks, logos, course names, and brand names belong to their respective owners. Their appearance on CareerCourse is solely for informational and educational purposes.",
    },
  ];

  return (
    <div className="flex-1 bg-slate-50">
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
            Disclaimer
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto">
            Important information about the content and third-party courses
            listed on CareerCourse.
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs p-7 sm:p-10 space-y-8">
            {sections.map((section) => (
              <div key={section.title}>
                <h2 className="text-xl font-bold mb-2.5 text-slate-900">
                  {section.title}
                </h2>
                <p className="text-slate-600 leading-relaxed max-w-[65ch]">
                  {section.body}
                </p>
              </div>
            ))}

            <div className="pt-4 border-t border-slate-100">
              <h2 className="text-xl font-bold mb-2.5 text-slate-900">
                Contact Us
              </h2>
              <p className="text-slate-600 leading-relaxed max-w-[65ch]">
                If you believe any content violates copyright or ownership
                rights, please reach out to us at{" "}
                <a
                  href="mailto:support@careercourse.com"
                  className="text-indigo-600 font-semibold hover:underline"
                >
                  support@careercourse.com
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
