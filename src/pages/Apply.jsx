import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import axios from 'axios';
import { JOBS } from '../data/jobs';
import Footer from '../components/Footer';

const Apply = () => {
  const [searchParams] = useSearchParams();
  const initialRoleParam = searchParams.get('role') || 'general';

  const [formData, setFormData] = useState({
    roleId: initialRoleParam,
    name: '',
    email: '',
    phone: '',
    education: '',
    experience: '',
    portfolioUrl: '',
    coverNote: '',
  });
  const [resumeFile, setResumeFile] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedReceipt, setSubmittedReceipt] = useState(null);

  useEffect(() => {
    const param = searchParams.get('role');
    if (param) {
      setFormData((prev) => ({ ...prev, roleId: param }));
    }
  }, [searchParams]);

  const selectedJob = JOBS.find((j) => j.id === formData.roleId);
  const roleTitle = selectedJob ? selectedJob.title : 'General Engineering & Operations Application';

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0] || null;
    setErrorMsg('');
    if (file) {
      const ext = file.name.slice(file.name.lastIndexOf('.')).toLowerCase();
      if (!['.pdf', '.doc', '.docx'].includes(ext)) {
        setErrorMsg('Please upload a PDF, DOC, or DOCX resume file.');
        e.target.value = '';
        setResumeFile(null);
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        setErrorMsg('Resume file must be 5 MB or smaller.');
        e.target.value = '';
        setResumeFile(null);
        return;
      }
    }
    setResumeFile(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (!resumeFile) {
      setErrorMsg('Please attach your resume (PDF, DOC, or DOCX).');
      return;
    }

    const payload = new FormData();
    payload.append('role_id', formData.roleId);
    payload.append('role_title', roleTitle);
    payload.append('name', formData.name.trim());
    payload.append('email', formData.email.trim());
    payload.append('phone', formData.phone.trim());
    payload.append('education', formData.education.trim());
    if (formData.experience.trim()) payload.append('experience', formData.experience.trim());
    if (formData.portfolioUrl.trim()) payload.append('portfolio_url', formData.portfolioUrl.trim());
    if (formData.coverNote.trim()) payload.append('cover_note', formData.coverNote.trim());
    payload.append('resume', resumeFile);

    const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:8000';
    setSubmitting(true);
    try {
      const res = await axios.post(`${apiUrl}/api/applications`, payload, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setSubmittedReceipt(res.data);
    } catch (err) {
      const detail = err?.response?.data?.detail;
      setErrorMsg(
        typeof detail === 'string'
          ? detail
          : 'Could not submit your application. Please verify all fields and try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0B1018] text-[#EAF2F8] flex flex-col">
      <a
        href="#apply-main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-[4px] focus:bg-[#00D9F5] focus:text-[#06131A] focus:font-space focus:font-semibold"
      >
        Skip to main content
      </a>
      <header className="border-b border-[rgba(145,164,183,0.16)] bg-[#0B1018]/95 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link
            to="/"
            className="flex items-center gap-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#00D9F5] rounded-[4px]"
          >
            <img
              src="/Tronix3650final_circular.png"
              alt="Tronix365 Logo"
              width="36"
              height="36"
              className="h-9 w-9 rounded-full object-cover border border-[rgba(145,164,183,0.28)] bg-white"
            />
            <span className="font-space font-bold text-lg tracking-tight text-[#EAF2F8]">
              TRONIX365
            </span>
          </Link>
          <nav className="flex items-center gap-5 text-sm font-inter">
            <Link
              to="/"
              className="text-[#91A4B7] hover:text-[#EAF2F8] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#00D9F5]"
            >
              Careers Home
            </Link>
            <Link
              to="/internship"
              className="text-[#91A4B7] hover:text-[#EAF2F8] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#00D9F5]"
            >
              Internship
            </Link>
          </nav>
        </div>
      </header>

      <main id="apply-main" className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="mb-10">
          <p className="font-plex-mono text-xs tracking-wider text-[#00D9F5] mb-3">
            CAREERS &amp; TALENT PIPELINE · PUNE LAB
          </p>
          <h1 className="font-space text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-[#EAF2F8]">
            Apply to Tronix365
          </h1>
          <p className="mt-3 font-inter text-base text-[#91A4B7] max-w-[60ch]">
            Submit your engineering profile, portfolio, and resume. For our 45-Day Embedded &amp; IoT Internship cohort, you can also enroll directly on the{' '}
            <Link to="/internship" className="text-[#00D9F5] underline underline-offset-4 hover:text-[#EAF2F8]">
              Internship page
            </Link>
            .
          </p>
        </div>

        {submittedReceipt ? (
          <section
            className="bg-[#182330] border border-[#00D9F5]/40 rounded-[6px] p-8"
            aria-live="polite"
          >
            <p className="font-plex-mono text-xs text-[#00D9F5] mb-2">APPLICATION RECEIVED</p>
            <h2 className="font-space text-2xl font-semibold text-[#EAF2F8]">
              Thank you for applying for {submittedReceipt.role_title}
            </h2>
            <p className="mt-3 font-inter text-sm sm:text-base text-[#91A4B7] max-w-[56ch]">
              Your application reference ID is{' '}
              <span className="font-plex-mono text-[#EAF2F8]">#{submittedReceipt.id}</span>. Our engineering team reviews submissions against active lab projects and upcoming openings.
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <Link
                to="/"
                className="px-5 py-2.5 rounded-[4px] bg-[#00D9F5] text-[#06131A] font-space font-semibold text-sm hover:bg-[#00B8D4] transition-colors"
              >
                Return to Careers Home
              </Link>
              <button
                type="button"
                onClick={() => {
                  setSubmittedReceipt(null);
                  setResumeFile(null);
                }}
                className="px-5 py-2.5 rounded-[4px] border border-[rgba(145,164,183,0.28)] text-[#EAF2F8] font-space text-sm hover:border-[#00D9F5] transition-colors"
              >
                Submit Another Application
              </button>
            </div>
          </section>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="bg-[#182330] border border-[rgba(145,164,183,0.18)] rounded-[6px] p-6 sm:p-8 space-y-6"
            noValidate={false}
          >
            {errorMsg && (
              <div
                role="alert"
                className="p-4 rounded-[4px] border border-[#FF7438]/60 bg-[#FF7438]/10 text-[#EAF2F8] text-sm font-inter"
              >
                {errorMsg}
              </div>
            )}

            <div>
              <label htmlFor="roleId" className="block font-space text-sm font-medium text-[#EAF2F8] mb-2">
                Role / Track
              </label>
              <select
                id="roleId"
                name="roleId"
                value={formData.roleId}
                onChange={handleChange}
                className="w-full rounded-[4px] bg-[#0B1018] border border-[rgba(145,164,183,0.24)] px-3.5 py-2.5 text-sm text-[#EAF2F8] focus:outline-none focus:border-[#00D9F5]"
              >
                <option value="general">General Application (Any Engineering / Operations Role)</option>
                {JOBS.map((job) => (
                  <option key={job.id} value={job.id}>
                    {job.title} ({job.department})
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="name" className="block font-space text-sm font-medium text-[#EAF2F8] mb-2">
                  Full Name *
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  minLength={2}
                  maxLength={100}
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Aarav Kulkarni"
                  className="w-full rounded-[4px] bg-[#0B1018] border border-[rgba(145,164,183,0.24)] px-3.5 py-2.5 text-sm text-[#EAF2F8] placeholder-[#5C7085] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#00D9F5] focus:border-[#00D9F5]"
                />
              </div>

              <div>
                <label htmlFor="email" className="block font-space text-sm font-medium text-[#EAF2F8] mb-2">
                  Email Address *
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  spellCheck={false}
                  required
                  maxLength={120}
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="name@example.com"
                  className="w-full rounded-[4px] bg-[#0B1018] border border-[rgba(145,164,183,0.24)] px-3.5 py-2.5 text-sm text-[#EAF2F8] placeholder-[#5C7085] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#00D9F5] focus:border-[#00D9F5]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="phone" className="block font-space text-sm font-medium text-[#EAF2F8] mb-2">
                  Phone Number *
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  minLength={7}
                  maxLength={30}
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+91 98XXXXXXXX"
                  className="w-full rounded-[4px] bg-[#0B1018] border border-[rgba(145,164,183,0.24)] px-3.5 py-2.5 text-sm text-[#EAF2F8] placeholder-[#5C7085] focus:outline-none focus:border-[#00D9F5]"
                />
              </div>

              <div>
                <label htmlFor="education" className="block font-space text-sm font-medium text-[#EAF2F8] mb-2">
                  Education / Degree *
                </label>
                <input
                  id="education"
                  name="education"
                  type="text"
                  required
                  minLength={2}
                  maxLength={200}
                  value={formData.education}
                  onChange={handleChange}
                  placeholder="B.E. / B.Tech in Electronics, Robotics, or Mechanical"
                  className="w-full rounded-[4px] bg-[#0B1018] border border-[rgba(145,164,183,0.24)] px-3.5 py-2.5 text-sm text-[#EAF2F8] placeholder-[#5C7085] focus:outline-none focus:border-[#00D9F5]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="experience" className="block font-space text-sm font-medium text-[#EAF2F8] mb-2">
                  Experience Summary
                </label>
                <input
                  id="experience"
                  name="experience"
                  type="text"
                  maxLength={150}
                  value={formData.experience}
                  onChange={handleChange}
                  placeholder="e.g., 2 years embedded firmware / Fresh graduate"
                  className="w-full rounded-[4px] bg-[#0B1018] border border-[rgba(145,164,183,0.24)] px-3.5 py-2.5 text-sm text-[#EAF2F8] placeholder-[#5C7085] focus:outline-none focus:border-[#00D9F5]"
                />
              </div>

              <div>
                <label htmlFor="portfolioUrl" className="block font-space text-sm font-medium text-[#EAF2F8] mb-2">
                  Portfolio / GitHub / LinkedIn URL
                </label>
                <input
                  id="portfolioUrl"
                  name="portfolioUrl"
                  type="url"
                  maxLength={300}
                  value={formData.portfolioUrl}
                  onChange={handleChange}
                  placeholder="https://github.com/username"
                  className="w-full rounded-[4px] bg-[#0B1018] border border-[rgba(145,164,183,0.24)] px-3.5 py-2.5 text-sm text-[#EAF2F8] placeholder-[#5C7085] focus:outline-none focus:border-[#00D9F5]"
                />
              </div>
            </div>

            <div>
              <label htmlFor="resume" className="block font-space text-sm font-medium text-[#EAF2F8] mb-2">
                Resume / CV (PDF, DOC, or DOCX, max 5 MB) *
              </label>
              <input
                id="resume"
                name="resume"
                type="file"
                required
                accept=".pdf,.doc,.docx"
                onChange={handleFileChange}
                className="block w-full text-sm text-[#91A4B7] file:mr-4 file:py-2 file:px-4 file:rounded-[4px] file:border-0 file:font-space file:text-xs file:font-semibold file:bg-[#111924] file:text-[#00D9F5] hover:file:bg-[#223042] cursor-pointer"
              />
            </div>

            <div>
              <label htmlFor="coverNote" className="block font-space text-sm font-medium text-[#EAF2F8] mb-2">
                Projects &amp; Hardware Note
              </label>
              <textarea
                id="coverNote"
                name="coverNote"
                rows={4}
                maxLength={2000}
                value={formData.coverNote}
                onChange={handleChange}
                placeholder="Briefly describe hardware, firmware, CAD, or commercial work you have shipped."
                className="w-full rounded-[4px] bg-[#0B1018] border border-[rgba(145,164,183,0.24)] px-3.5 py-2.5 text-sm text-[#EAF2F8] placeholder-[#5C7085] focus:outline-none focus:border-[#00D9F5]"
              />
            </div>

            <div className="pt-2 border-t border-[rgba(145,164,183,0.14)] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <p className="font-inter text-xs text-[#91A4B7] max-w-[48ch]">
                Privacy notice: Your application and resume are stored privately for recruitment review at Tronix365 Engineering Labs and are never published or shared publicly.
              </p>
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center justify-center px-6 py-3 rounded-[4px] bg-[#00D9F5] hover:bg-[#00B8D4] disabled:opacity-60 text-[#06131A] font-space font-semibold text-sm transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00D9F5]"
              >
                {submitting ? 'Submitting…' : 'Submit Application'}
              </button>
            </div>
          </form>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default Apply;
