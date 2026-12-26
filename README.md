# devhire — Job Portal

## Quick Start
```
npm install
npm run dev
```
Open http://localhost:5173

## What's fixed
- Jobs posted via "Post a Job" instantly appear in Find Jobs listings
- Sort by Recent, Most Applied, Salary High→Low, Salary Low→High all work
- All pages share job state via React Context (JobsContext)

## Pages
- `/`          Home / Landing
- `/jobs`      Job Listings (search, filter, sort)
- `/jobs/:id`  Job Detail + Apply
- `/login`     Login & Register
- `/post-job`  Post a Job (4-step form)




## Tech Stack
React, React Router DOM, Context API, Tailwind CSS, Vite

## Run Locally
```bash
git clone https://github.com/Sandhiya0205/DEVHIRE-JOB-PORTAL.git
cd DEVHIRE-JOB-PORTAL
npm install
npm run dev
```
