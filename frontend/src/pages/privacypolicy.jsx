export default function PrivacyPolicy() {
  const sections = [
    {
      title: "Information We Collect",
      body: "We may collect basic account details such as your name, email address, and course preferences when you register or use CareerCourse.",
    },
    {
      title: "How We Use Information",
      body: "Collected information is used to authenticate your account, improve user experience, provide relevant course recommendations, and maintain platform reliability.",
    },
    {
      title: "Third-Party Services",
      body: "CareerCourse contains links to third-party course platforms. We are not responsible for the privacy practices or content of external websites.",
    },
    {
      title: "Data Protection",
      body: "We apply reasonable technical safeguards to protect user information, though no internet service can guarantee absolute security.",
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
            Privacy Policy
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-xl mx-auto">
            How CareerCourse handles and protects your information.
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
                Contact
              </h2>
              <p className="text-slate-600 leading-relaxed max-w-[65ch]">
                For privacy-related questions, contact us at{" "}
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
