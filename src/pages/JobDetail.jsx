import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, MapPin, Clock, Wifi, DollarSign, Users, CheckCircle, Check } from "lucide-react";
import { useJobs } from "../context/JobsContext";

export default function JobDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { jobs } = useJobs();
  const job = jobs.find((j) => j.id === Number(id));
  const [applied, setApplied] = useState(false);
  const [saved, setSaved] = useState(false);

  if (!job) {
    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-20 text-center">
        <p className="text-gray-500 mb-4">Job not found.</p>
        <button onClick={() => navigate("/jobs")} className="text-brand-600 font-medium">
          ← Back to listings
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      {/* Back */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-800 transition-colors mb-6"
      >
        <ArrowLeft size={15} /> Back to jobs
      </button>

      <div className="grid lg:grid-cols-[1fr_300px] gap-8 items-start">
        {/* Left column */}
        <div>
          {/* Header card */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 mb-5">
            <div className="flex items-start gap-4 mb-5">
              <div className={`w-12 h-12 rounded-xl ${job.logoColor} flex items-center justify-center text-white font-bold text-sm flex-shrink-0`}>
                {job.logo}
              </div>
              <div className="flex-1 min-w-0">
                <h1 className="text-2xl font-bold text-gray-900 leading-tight">{job.title}</h1>
                <p className="text-gray-500 mt-1">{job.company}</p>
                <div className="flex flex-wrap items-center gap-4 mt-3 text-sm text-gray-500">
                  <span className="flex items-center gap-1.5"><MapPin size={14} />{job.location}</span>
                  <span className="flex items-center gap-1.5"><Clock size={14} />{job.type}</span>
                  {job.remote && <span className="flex items-center gap-1.5 text-emerald-600 font-medium"><Wifi size={14} />Remote</span>}
                  <span className="flex items-center gap-1.5"><DollarSign size={14} />{job.salary}</span>
                  <span className="flex items-center gap-1.5"><Users size={14} />{job.applicants} applicants</span>
                </div>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {job.tags.map((tag) => (
                <span key={tag} className="px-2.5 py-1 bg-brand-50 text-brand-700 rounded-lg text-xs font-medium">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* About */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 mb-5">
            <h2 className="font-semibold text-gray-900 text-lg mb-4">About this role</h2>
            {job.description.split("\n\n").map((para, i) => (
              <p key={i} className="text-gray-600 text-sm leading-relaxed mb-4 last:mb-0">
                {para}
              </p>
            ))}
          </div>

          {/* Responsibilities */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 mb-5">
            <h2 className="font-semibold text-gray-900 text-lg mb-4">Responsibilities</h2>
            <ul className="space-y-3">
              {job.responsibilities.map((r) => (
                <li key={r} className="flex items-start gap-3 text-sm text-gray-600">
                  <Check size={15} className="text-brand-500 mt-0.5 flex-shrink-0" />
                  {r}
                </li>
              ))}
            </ul>
          </div>

          {/* Requirements */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h2 className="font-semibold text-gray-900 text-lg mb-4">Requirements</h2>
            <ul className="space-y-3">
              {job.requirements.map((r) => (
                <li key={r} className="flex items-start gap-3 text-sm text-gray-600">
                  <Check size={15} className="text-brand-500 mt-0.5 flex-shrink-0" />
                  {r}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right sidebar */}
        <div className="sticky top-20 space-y-4">
          {/* Apply card */}
          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <div className="mb-4">
              <div className="text-xl font-bold text-gray-900">{job.salary}</div>
              <div className="text-sm text-gray-400 mt-0.5">Base salary range</div>
            </div>

            {applied ? (
              <div className="bg-green-50 border border-green-100 rounded-xl p-4 text-center mb-3">
                <CheckCircle size={22} className="text-green-500 mx-auto mb-2" />
                <div className="font-semibold text-green-800 text-sm">Application sent!</div>
                <div className="text-green-600 text-xs mt-1">We'll be in touch soon.</div>
              </div>
            ) : (
              <button
                onClick={() => setApplied(true)}
                className="w-full bg-brand-600 text-white font-semibold py-3 rounded-xl hover:bg-brand-700 transition-colors mb-3 text-sm"
              >
                Apply now
              </button>
            )}

            <button
              onClick={() => setSaved(!saved)}
              className={`w-full border font-medium py-2.5 rounded-xl transition-colors text-sm ${
                saved
                  ? "bg-brand-50 border-brand-300 text-brand-700"
                  : "border-gray-200 text-gray-600 hover:bg-gray-50"
              }`}
            >
              {saved ? "✓ Saved" : "Save job"}
            </button>
          </div>

          {/* Benefits */}
          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <h3 className="font-semibold text-gray-900 mb-3 text-sm">Benefits</h3>
            <ul className="space-y-2.5">
              {job.benefits.map((b) => (
                <li key={b} className="flex items-center gap-2.5 text-sm text-gray-600">
                  <Check size={14} className="text-emerald-500 flex-shrink-0" />
                  {b}
                </li>
              ))}
            </ul>
          </div>

          {/* Overview */}
          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <h3 className="font-semibold text-gray-900 mb-3 text-sm">Job overview</h3>
            <div className="space-y-2">
              {[
                ["Posted", job.posted],
                ["Applicants", `${job.applicants} people`],
                ["Category", job.category],
                ["Type", job.type],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between items-center py-1.5 border-b border-gray-100 last:border-0">
                  <span className="text-xs text-gray-400">{k}</span>
                  <span className="text-xs font-medium text-gray-700">{v}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Similar jobs */}
          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <h3 className="font-semibold text-gray-900 mb-3 text-sm">Similar roles</h3>
            <div className="space-y-3">
              {jobs
                .filter((j) => j.id !== job.id && j.category === job.category)
                .slice(0, 2)
                .map((j) => (
                  <button
                    key={j.id}
                    onClick={() => navigate(`/jobs/${j.id}`)}
                    className="w-full text-left group"
                  >
                    <div className="text-sm font-medium text-gray-800 group-hover:text-brand-600 transition-colors">{j.title}</div>
                    <div className="text-xs text-gray-400 mt-0.5">{j.company} · {j.salary}</div>
                  </button>
                ))}
              {jobs.filter((j) => j.id !== job.id && j.category === job.category).length === 0 && (
                <p className="text-xs text-gray-400">No similar roles found</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
