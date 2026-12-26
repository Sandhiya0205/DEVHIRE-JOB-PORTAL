import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { CheckCircle, Check, Info } from "lucide-react";
import { categories } from "../data/jobs";
import { useJobs } from "../context/JobsContext";

const STEPS = ["Basic info", "Compensation", "Job details", "Review"];

export default function PostJob() {
  const navigate = useNavigate();
  const { addJob } = useJobs();
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    title: "",
    company: "",
    category: "Frontend",
    type: "Full-time",
    location: "",
    remote: false,
    salaryMin: "",
    salaryMax: "",
    equity: false,
    description: "",
    responsibilities: "",
    requirements: "",
    tags: "",
    benefits: "",
  });

  const upd = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const fmtSalary = () => {
    if (form.salaryMin && form.salaryMax)
      return `$${Number(form.salaryMin).toLocaleString()} – $${Number(form.salaryMax).toLocaleString()}/yr`;
    if (form.salaryMin) return `From $${Number(form.salaryMin).toLocaleString()}/yr`;
    return "Not specified";
  };

  const handlePublish = () => {
    // Build a job object matching the shape used in JobCard / JobDetail
    const newJob = {
      id: Date.now(),
      title: form.title || "Untitled Role",
      company: form.company || "Unknown Company",
      logo: (form.company || "?")[0].toUpperCase(),
      logoColor: "bg-brand-600",
      location: form.location || "Remote",
      type: form.type,
      remote: form.remote,
      salary: fmtSalary(),
      category: form.category,
      tags: form.tags ? form.tags.split(",").map((t) => t.trim()).filter(Boolean) : [],
      posted: "Just now",
      applicants: 0,
      description: form.description || "No description provided.",
      responsibilities: form.responsibilities
        ? form.responsibilities.split("\n").filter(Boolean)
        : [],
      requirements: form.requirements
        ? form.requirements.split("\n").filter(Boolean)
        : [],
      benefits: form.benefits
        ? form.benefits.split(",").map((b) => b.trim()).filter(Boolean)
        : form.equity ? ["Equity package"] : [],
    };

    addJob(newJob);
    setSubmitted(true);
  };

  const inputCls =
    "w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent bg-white";
  const labelCls =
    "block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5";

  if (submitted) {
    return (
      <div className="max-w-lg mx-auto px-4 py-20 text-center">
        <div className="bg-white rounded-2xl border border-gray-200 p-10">
          <div className="w-16 h-16 bg-brand-50 rounded-full flex items-center justify-center mx-auto mb-5">
            <CheckCircle size={28} className="text-brand-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Job posted!</h2>
          <p className="text-gray-500 text-sm mb-2">
            <strong className="text-gray-700">{form.title || "Your role"}</strong> at{" "}
            <strong className="text-gray-700">{form.company || "your company"}</strong> is now live in listings.
          </p>
          <p className="text-gray-400 text-xs mb-8">
            Head to Find Jobs to see it at the top of the list.
          </p>
          <div className="flex gap-3 justify-center">
            <button
              onClick={() => navigate("/jobs")}
              className="bg-brand-600 text-white font-semibold px-6 py-2.5 rounded-xl hover:bg-brand-700 transition-colors text-sm"
            >
              View in listings
            </button>
            <button
              onClick={() => {
                setSubmitted(false);
                setStep(1);
                setForm({
                  title: "", company: "", category: "Frontend", type: "Full-time",
                  location: "", remote: false, salaryMin: "", salaryMax: "",
                  equity: false, description: "", responsibilities: "",
                  requirements: "", tags: "", benefits: "",
                });
              }}
              className="border border-gray-200 text-gray-600 font-medium px-6 py-2.5 rounded-xl hover:bg-gray-50 transition-colors text-sm"
            >
              Post another
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-1">Post a job</h1>
        <p className="text-gray-500 text-sm">
          Fill in the details — your listing will appear live in Find Jobs immediately.
        </p>
      </div>

      {/* Stepper */}
      <div className="flex items-start mb-8">
        {STEPS.map((s, i) => (
          <div key={s} className="flex items-center flex-1 last:flex-none">
            <div className="flex flex-col items-center">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold border-2 transition-all ${
                  step > i + 1
                    ? "bg-brand-600 border-brand-600 text-white"
                    : step === i + 1
                    ? "bg-brand-600 border-brand-600 text-white"
                    : "bg-white border-gray-200 text-gray-400"
                }`}
              >
                {step > i + 1 ? <Check size={13} /> : i + 1}
              </div>
              <span
                className={`text-xs mt-1.5 font-medium whitespace-nowrap ${
                  step === i + 1 ? "text-brand-600" : "text-gray-400"
                }`}
              >
                {s}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <div
                className={`flex-1 h-0.5 mb-5 mx-2 ${
                  step > i + 1 ? "bg-brand-600" : "bg-gray-200"
                }`}
              />
            )}
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 p-8">
        {/* Step 1 */}
        {step === 1 && (
          <div className="space-y-5">
            <div>
              <label className={labelCls}>Job title *</label>
              <input className={inputCls} value={form.title} onChange={(e) => upd("title", e.target.value)} placeholder="e.g. Senior Frontend Engineer" />
            </div>
            <div>
              <label className={labelCls}>Company name *</label>
              <input className={inputCls} value={form.company} onChange={(e) => upd("company", e.target.value)} placeholder="e.g. Acme Corp" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelCls}>Category</label>
                <select className={inputCls} value={form.category} onChange={(e) => upd("category", e.target.value)}>
                  {categories.filter((c) => c !== "All").map((c) => <option key={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label className={labelCls}>Job type</label>
                <select className={inputCls} value={form.type} onChange={(e) => upd("type", e.target.value)}>
                  {["Full-time", "Part-time", "Contract", "Internship"].map((t) => <option key={t}>{t}</option>)}
                </select>
              </div>
            </div>
            <div>
              <label className={labelCls}>Location</label>
              <input className={inputCls} value={form.location} onChange={(e) => upd("location", e.target.value)} placeholder="e.g. San Francisco, CA" />
            </div>
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" checked={form.remote} onChange={(e) => upd("remote", e.target.checked)} className="w-4 h-4 rounded border-gray-300 text-brand-600 focus:ring-brand-500" />
              <span className="text-sm text-gray-700">This is a remote-friendly role</span>
            </label>
          </div>
        )}

        {/* Step 2 */}
        {step === 2 && (
          <div className="space-y-5">
            <div className="bg-brand-50 rounded-xl p-4 flex items-start gap-3">
              <Info size={16} className="text-brand-600 mt-0.5 flex-shrink-0" />
              <p className="text-sm text-brand-700">
                Roles with a listed salary attract <strong>3× more applicants</strong>. Be transparent — it builds trust.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelCls}>Min salary (USD/yr)</label>
                <input type="number" className={inputCls} value={form.salaryMin} onChange={(e) => upd("salaryMin", e.target.value)} placeholder="120000" />
              </div>
              <div>
                <label className={labelCls}>Max salary (USD/yr)</label>
                <input type="number" className={inputCls} value={form.salaryMax} onChange={(e) => upd("salaryMax", e.target.value)} placeholder="160000" />
              </div>
            </div>
            {(form.salaryMin || form.salaryMax) && (
              <div className="bg-gray-50 rounded-xl p-4">
                <div className="text-xs text-gray-400 mb-1">Preview</div>
                <div className="text-lg font-bold text-gray-900">{fmtSalary()}</div>
              </div>
            )}
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" checked={form.equity} onChange={(e) => upd("equity", e.target.checked)} className="w-4 h-4 rounded border-gray-300 text-brand-600 focus:ring-brand-500" />
              <span className="text-sm text-gray-700">This role includes an equity package</span>
            </label>
          </div>
        )}

        {/* Step 3 */}
        {step === 3 && (
          <div className="space-y-5">
            <div>
              <label className={labelCls}>Job description *</label>
              <textarea className={`${inputCls} resize-none`} rows={5} value={form.description} onChange={(e) => upd("description", e.target.value)} placeholder="Describe the role, team culture, and what you're building…" />
            </div>
            <div>
              <label className={labelCls}>Key responsibilities (one per line)</label>
              <textarea className={`${inputCls} resize-none`} rows={4} value={form.responsibilities} onChange={(e) => upd("responsibilities", e.target.value)} placeholder={"Build and maintain React applications\nCollaborate with design and product teams"} />
            </div>
            <div>
              <label className={labelCls}>Requirements (one per line)</label>
              <textarea className={`${inputCls} resize-none`} rows={4} value={form.requirements} onChange={(e) => upd("requirements", e.target.value)} placeholder={"5+ years of frontend experience\nStrong TypeScript skills"} />
            </div>
            <div>
              <label className={labelCls}>Skills / tags (comma-separated)</label>
              <input className={inputCls} value={form.tags} onChange={(e) => upd("tags", e.target.value)} placeholder="React, TypeScript, GraphQL, Node.js" />
            </div>
            <div>
              <label className={labelCls}>Benefits (comma-separated)</label>
              <input className={inputCls} value={form.benefits} onChange={(e) => upd("benefits", e.target.value)} placeholder="Equity, Remote, Health coverage, $5k learning budget" />
            </div>
          </div>
        )}

        {/* Step 4 — Review */}
        {step === 4 && (
          <div className="space-y-4">
            <p className="text-sm text-gray-500 mb-4">Review your listing before publishing.</p>
            <div className="border border-gray-200 rounded-xl p-5">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-11 h-11 rounded-xl bg-brand-600 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                  {form.company ? form.company[0].toUpperCase() : "?"}
                </div>
                <div>
                  <div className="font-semibold text-gray-900">{form.title || "—"}</div>
                  <div className="text-sm text-gray-500">{form.company || "—"}</div>
                  <div className="flex flex-wrap gap-3 mt-2 text-xs text-gray-500">
                    {form.location && <span>📍 {form.location}</span>}
                    <span>⏱ {form.type}</span>
                    {form.remote && <span className="text-emerald-600 font-medium">Remote</span>}
                    <span>💰 {fmtSalary()}</span>
                  </div>
                </div>
              </div>
              {form.tags && (
                <div className="flex flex-wrap gap-1.5">
                  {form.tags.split(",").map((t) => t.trim()).filter(Boolean).map((t) => (
                    <span key={t} className="px-2 py-0.5 bg-brand-50 text-brand-700 rounded-md text-xs font-medium">{t}</span>
                  ))}
                </div>
              )}
            </div>
            {[
              ["Description", form.description],
              ["Category", form.category],
              ["Equity included", form.equity ? "Yes" : "No"],
            ].map(([k, v]) =>
              v ? (
                <div key={k} className="flex justify-between text-sm py-2 border-b border-gray-100">
                  <span className="text-gray-400">{k}</span>
                  <span className="text-gray-700 font-medium max-w-xs text-right truncate">{v}</span>
                </div>
              ) : null
            )}
          </div>
        )}

        {/* Navigation */}
        <div className="flex justify-between mt-8 pt-6 border-t border-gray-100">
          {step > 1 ? (
            <button onClick={() => setStep((s) => s - 1)} className="border border-gray-200 text-gray-600 font-medium px-5 py-2.5 rounded-xl hover:bg-gray-50 transition-colors text-sm">
              ← Back
            </button>
          ) : <div />}

          {step < STEPS.length ? (
            <button onClick={() => setStep((s) => s + 1)} className="bg-brand-600 text-white font-semibold px-6 py-2.5 rounded-xl hover:bg-brand-700 transition-colors text-sm">
              Next →
            </button>
          ) : (
            <button onClick={handlePublish} className="bg-brand-600 text-white font-semibold px-8 py-2.5 rounded-xl hover:bg-brand-700 transition-colors text-sm">
              Publish job →
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
