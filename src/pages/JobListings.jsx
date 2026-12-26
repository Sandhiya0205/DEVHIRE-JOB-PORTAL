import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, SlidersHorizontal, X, ChevronDown } from "lucide-react";
import JobCard from "../components/JobCard";
import { categories } from "../data/jobs";
import { useJobs } from "../context/JobsContext";

// helper: parse "$160k–$200k" or "$135k–$165k" → average number for sorting
function parseSalary(salaryStr) {
  if (!salaryStr) return 0;
  const nums = salaryStr.match(/\d+/g);
  if (!nums) return 0;
  const values = nums.map((n) => {
    // salary strings use "k" suffix implicitly — values like 160, 200
    return parseInt(n) * 1000;
  });
  return values.reduce((a, b) => a + b, 0) / values.length;
}

// helper: "2 days ago" → number of days for sorting
function parsePostedDays(posted) {
  if (!posted) return 999;
  if (posted.includes("day")) {
    const n = parseInt(posted);
    return isNaN(n) ? 1 : n;
  }
  if (posted.includes("week")) {
    const n = parseInt(posted);
    return isNaN(n) ? 7 : n * 7;
  }
  if (posted.includes("month")) {
    const n = parseInt(posted);
    return isNaN(n) ? 30 : n * 30;
  }
  if (posted.includes("hour") || posted.includes("just")) return 0;
  return 999;
}

export default function JobListings() {
  const { jobs } = useJobs();
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("q") || "");
  const [selectedCat, setSelectedCat] = useState(searchParams.get("cat") || "All");
  const [selectedType, setSelectedType] = useState("All Types");
  const [remoteOnly, setRemoteOnly] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState("Recent");

  const filtered = jobs.filter((job) => {
    const matchQuery =
      !query ||
      job.title.toLowerCase().includes(query.toLowerCase()) ||
      job.company.toLowerCase().includes(query.toLowerCase()) ||
      job.tags.some((t) => t.toLowerCase().includes(query.toLowerCase()));
    const matchCat = selectedCat === "All" || job.category === selectedCat;
    const matchType = selectedType === "All Types" || job.type === selectedType;
    const matchRemote = !remoteOnly || job.remote;
    return matchQuery && matchCat && matchType && matchRemote;
  });

  const sorted = [...filtered].sort((a, b) => {
    if (sortBy === "Recent") {
      return parsePostedDays(a.posted) - parsePostedDays(b.posted);
    }
    if (sortBy === "Most applied") {
      return (b.applicants || 0) - (a.applicants || 0);
    }
    if (sortBy === "Salary: High to low") {
      return parseSalary(b.salary) - parseSalary(a.salary);
    }
    if (sortBy === "Salary: Low to high") {
      return parseSalary(a.salary) - parseSalary(b.salary);
    }
    return 0;
  });

  const clearFilters = () => {
    setQuery("");
    setSelectedCat("All");
    setSelectedType("All Types");
    setRemoteOnly(false);
    setSearchParams({});
  };

  const hasFilters = query || selectedCat !== "All" || selectedType !== "All Types" || remoteOnly;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-1">Tech & IT Jobs</h1>
        <p className="text-gray-500">{sorted.length} open positions</p>
      </div>

      {/* Search + filter row */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search jobs, companies, skills…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
          />
          {query && (
            <button onClick={() => setQuery("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
              <X size={14} />
            </button>
          )}
        </div>

        <button
          onClick={() => setShowFilters(!showFilters)}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-medium transition-colors ${
            showFilters ? "bg-brand-50 border-brand-300 text-brand-700" : "bg-white border-gray-200 text-gray-600 hover:bg-gray-50"
          }`}
        >
          <SlidersHorizontal size={15} />
          Filters
          {hasFilters && <span className="w-1.5 h-1.5 bg-brand-500 rounded-full"></span>}
        </button>

        <div className="relative">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="appearance-none bg-white border border-gray-200 text-sm text-gray-700 px-4 py-2.5 pr-8 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 cursor-pointer"
          >
            <option>Recent</option>
            <option>Most applied</option>
            <option>Salary: High to low</option>
            <option>Salary: Low to high</option>
          </select>
          <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
        </div>
      </div>

      {/* Filter panel */}
      {showFilters && (
        <div className="bg-white border border-gray-200 rounded-xl p-5 mb-6 space-y-5">
          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Category</p>
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCat(cat)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                    selectedCat === cat ? "bg-brand-600 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-6">
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Job Type</p>
              <div className="flex gap-2 flex-wrap">
                {["All Types", "Full-time", "Part-time", "Contract"].map((t) => (
                  <button
                    key={t}
                    onClick={() => setSelectedType(t)}
                    className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                      selectedType === t ? "bg-brand-600 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Remote</p>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={remoteOnly}
                  onChange={(e) => setRemoteOnly(e.target.checked)}
                  className="w-4 h-4 rounded border-gray-300 text-brand-600 focus:ring-brand-500"
                />
                <span className="text-sm text-gray-700">Remote only</span>
              </label>
            </div>
          </div>

          {hasFilters && (
            <button onClick={clearFilters} className="text-sm text-red-500 hover:text-red-600 flex items-center gap-1">
              <X size={13} /> Clear all filters
            </button>
          )}
        </div>
      )}

      {/* Active filter pills */}
      {hasFilters && !showFilters && (
        <div className="flex flex-wrap gap-2 mb-5">
          {query && (
            <span className="flex items-center gap-1.5 bg-brand-50 text-brand-700 text-xs font-medium px-3 py-1.5 rounded-full">
              "{query}"
              <button onClick={() => setQuery("")}><X size={11} /></button>
            </span>
          )}
          {selectedCat !== "All" && (
            <span className="flex items-center gap-1.5 bg-brand-50 text-brand-700 text-xs font-medium px-3 py-1.5 rounded-full">
              {selectedCat}
              <button onClick={() => setSelectedCat("All")}><X size={11} /></button>
            </span>
          )}
          {remoteOnly && (
            <span className="flex items-center gap-1.5 bg-brand-50 text-brand-700 text-xs font-medium px-3 py-1.5 rounded-full">
              Remote only
              <button onClick={() => setRemoteOnly(false)}><X size={11} /></button>
            </span>
          )}
        </div>
      )}

      {/* Results */}
      {sorted.length === 0 ? (
        <div className="text-center py-20">
          <div className="text-4xl mb-4">🔍</div>
          <h3 className="font-semibold text-gray-900 mb-2">No jobs found</h3>
          <p className="text-gray-500 text-sm mb-4">Try adjusting your filters or search terms</p>
          <button onClick={clearFilters} className="text-brand-600 font-medium text-sm hover:text-brand-700">
            Clear all filters
          </button>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {sorted.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      )}
    </div>
  );
}
