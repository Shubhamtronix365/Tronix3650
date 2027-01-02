import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

const JobDetailModal = ({ job, onClose }) => {
  useEffect(() => {
    if (!job) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [job, onClose]);

  if (!job) return null;

  const isOpen = job.status === 'open';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#06090F]/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="job-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto overscroll-contain bg-[#182330] border border-[rgba(145,164,183,0.28)] rounded-[6px] shadow-2xl"
      >
        {/* Header */}
        <div className="sticky top-0 z-10 bg-[#182330]/95 backdrop-blur-md border-b border-[rgba(145,164,183,0.16)] px-6 py-5 flex items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2.5 mb-2">
              <span
                className={`font-plex-mono text-[11px] px-2 py-0.5 rounded-[2px] border ${
                  isOpen
                    ? 'border-[#00D9F5]/50 text-[#00D9F5] bg-[#00D9F5]/10'
                    : 'border-[#FF7438]/40 text-[#FF7438] bg-[#FF7438]/10'
                }`}
              >
                {isOpen ? 'OPEN' : 'AREA OF INTEREST'}
              </span>
              <span className="font-plex-mono text-xs text-[#91A4B7]">{job.department}</span>
            </div>
            <h2
              id="job-modal-title"
              className="font-space text-2xl font-bold text-[#EAF2F8] tracking-[-0.02em]"
            >
              {job.title}
            </h2>
            <p className="mt-1 font-plex-mono text-xs text-[#91A4B7]">
              {job.location} · {job.employmentType}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close job description"
            className="p-2 rounded-[4px] border border-[rgba(145,164,183,0.24)] text-[#91A4B7] hover:text-[#EAF2F8] hover:border-[#00D9F5] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#00D9F5]"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-6">
          <div>
            <h3 className="font-plex-mono text-xs tracking-wider text-[#00D9F5] uppercase mb-2">
              Role Overview
            </h3>
            <p className="font-inter text-sm sm:text-base text-[#EAF2F8]/90 leading-relaxed">
              {job.description}
            </p>
          </div>

          <div className="bg-[#111924] border border-[rgba(145,164,183,0.14)] rounded-[6px] p-5">
            <h3 className="font-space text-base font-semibold text-[#EAF2F8] mb-3">
              Key Responsibilities
            </h3>
            <ul className="space-y-2.5 font-inter text-sm text-[#91A4B7] leading-relaxed">
              {job.responsibilities.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#00D9F5] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-space text-base font-semibold text-[#EAF2F8] mb-3">
              Qualifications &amp; Background
            </h3>
            <ul className="space-y-2 font-inter text-sm text-[#91A4B7] leading-relaxed">
              {job.qualifications.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#FF7438] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-plex-mono text-xs tracking-wider text-[#91A4B7] uppercase mb-2.5">
              Skills &amp; Lab Stack
            </h3>
            <div className="flex flex-wrap gap-2">
              {[...job.skills, ...(job.tools || [])].map((tag) => (
                <span
                  key={tag}
                  className="font-plex-mono text-[11px] px-2.5 py-1 rounded-[2px] bg-[#0B1018] text-[#EAF2F8] border border-[rgba(145,164,183,0.18)]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="sticky bottom-0 bg-[#182330]/95 backdrop-blur-md border-t border-[rgba(145,164,183,0.16)] px-6 py-4 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-[4px] border border-[rgba(145,164,183,0.28)] text-sm font-space text-[#91A4B7] hover:text-[#EAF2F8] hover:border-[rgba(145,164,183,0.5)] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#00D9F5]"
          >
            Close
          </button>

          <div className="flex flex-wrap items-center gap-3">
            {job.externalRoute && (
              <Link
                to={job.externalRoute}
                onClick={onClose}
                className="px-4 py-2 rounded-[4px] border border-[#00D9F5]/50 text-sm font-space font-medium text-[#00D9F5] hover:bg-[#00D9F5]/10 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#00D9F5]"
              >
                Program Details
              </Link>
            )}
            <Link
              to={`/apply?role=${job.id}`}
              onClick={onClose}
              className="px-5 py-2.5 rounded-[4px] bg-[#00D9F5] hover:bg-[#00B8D4] text-[#06131A] font-space font-semibold text-sm transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00D9F5]"
            >
              {isOpen ? 'Apply for This Role' : 'Express Interest'}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobDetailModal;
