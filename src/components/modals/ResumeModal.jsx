import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FiDownload, FiExternalLink, FiPrinter, FiX } from 'react-icons/fi';
import { PROFILE } from '../../data/profile';
import { EDUCATION } from '../../data/education';

export default function ResumeModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  const resumeUrl = `${import.meta.env.BASE_URL}Aarthi_Anantharasu_Resume.html`;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-zinc-800 dark:bg-zinc-950 sm:p-8"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4 dark:border-zinc-800">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                  Recruiter-Ready Resume
                </p>
                <h2
                  id="resume-modal-title"
                  className="font-display text-xl font-bold text-slate-900 dark:text-white"
                >
                  {PROFILE.name} — Curriculum Vitae
                </h2>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={resumeUrl}
                  download="Aarthi_Anantharasu_Resume.html"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-indigo-700"
                >
                  <FiDownload className="h-3.5 w-3.5" />
                  Download
                </a>
                <a
                  href={resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-900"
                >
                  <FiPrinter className="h-3.5 w-3.5" />
                  Print / Save PDF
                  <FiExternalLink className="h-3 w-3" />
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume modal"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition hover:text-slate-900 dark:border-zinc-800 dark:text-zinc-400 dark:hover:text-white"
                >
                  <FiX className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Clean Inline Resume Preview */}
            <div className="mt-6 space-y-5 text-sm text-slate-700 dark:text-zinc-300">
              <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 dark:border-zinc-800 dark:bg-zinc-900/60">
                <p className="font-display text-base font-bold text-slate-900 dark:text-white">
                  {PROFILE.name}
                </p>
                <p className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                  {PROFILE.title} · {PROFILE.academicStatus}
                </p>
                <p className="mt-2 text-xs text-slate-500 dark:text-zinc-400">
                  {PROFILE.location} · {PROFILE.email} · {PROFILE.phoneDisplay} · {PROFILE.domain}
                </p>
              </div>

              <div>
                <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                  Education
                </h3>
                <div className="mt-2 space-y-2.5">
                  {EDUCATION.map((edu) => (
                    <div
                      key={edu.id}
                      className="flex flex-col justify-between gap-1 rounded-xl border border-slate-200/70 p-3 dark:border-zinc-800 sm:flex-row sm:items-center"
                    >
                      <div>
                        <p className="text-xs font-bold text-slate-900 dark:text-white">
                          {edu.degree}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-zinc-400">
                          {edu.institution} ({edu.period})
                        </p>
                      </div>
                      <span className="font-mono text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                        {edu.scoreLabel}: {edu.scoreValue}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-slate-200/70 p-4 dark:border-zinc-800">
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                    Technical Highlights
                  </h3>
                  <ul className="mt-2 space-y-1 text-xs">
                    <li>• Programming: HTML/CSS (Intermediate), Python, Java, C, SQL (Beginner)</li>
                    <li>• AI/ML: Scikit-learn, Pandas, NumPy (Beginner), Deep Learning (Learning)</li>
                    <li>• Web &amp; DB: Flask (Beginner), React (Learning), SQLite, MySQL</li>
                    <li>• Blockchain: Solidity, Hardhat, Ethers.js, MetaMask</li>
                  </ul>
                </div>

                <div className="rounded-2xl border border-slate-200/70 p-4 dark:border-zinc-800">
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                    Key Projects &amp; Honors
                  </h3>
                  <ul className="mt-2 space-y-1 text-xs">
                    <li>• MedTrust AI Crowdfunding &amp; Green Campus Energy Monitor</li>
                    <li>• Diabetes Prediction (ML) &amp; 4 Blockchain DApps/Contracts</li>
                    <li>• School First (10th, 11th, 12th) &amp; Thiranaivu Therivu Scholarship</li>
                    <li>• Smart India Hackathon Participant &amp; Coursera Courses</li>
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
