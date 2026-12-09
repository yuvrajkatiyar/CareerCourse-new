import { useCallback, useEffect, useId, useRef, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Pencil,
  Plus,
  Star,
  Trash2,
  X,
} from "lucide-react";
import { apiUrl } from "../api";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800&q=80";

const INITIAL_FORM = {
  title: "",
  instructor: "",
  platform: "",
  price: "",
  rating: "",
  category: "",
  duration: "",
  level: "",
  image: "",
  enrollLink: "",
  description: "",
};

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

export default function AdminDashboard() {
  const token = localStorage.getItem("token");
  const deleteDialogRef = useRef(null);
  const deleteTitleId = useId();

  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [statusMessage, setStatusMessage] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [courseToDelete, setCourseToDelete] = useState(null);
  const [formData, setFormData] = useState(INITIAL_FORM);

  const loadCourses = useCallback(async () => {
    try {
      const response = await fetch(apiUrl("/api/courses"));
      if (!response.ok) {
        throw new Error(`Unable to load courses (${response.status}).`);
      }

      const data = await response.json();
      if (!Array.isArray(data)) {
        throw new Error("Unexpected response while loading courses.");
      }

      setCourses(data);
    } catch (err) {
      console.error("Failed to fetch courses", err);
      setError(err.message || "Unable to load courses.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const response = await fetch(apiUrl("/api/courses"));
        if (!response.ok) {
          throw new Error(`Unable to load courses (${response.status}).`);
        }
        const data = await response.json();
        if (!Array.isArray(data)) {
          throw new Error("Unexpected response while loading courses.");
        }
        if (active) setCourses(data);
      } catch (err) {
        console.error("Failed to fetch courses", err);
        if (active) setError(err.message || "Unable to load courses.");
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const resetForm = () => {
    setFormData(INITIAL_FORM);
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setStatusMessage("");
    setSubmitting(true);

    const payload = {
      ...formData,
      price: Number(formData.price),
      rating: formData.rating === "" ? 0 : Number(formData.rating),
    };

    try {
      const target = editingId
        ? apiUrl(`/api/courses/${editingId}`)
        : apiUrl("/api/courses");

      const response = await fetch(target, {
        method: editingId ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message ||
          (editingId
            ? "Unable to update the course."
            : "Unable to create the course.")
        );
      }

      setStatusMessage(
        editingId ? "Course updated successfully." : "Course added successfully."
      );
      resetForm();
      await loadCourses();
    } catch (err) {
      console.error("Failed to save course", err);
      setError(err.message || "Unable to save the course.");
    } finally {
      setSubmitting(false);
    }
  };

  const requestDelete = (course) => {
    setCourseToDelete(course);
    deleteDialogRef.current?.showModal();
  };

  const confirmDelete = async (id) => {
    setError("");
    setStatusMessage("");

    try {
      const response = await fetch(apiUrl(`/api/courses/${id}`), {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Unable to delete the course.");
      }

      setStatusMessage("Course deleted.");
      await loadCourses();
    } catch (err) {
      console.error("Failed to delete course", err);
      setError(err.message || "Unable to delete the course.");
    }
  };

  const handleDeleteDialogClose = () => {
    const dialog = deleteDialogRef.current;
    if (!dialog) return;
    const result = dialog.returnValue;
    dialog.returnValue = "";
    const target = courseToDelete;
    setCourseToDelete(null);

    if (result === "confirm" && target?._id) {
      confirmDelete(target._id);
    }
  };

  const handleEdit = (course) => {
    setError("");
    setStatusMessage("");
    setEditingId(course._id);

    setFormData({
      title: course.title || "",
      instructor: course.instructor || "",
      platform: course.platform || "",
      price: course.price ?? "",
      rating: course.rating ?? "",
      category: course.category || "",
      duration: course.duration || "",
      level: course.level || "",
      image: course.image || "",
      enrollLink: course.enrollLink || "",
      description: course.description || "",
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="flex-1 bg-slate-50 pb-16">
      {/* HEADER */}
      <section className="bg-slate-950 text-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-indigo-300 mb-2">
              Administration
            </p>
            <h1 className="fluid-page-title font-extrabold text-white">
              Course Management
            </h1>
            <p className="text-sm sm:text-base text-slate-300 mt-1.5">
              Add, edit, and curate courses in the CareerCourse catalog.
            </p>
          </div>
          <div className="px-4 py-2 rounded-xl bg-white/10 border border-white/15 text-sm font-medium text-slate-200 self-start sm:self-auto">
            {courses.length} total courses
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6">
        {error && (
          <div
            role="alert"
            className="mb-6 rounded-2xl bg-red-50 border border-red-200 px-4 py-3.5 flex items-start gap-2.5 text-sm text-red-800 shadow-xs"
          >
            <AlertCircle
              className="w-4 h-4 text-red-600 shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <span>{error}</span>
          </div>
        )}

        {statusMessage && (
          <div
            role="status"
            className="mb-6 rounded-2xl bg-emerald-50 border border-emerald-200 px-4 py-3.5 flex items-start gap-2.5 text-sm text-emerald-900 shadow-xs"
          >
            <CheckCircle2
              className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <span>{statusMessage}</span>
          </div>
        )}

        {/* COURSE FORM */}
        <section className="bg-white rounded-3xl border border-slate-200/80 shadow-sm p-6 sm:p-8 mb-10">
          <div className="flex items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-100">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-indigo-50 text-indigo-600">
                <Plus className="w-5 h-5" aria-hidden="true" />
              </div>
              <h2 className="text-xl font-bold text-slate-900">
                {editingId ? "Edit Course" : "Add New Course"}
              </h2>
            </div>

            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-100"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Cancel edit</span>
              </button>
            )}
          </div>

          <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-5">
            <div>
              <label
                htmlFor="course-title"
                className="block text-sm font-medium text-slate-800 mb-1.5"
              >
                Course Title <span aria-hidden="true">*</span>
              </label>
              <input
                id="course-title"
                type="text"
                name="title"
                placeholder="Complete Web Development Bootcamp"
                value={formData.title}
                onChange={handleChange}
                className="w-full bg-white border border-slate-300 rounded-xl px-4 py-2.5 text-base text-slate-900 focus:border-indigo-600 focus:outline-none"
                required
              />
            </div>

            <div>
              <label
                htmlFor="course-instructor"
                className="block text-sm font-medium text-slate-800 mb-1.5"
              >
                Instructor <span aria-hidden="true">*</span>
              </label>
              <input
                id="course-instructor"
                type="text"
                name="instructor"
                placeholder="Dr. Angela Yu"
                value={formData.instructor}
                onChange={handleChange}
                className="w-full bg-white border border-slate-300 rounded-xl px-4 py-2.5 text-base text-slate-900 focus:border-indigo-600 focus:outline-none"
                required
              />
            </div>

            <div>
              <label
                htmlFor="course-platform"
                className="block text-sm font-medium text-slate-800 mb-1.5"
              >
                Platform <span aria-hidden="true">*</span>
              </label>
              <input
                id="course-platform"
                type="text"
                name="platform"
                list="platform-suggestions"
                placeholder="Udemy, Coursera, YouTube..."
                value={formData.platform}
                onChange={handleChange}
                className="w-full bg-white border border-slate-300 rounded-xl px-4 py-2.5 text-base text-slate-900 focus:border-indigo-600 focus:outline-none"
                required
              />
              <datalist id="platform-suggestions">
                {PLATFORM_OPTIONS.map((option) => (
                  <option key={option} value={option} />
                ))}
              </datalist>
            </div>

            <div>
              <label
                htmlFor="course-category"
                className="block text-sm font-medium text-slate-800 mb-1.5"
              >
                Category <span aria-hidden="true">*</span>
              </label>
              <input
                id="course-category"
                type="text"
                name="category"
                list="category-suggestions"
                placeholder="Web Development"
                value={formData.category}
                onChange={handleChange}
                className="w-full bg-white border border-slate-300 rounded-xl px-4 py-2.5 text-base text-slate-900 focus:border-indigo-600 focus:outline-none"
                required
              />
              <datalist id="category-suggestions">
                {CATEGORY_OPTIONS.map((option) => (
                  <option key={option} value={option} />
                ))}
              </datalist>
            </div>

            <div>
              <label
                htmlFor="course-price"
                className="block text-sm font-medium text-slate-800 mb-1.5"
              >
                Price (₹) <span aria-hidden="true">*</span>
              </label>
              <input
                id="course-price"
                type="number"
                min="0"
                name="price"
                placeholder="0 for Free"
                value={formData.price}
                onChange={handleChange}
                className="w-full bg-white border border-slate-300 rounded-xl px-4 py-2.5 text-base text-slate-900 focus:border-indigo-600 focus:outline-none"
                required
              />
            </div>

            <div>
              <label
                htmlFor="course-rating"
                className="block text-sm font-medium text-slate-800 mb-1.5"
              >
                Rating (0–5)
              </label>
              <input
                id="course-rating"
                type="number"
                min="0"
                max="5"
                step="0.1"
                name="rating"
                placeholder="4.7"
                value={formData.rating}
                onChange={handleChange}
                className="w-full bg-white border border-slate-300 rounded-xl px-4 py-2.5 text-base text-slate-900 focus:border-indigo-600 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="course-duration"
                className="block text-sm font-medium text-slate-800 mb-1.5"
              >
                Duration <span aria-hidden="true">*</span>
              </label>
              <input
                id="course-duration"
                type="text"
                name="duration"
                placeholder="40 hours"
                value={formData.duration}
                onChange={handleChange}
                className="w-full bg-white border border-slate-300 rounded-xl px-4 py-2.5 text-base text-slate-900 focus:border-indigo-600 focus:outline-none"
                required
              />
            </div>

            <div>
              <label
                htmlFor="course-level"
                className="block text-sm font-medium text-slate-800 mb-1.5"
              >
                Level <span aria-hidden="true">*</span>
              </label>
              <select
                id="course-level"
                name="level"
                value={formData.level}
                onChange={handleChange}
                className="w-full bg-white border border-slate-300 rounded-xl px-4 py-2.5 text-base text-slate-900 focus:border-indigo-600 focus:outline-none"
                required
              >
                <option value="">Select level...</option>
                {LEVEL_OPTIONS.map((lvl) => (
                  <option key={lvl} value={lvl}>
                    {lvl}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-2">
              <label
                htmlFor="course-image"
                className="block text-sm font-medium text-slate-800 mb-1.5"
              >
                Cover Image URL
              </label>
              <input
                id="course-image"
                type="url"
                name="image"
                placeholder="https://..."
                value={formData.image}
                onChange={handleChange}
                className="w-full bg-white border border-slate-300 rounded-xl px-4 py-2.5 text-base text-slate-900 focus:border-indigo-600 focus:outline-none"
              />
            </div>

            <div className="md:col-span-2">
              <label
                htmlFor="course-enroll-link"
                className="block text-sm font-medium text-slate-800 mb-1.5"
              >
                Enrollment Link
              </label>
              <input
                id="course-enroll-link"
                type="url"
                name="enrollLink"
                placeholder="https://..."
                value={formData.enrollLink}
                onChange={handleChange}
                className="w-full bg-white border border-slate-300 rounded-xl px-4 py-2.5 text-base text-slate-900 focus:border-indigo-600 focus:outline-none"
              />
            </div>

            <div className="md:col-span-2">
              <label
                htmlFor="course-description"
                className="block text-sm font-medium text-slate-800 mb-1.5"
              >
                Course Description
              </label>
              <textarea
                id="course-description"
                name="description"
                placeholder="Summarize what learners will build and master..."
                value={formData.description}
                onChange={handleChange}
                rows="3"
                className="w-full bg-white border border-slate-300 rounded-xl px-4 py-2.5 text-base text-slate-900 focus:border-indigo-600 focus:outline-none"
              />
            </div>

            <div className="md:col-span-2 flex justify-end gap-3 pt-2">
              {editingId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="px-5 py-3 rounded-xl border border-slate-300 bg-white text-slate-700 font-semibold text-sm hover:bg-slate-50"
                >
                  Cancel
                </button>
              )}
              <button
                type="submit"
                disabled={submitting}
                className="px-7 py-3 bg-slate-900 text-white rounded-xl font-semibold text-sm sm:text-base hover:bg-indigo-600 transition-colors disabled:opacity-50 cursor-pointer"
              >
                {submitting
                  ? "Saving..."
                  : editingId
                    ? "Save Changes"
                    : "Add Course"}
              </button>
            </div>
          </form>
        </section>

        {/* COURSES LIST */}
        <section>
          <h2 className="text-2xl font-bold text-slate-900 mb-6">
            Published Courses
          </h2>

          {loading ? (
            <p className="text-slate-600">Loading courses...</p>
          ) : courses.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200/80 p-10 text-center text-slate-600">
              No courses yet. Add your first course above.
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {courses.map((course) => (
                <div
                  key={course._id}
                  className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden flex flex-col"
                >
                  <div className="h-44 bg-slate-100 overflow-hidden">
                    <img
                      src={course.image || FALLBACK_IMAGE}
                      alt={course.title}
                      onError={(e) => {
                        e.currentTarget.src = FALLBACK_IMAGE;
                      }}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="p-5 flex-1 flex flex-col">
                    <div className="flex justify-between items-center gap-2 mb-2.5">
                      <span className="px-2.5 py-0.5 rounded-md bg-indigo-50 text-indigo-700 text-xs font-semibold">
                        {course.platform}
                      </span>
                      <span className="text-sm font-bold text-slate-900">
                        {formatPrice(course.price)}
                      </span>
                    </div>

                    <h3 className="text-base font-bold text-slate-900 mb-1 line-clamp-2">
                      {course.title}
                    </h3>

                    <p className="text-xs text-slate-600 mb-4">
                      {course.instructor}
                    </p>

                    <div className="mt-auto pt-3 border-t border-slate-100 flex justify-between items-center">
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700">
                        <Star
                          className="w-3.5 h-3.5 text-amber-500 fill-amber-400"
                          aria-hidden="true"
                        />
                        {(course.rating || 0).toFixed(1)}
                      </span>

                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => handleEdit(course)}
                          aria-label={`Edit ${course.title}`}
                          className="p-2 rounded-lg bg-slate-100 text-slate-700 hover:bg-indigo-50 hover:text-indigo-700 transition-colors cursor-pointer"
                        >
                          <Pencil className="w-4 h-4" aria-hidden="true" />
                        </button>

                        <button
                          type="button"
                          onClick={() => requestDelete(course)}
                          aria-label={`Delete ${course.title}`}
                          className="p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      {/* NATIVE DELETE CONFIRMATION MODAL */}
      <dialog
        ref={deleteDialogRef}
        aria-labelledby={deleteTitleId}
        onClose={handleDeleteDialogClose}
        className="m-auto w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl"
      >
        <h1
          id={deleteTitleId}
          className="text-lg font-bold text-slate-900 mb-2"
        >
          Delete this course?
        </h1>
        <p className="text-sm text-slate-600 mb-6">
          {courseToDelete
            ? `"${courseToDelete.title}" will be permanently removed from the catalog.`
            : "This action cannot be undone."}
        </p>

        <form method="dialog" className="flex justify-end gap-2.5">
          <button
            type="submit"
            value="cancel"
            autoFocus
            className="px-4 py-2 rounded-xl border border-slate-300 bg-white text-slate-700 text-sm font-semibold hover:bg-slate-50 cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            value="confirm"
            className="px-4 py-2 rounded-xl bg-red-600 text-white text-sm font-semibold hover:bg-red-700 cursor-pointer"
          >
            Delete Course
          </button>
        </form>
      </dialog>
    </div>
  );
}
