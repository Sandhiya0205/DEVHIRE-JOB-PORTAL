import { Link } from "react-router-dom";
import { MapPin, Clock, Users, Wifi } from "lucide-react";

export default function JobCard({ job }) {
  return (
    <Link
      to={`/jobs/${job.id}`}
      className="block bg-white rounded-xl border border-gray-200 p-5 hover:border-brand-300 hover:shadow-md transition-all duration-200 group"
    >
      <div className="flex items-start gap-4">
        {/* Logo */}
        <div className={`w-11 h-11 rounded-xl ${job.logoColor} flex items-center justify-center text-white font-bold text-sm flex-shrink-0`}>
          {job.logo}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="font-semibold text-gray-900 group-hover:text-brand-600 transition-colors leading-tight">
                {job.title}
              </h3>
              <p className="text-sm text-gray-500 mt-0.5">{job.company}</p>
            </div>
            <span className="text-sm font-medium text-gray-900 whitespace-nowrap flex-shrink-0">
              {job.salary}
            </span>
          </div>

          {/* Meta */}
          <div className="flex flex-wrap items-center gap-3 mt-3 text-xs text-gray-500">
            <span className="flex items-center gap-1">
              <MapPin size={12} />
              {job.location}
            </span>
            <span className="flex items-center gap-1">
              <Clock size={12} />
              {job.type}
            </span>
            {job.remote && (
              <span className="flex items-center gap-1 text-emerald-600 font-medium">
                <Wifi size={12} />
                Remote
              </span>
            )}
            <span className="flex items-center gap-1">
              <Users size={12} />
              {job.applicants} applicants
            </span>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5 mt-3">
            {job.tags.slice(0, 4).map((tag) => (
              <span
                key={tag}
                className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded-md text-xs font-medium"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
        <span className="text-xs text-gray-400">Posted {job.posted}</span>
        <span className="text-xs font-medium text-brand-600 group-hover:underline">
          View details →
        </span>
      </div>
    </Link>
  );
}
