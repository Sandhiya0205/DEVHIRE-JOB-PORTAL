import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, MapPin, TrendingUp, Users, Briefcase, Star, ArrowRight, Zap, Shield, Globe } from "lucide-react";
import JobCard from "../components/JobCard";
import { useJobs } from "../context/JobsContext";

const stats = [
  { label: "Active jobs", value: "12,400+", icon: Briefcase },
  { label: "Companies hiring", value: "3,200+", icon: Users },
  { label: "Placements this month", value: "1,800+", icon: TrendingUp },
];

const features = [
  { icon: Zap, title: "Instant matching", desc: "AI-powered job matching tailored to your skills and experience level." },
  { icon: Shield, title: "Verified companies", desc: "Every company is vetted. No spam, no fake listings — just real opportunities." },
  { icon: Globe, title: "Remote-first", desc: "Hundreds of remote-friendly roles from companies that actually embrace distributed teams." },
];

const testimonials = [
  { name: "Priya Sharma", role: "Frontend Engineer at Stripe", text: "Found my dream job within 3 weeks. The quality of listings here is unmatched.", avatar: "PS" },
  { name: "Marcus Lee", role: "Staff Engineer at Linear", text: "The filters are so good. I could narrow down exactly what I was looking for in seconds.", avatar: "ML" },
  { name: "Sofia Reyes", role: "ML Engineer at Hugging Face", text: "devhire had roles I couldn't find anywhere else. Highly recommend for senior engineers.", avatar: "SR" },
];

export default function Home() {
  const { jobs } = useJobs();
  const [query, setQuery] = useState(""), [location, setLocation] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query) params.set("q", query);
    if (location) params.set("loc", location);
    navigate(`/jobs?${params.toString()}`);
  };

  return (
    <div>
      {/* Hero */}
      <section className="bg-white border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-20 md:py-28">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-brand-50 text-brand-700 text-sm font-medium px-3 py-1.5 rounded-full mb-6">
              <span className="w-1.5 h-1.5 bg-brand-500 rounded-full"></span>
              1,800+ engineers hired this month
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-[1.1] tracking-tight mb-6">
              Find your next<br />
              <span className="text-brand-600">tech role.</span>
            </h1>
            <p className="text-xl text-gray-500 mb-10 leading-relaxed">
              The job board built for engineers, designers, and data scientists. Quality roles from companies you'll actually want to work at.
            </p>

            {/* Search */}
            <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Job title or keyword"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
                />
              </div>
              <div className="relative sm:w-44">
                <MapPin size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Location"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
                />
              </div>
              <button
                type="submit"
                className="bg-brand-600 text-white font-medium px-6 py-3 rounded-xl hover:bg-brand-700 transition-colors whitespace-nowrap"
              >
                Search jobs
              </button>
            </form>

            <p className="text-sm text-gray-400 mt-4">
              Popular: <button onClick={() => navigate("/jobs?cat=Frontend")} className="text-gray-600 hover:text-brand-600 transition-colors">Frontend</button>,{" "}
              <button onClick={() => navigate("/jobs?cat=Backend")} className="text-gray-600 hover:text-brand-600 transition-colors">Backend</button>,{" "}
              <button onClick={() => navigate("/jobs?cat=Machine Learning")} className="text-gray-600 hover:text-brand-600 transition-colors">ML Engineer</button>,{" "}
              <button onClick={() => navigate("/jobs?cat=Design")} className="text-gray-600 hover:text-brand-600 transition-colors">Product Design</button>
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-gray-50 border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
          <div className="grid grid-cols-3 gap-8">
            {stats.map((s) => (
              <div key={s.label} className="flex items-center gap-4">
                <div className="w-10 h-10 bg-brand-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <s.icon size={18} className="text-brand-600" />
                </div>
                <div>
                  <div className="text-xl font-bold text-gray-900">{s.value}</div>
                  <div className="text-sm text-gray-500">{s.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured jobs */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Featured roles</h2>
            <p className="text-gray-500 mt-1">Hand-picked from top tech companies</p>
          </div>
          <button
            onClick={() => navigate("/jobs")}
            className="text-sm font-medium text-brand-600 hover:text-brand-700 flex items-center gap-1"
          >
            View all <ArrowRight size={14} />
          </button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {jobs.slice(0, 4).map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>

        <div className="text-center mt-8">
          <button
            onClick={() => navigate("/jobs")}
            className="bg-white border border-gray-200 text-gray-700 font-medium px-6 py-3 rounded-xl hover:bg-gray-50 hover:border-gray-300 transition-all"
          >
            Browse all {jobs.length}+ jobs
          </button>
        </div>
      </section>

      {/* Features */}
      <section className="bg-gray-50 border-y border-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-3">Built for engineers, by engineers</h2>
            <p className="text-gray-500 max-w-md mx-auto">We know what makes a job search frustrating. devhire is designed to cut through the noise.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {features.map((f) => (
              <div key={f.title} className="bg-white rounded-xl p-6 border border-gray-200">
                <div className="w-10 h-10 bg-brand-50 rounded-xl flex items-center justify-center mb-4">
                  <f.icon size={18} className="text-brand-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{f.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="text-center mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-3">Engineers who found their match</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div key={t.name} className="bg-white rounded-xl p-6 border border-gray-200">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={13} className="fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-gray-700 text-sm leading-relaxed mb-5">"{t.text}"</p>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-brand-100 rounded-full flex items-center justify-center text-xs font-semibold text-brand-700">
                  {t.avatar}
                </div>
                <div>
                  <div className="text-sm font-semibold text-gray-900">{t.name}</div>
                  <div className="text-xs text-gray-500">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-brand-600">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to find your next role?</h2>
          <p className="text-brand-200 mb-8 text-lg">Join 50,000+ engineers who use devhire to advance their careers.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              onClick={() => navigate("/jobs")}
              className="bg-white text-brand-600 font-semibold px-8 py-3 rounded-xl hover:bg-brand-50 transition-colors"
            >
              Browse jobs
            </button>
            <button
              onClick={() => navigate("/post-job")}
              className="border border-brand-400 text-white font-semibold px-8 py-3 rounded-xl hover:bg-brand-700 transition-colors"
            >
              Post a job
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-brand-600 rounded-md flex items-center justify-center">
              <Briefcase size={12} className="text-white" />
            </div>
            <span className="font-semibold text-gray-900">devhire<span className="text-brand-600">.</span></span>
          </div>
          <p className="text-sm text-gray-400">© 2025 devhire. Built for the tech community.</p>
        </div>
      </footer>
    </div>
  );
}
