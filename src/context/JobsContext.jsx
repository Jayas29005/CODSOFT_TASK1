import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { jobs as staticJobs } from '../data/jobs.js'

const JobsContext = createContext()

const POSTED_KEY = 'aurora-posted-jobs'
const SAVED_KEY = 'aurora-saved-jobs'
const APPLICATIONS_KEY = 'aurora-applications'

const GRADIENTS = [
  'linear-gradient(135deg,#7c5cff,#4f8cff)',
  'linear-gradient(135deg,#ff6ec7,#ff9a5a)',
  'linear-gradient(135deg,#22d3ee,#3b82f6)',
  'linear-gradient(135deg,#10b981,#22d3ee)',
  'linear-gradient(135deg,#f59e0b,#ef4444)',
  'linear-gradient(135deg,#a855f7,#22d3ee)',
  'linear-gradient(135deg,#64748b,#0ea5e9)',
  'linear-gradient(135deg,#f97316,#facc15)',
  'linear-gradient(135deg,#6366f1,#a855f7)',
  'linear-gradient(135deg,#eab308,#f97316)',
]

function readJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

function initials(name) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join('') || 'JB'
}

function gradientFor(name) {
  let hash = 0
  for (let i = 0; i < name.length; i++) hash = (hash * 31 + name.charCodeAt(i)) >>> 0
  return GRADIENTS[hash % GRADIENTS.length]
}

export function JobsProvider({ children }) {
  const [postedJobs, setPostedJobs] = useState(() => readJSON(POSTED_KEY, []))
  const [savedIds, setSavedIds] = useState(() => readJSON(SAVED_KEY, []))
  const [applications, setApplications] = useState(() => readJSON(APPLICATIONS_KEY, []))

  useEffect(() => {
    localStorage.setItem(POSTED_KEY, JSON.stringify(postedJobs))
  }, [postedJobs])

  useEffect(() => {
    localStorage.setItem(SAVED_KEY, JSON.stringify(savedIds))
  }, [savedIds])

  useEffect(() => {
    localStorage.setItem(APPLICATIONS_KEY, JSON.stringify(applications))
  }, [applications])

  // user-posted jobs are shown first so they're easy to find right after posting
  const jobs = useMemo(() => [...postedJobs, ...staticJobs], [postedJobs])

  const addJob = (data) => {
    const nextId =
      Math.max(0, ...staticJobs.map((j) => j.id), ...postedJobs.map((j) => j.id)) + 1

    const tagList = Array.isArray(data.tags)
      ? data.tags
      : String(data.tags || '')
          .split(',')
          .map((t) => t.trim())
          .filter(Boolean)

    const toList = (value) =>
      String(value || '')
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean)

    const job = {
      id: nextId,
      title: data.title.trim(),
      company: data.company.trim(),
      initials: initials(data.company),
      gradient: gradientFor(data.company.trim() || data.title.trim()),
      location: data.location.trim() || 'Remote',
      type: data.type || 'Full-time',
      category: data.category || 'Engineering',
      salary: data.salary.trim() || 'Competitive',
      posted: 'Just now',
      featured: false,
      tags: tagList.length ? tagList : ['New'],
      summary: data.summary.trim(),
      description: data.description.trim(),
      responsibilities: toList(data.responsibilities),
      requirements: toList(data.requirements),
      isUserPosted: true,
    }

    setPostedJobs((prev) => [job, ...prev])
    return job
  }

  const isSaved = (id) => savedIds.includes(id)

  const toggleSave = (id) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [id, ...prev]
    )
  }

  const savedJobs = useMemo(
    () => jobs.filter((j) => savedIds.includes(j.id)),
    [jobs, savedIds]
  )

  const addApplication = (jobId, data) => {
    const application = {
      id: Date.now(),
      jobId,
      name: data.name.trim(),
      email: data.email.trim(),
      resumeLink: data.resumeLink?.trim() || '',
      note: data.note?.trim() || '',
      submittedAt: new Date().toISOString(),
    }
    setApplications((prev) => [application, ...prev])
    return application
  }

  const value = {
    jobs,
    addJob,
    savedIds,
    savedJobs,
    isSaved,
    toggleSave,
    applications,
    addApplication,
  }

  return <JobsContext.Provider value={value}>{children}</JobsContext.Provider>
}

export const useJobs = () => useContext(JobsContext)
