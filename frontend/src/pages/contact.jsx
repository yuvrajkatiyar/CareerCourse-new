import { Mail, MapPin, Phone } from "lucide-react";

export default function Contact() {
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
            Contact Us
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-xl mx-auto">
            Questions, feedback, or partnership inquiries? Reach out anytime.
          </p>
        </div>
      </section>

      {/* CONTACT DETAILS */}
      <section className="py-14 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs p-7 sm:p-10">
            <h2 className="text-2xl font-bold mb-8 text-slate-900">
              Get In Touch
            </h2>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-6">
                <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-4">
                  <Mail className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500 mb-1.5">
                  Email
                </h3>
                <a
                  href="mailto:support@careercourse.com"
                  className="text-base font-semibold text-indigo-600 hover:underline break-all"
                >
                  support@careercourse.com
                </a>
              </div>

              <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-6">
                <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-4">
                  <Phone className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500 mb-1.5">
                  Phone
                </h3>
                <p className="text-base font-semibold text-slate-900">
                  +91 9999999999
                </p>
              </div>

              <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-6">
                <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-4">
                  <MapPin className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500 mb-1.5">
                  Address
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed">
                  CareerCourse Headquarters
                  <br />
                  New Delhi, India
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
