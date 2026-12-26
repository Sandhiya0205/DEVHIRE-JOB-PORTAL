import { createContext, useContext, useState } from "react";
import { jobs as initialJobs } from "../data/jobs";

const JobsContext = createContext(null);

export function JobsProvider({ children }) {
  const [jobs, setJobs] = useState(initialJobs);

  const addJob = (newJob) => {
    setJobs((prev) => [newJob, ...prev]);
  };

  return (
    <JobsContext.Provider value={{ jobs, addJob }}>
      {children}
    </JobsContext.Provider>
  );
}

export function useJobs() {
  return useContext(JobsContext);
}
