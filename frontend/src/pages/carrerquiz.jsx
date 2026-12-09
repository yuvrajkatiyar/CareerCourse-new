import { useState } from "react";
import { Link } from "react-router-dom";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { apiUrl } from "../api";

const questions = [
  {
    id: 1,
    question: "What kind of work excites you most?",
    options: [
      {
        value: "Web Development",
        label: "Building websites and interactive web apps",
        icon: "🏗️",
      },
      {
        value: "Data Science",
        label: "Analyzing data and uncovering insights",
        icon: "📊",
      },
      {
        value: "UI/UX Design",
        label: "Designing intuitive digital products and experiences",
        icon: "🎨",
      },
      {
        value: "Cloud Computing",
        label: "Architecting scalable cloud infrastructure",
        icon: "☁️",
      },
      {
        value: "Business & Marketing",
        label: "Growing brands, strategy, and digital marketing",
        icon: "📈",
      },
    ],
  },
  {
    id: 2,
    question: "What is your current experience level?",
    options: [
      {
        value: "",
        label: "Show all levels (Beginner to Advanced)",
        icon: "✨",
      },
      {
        value: "Beginner",
        label: "Beginner — just getting started",
        icon: "🌱",
      },
      {
        value: "Intermediate",
        label: "Intermediate — building real projects",
        icon: "📚",
      },
      {
        value: "Advanced",
        label: "Advanced — mastering specialized topics",
        icon: "🚀",
      },
    ],
  },
];

const skillsByCareer = {
  "Web Development": ["HTML", "CSS", "JavaScript", "React", "Node.js"],
  "Data Science": ["Python", "NumPy", "Pandas", "SQL", "Machine Learning"],
  "UI/UX Design": [
    "Figma",
    "Wireframing",
    "Prototyping",
    "User Research",
    "UI Design",
  ],
  "Cloud Computing": ["AWS", "Docker", "Linux", "Networking", "Kubernetes"],
  "Business & Marketing": [
    "Digital Marketing",
    "SEO",
    "Content Marketing",
    "Analytics",
    "Social Media",
  ],
};

function formatPrice(price) {
  if (price === 0 || price === "0") return "Free";
  return `₹${Number(price).toLocaleString("en-IN")}`;
}

export default function CareerQuizPage() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResult, setShowResult] = useState(false);
  const [career, setCareer] = useState(null);
  const [recommendedCourses, setRecommendedCourses] = useState([]);
  const [coursesLoading, setCoursesLoading] = useState(false);
  const [coursesError, setCoursesError] = useState("");

  const activeQuestion = questions[currentQuestion];
  const currentAnswer = answers[activeQuestion.id];
  const hasSelection = currentAnswer !== undefined;

  const handleAnswer = (value) => {
    setAnswers((prev) => ({
      ...prev,
      [activeQuestion.id]: value,
    }));
  };

  const fetchRecommendedCourses = async (interest, level) => {
    setCoursesLoading(true);
    setCoursesError("");
    setRecommendedCourses([]);

    try {
      const params = new URLSearchParams();
      if (interest) params.append("category", interest);
      if (level) params.append("level", level);

      const url =
        apiUrl("/api/courses") +
        (params.toString() ? `?${params.toString()}` : "");

      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`Unable to load recommendations (${response.status}).`);
      }

      const data = await response.json();
      if (Array.isArray(data)) {
        setRecommendedCourses(data);
      } else {
        setCoursesError("Unexpected response from server.");
      }
    } catch (err) {
      console.error(err);
      setCoursesError("Unable to load recommended courses.");
    } finally {
      setCoursesLoading(false);
    }
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion((prev) => prev + 1);
    } else {
      const track = answers[1];
      const level = answers[2];
      setCareer({
        title: track,
        level: level || "All Levels",
        description: `Curated skills and courses tailored for ${track}.`,
        skills: skillsByCareer[track] || [],
      });
      setShowResult(true);
      fetchRecommendedCourses(track, level);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion((prev) => prev - 1);
    }
  };

  const handleRestart = () => {
    setCurrentQuestion(0);
    setAnswers({});
    setShowResult(false);
    setCareer(null);
    setRecommendedCourses([]);
    setCoursesLoading(false);
    setCoursesError("");
  };

  if (showResult && career) {
    return (
      <div className="flex-1 bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm p-6 sm:p-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-semibold mb-4">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Recommended Track • {career.level}</span>
            </div>

            <h1 className="fluid-page-title font-extrabold text-slate-900 mb-3">
              {career.title}
            </h1>
            <p className="text-slate-600 text-base sm:text-lg mb-8">
              {career.description}
            </p>

            <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500 mb-3">
              Core Skills to Focus On
            </h2>
            <div className="flex flex-wrap gap-2.5 mb-8">
              {career.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-3.5 py-1.5 bg-indigo-50 text-indigo-700 ring-1 ring-inset ring-indigo-200/80 rounded-lg text-sm font-medium"
                >
                  {skill}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 pb-8 border-b border-slate-200">
              <Link
                to={`/course?category=${encodeURIComponent(career.title)}`}
                className="px-6 py-2.5 bg-slate-900 text-white rounded-xl text-sm font-semibold hover:bg-indigo-600 transition-colors"
              >
                Browse {career.title} Courses
              </Link>

              <button
                type="button"
                onClick={handleRestart}
                className="inline-flex items-center gap-2 px-5 py-2.5 border border-slate-300 bg-white text-slate-700 rounded-xl text-sm font-semibold hover:bg-slate-50 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>Retake Quiz</span>
              </button>
            </div>

            <div className="mt-8">
              <h2 className="text-xl font-bold text-slate-900 mb-5">
                Recommended Courses
              </h2>

              {coursesLoading ? (
                <p className="text-slate-600 text-sm">
                  Finding matching courses...
                </p>
              ) : coursesError ? (
                <div
                  role="alert"
                  className="rounded-xl bg-red-50 border border-red-200 p-4 flex items-center gap-2.5 text-sm text-red-700"
                >
                  <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{coursesError}</span>
                </div>
              ) : recommendedCourses.length ? (
                <div className="grid md:grid-cols-2 gap-4">
                  {recommendedCourses.map((course) => (
                    <div
                      key={course._id}
                      className="border border-slate-200/80 bg-slate-50/60 rounded-2xl p-5 flex flex-col"
                    >
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="px-2.5 py-0.5 rounded-md bg-indigo-50 text-indigo-700 text-xs font-semibold">
                          {course.platform}
                        </span>
                        <span className="text-xs font-medium text-slate-500">
                          {course.level}
                        </span>
                      </div>

                      <h3 className="text-base font-bold text-slate-900 mb-2">
                        {course.title}
                      </h3>

                      <p className="text-sm text-slate-600 mb-4 line-clamp-2 flex-1">
                        {course.description ||
                          "Explore this course to build job-ready skills."}
                      </p>

                      <div className="flex items-center justify-between text-xs font-medium text-slate-600 mb-4">
                        <span className="text-slate-900 font-semibold">
                          {formatPrice(course.price)}
                        </span>
                        <span>{course.duration}</span>
                      </div>

                      <Link
                        to={`/courses/${course._id}`}
                        className="block w-full text-center px-4 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-semibold hover:bg-indigo-700 transition-colors"
                      >
                        View Course Details
                      </Link>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-slate-600">
                  No exact matches found for that combination.{" "}
                  <Link
                    to="/course"
                    className="text-indigo-600 font-semibold hover:underline"
                  >
                    Browse all courses
                  </Link>
                  .
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  const progressPercent = Math.round(
    ((currentQuestion + 1) / questions.length) * 100
  );

  return (
    <div className="flex-1 bg-slate-50 py-12 sm:py-16 px-4 sm:px-6">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm p-6 sm:p-10">
          <div className="text-center mb-8">

            <h1 className="fluid-page-title font-extrabold text-slate-900 mb-2">
              Career Quiz
            </h1>
            <p className="text-sm sm:text-base text-slate-600">
              Answer {questions.length} quick questions to discover your ideal
              learning track.
            </p>
          </div>

          <div className="mb-8">
            <div className="flex justify-between text-xs font-semibold text-slate-500 mb-2">
              <span>
                Question {currentQuestion + 1} of {questions.length}
              </span>
              <span>{progressPercent}%</span>
            </div>

            <div
              role="progressbar"
              aria-label="Quiz progress"
              aria-valuenow={progressPercent}
              aria-valuemin={0}
              aria-valuemax={100}
              className="w-full h-2 bg-slate-100 rounded-full overflow-hidden"
            >
              <div
                className="h-2 bg-indigo-600 rounded-full transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-6">
            {activeQuestion.question}
          </h2>

          <div className="space-y-3 mb-8">
            {activeQuestion.options.map((option) => {
              const selected = currentAnswer === option.value;
              return (
                <button
                  key={option.label}
                  type="button"
                  onClick={() => handleAnswer(option.value)}
                  aria-pressed={selected}
                  className={`w-full p-4 border rounded-2xl text-left transition-all cursor-pointer ${selected
                    ? "border-indigo-600 bg-indigo-50/70 ring-1 ring-indigo-600"
                    : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50"
                    }`}
                >
                  <div className="flex items-center gap-3.5">
                    <span className="text-2xl shrink-0" aria-hidden="true">
                      {option.icon}
                    </span>
                    <span className="font-medium text-sm sm:text-base text-slate-900 flex-1">
                      {option.label}
                    </span>
                    {selected && (
                      <CheckCircle2
                        className="w-5 h-5 text-indigo-600 shrink-0"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="flex justify-between gap-3 pt-4 border-t border-slate-100">
            <button
              type="button"
              onClick={handlePrevious}
              disabled={currentQuestion === 0}
              className="px-5 py-2.5 border border-slate-300 bg-white text-slate-700 rounded-xl text-sm font-semibold disabled:opacity-40 hover:bg-slate-50 transition-colors inline-flex items-center gap-2 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Previous</span>
            </button>

            <button
              type="button"
              onClick={handleNext}
              disabled={!hasSelection}
              className="px-6 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-semibold disabled:opacity-40 hover:bg-indigo-700 transition-colors inline-flex items-center gap-2 cursor-pointer"
            >
              <span>
                {currentQuestion === questions.length - 1
                  ? "See Recommendations"
                  : "Next"}
              </span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
