import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';
import HeroRoboticsStage from '../components/HeroRoboticsStage';
import { DEPARTMENTS, JOBS, filterRolesByDepartment } from '../data/jobs';

const CAPABILITIES = [
  {
    code: 'SYS-01',
    title: 'Robotics & Automation',
    detail:
      'Multi-axis manipulators, actuator control, kinematics, and custom end-effectors built for repeatable laboratory and industrial tasks.',
  },
  {
    code: 'SYS-02',
    title: 'Embedded Systems & Firmware',
    detail:
      'Deterministic C/C++ firmware on STM32, ESP32, and industrial controllers with hardware-level debugging and protocol integration.',
  },
  {
    code: 'SYS-03',
    title: 'Industrial IoT & Dataloggers',
    detail:
      'Field-deployed telemetry nodes, sensor acquisition, and cloud-connected monitoring systems engineered for continuous operation.',
  },
  {
    code: 'SYS-04',
    title: 'PCB Design & 3D Prototyping',
    detail:
      'Schematic capture, multi-layer layout, SMD assembly, and FDM/SLA mechanical enclosures fabricated in-house.',
  },
];

const WORKING_PRINCIPLES = [
  {
    label: 'Concept to Hardware',
    text: 'Engineers own the full arc from schematic and CAD modeling to bench bring-up, firmware flashing, and field validation.',
  },
  {
    label: 'Pune R&D Lab Since 2017',
    text: 'Operating near Sinhgad College Campus in Vadgaon Budruk, Pune, combining industrial R&D projects with hands-on technical mentorship.',
  },
  {
    label: 'Multidisciplinary Collaboration',
    text: 'Mechanical, embedded, PCB, and commercial teams work side by side at the same lab benches rather than in isolated silos.',
  },
];

const Tronix365Home = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [selectedDepartment, setSelectedDepartment] = useState('All');

  const filteredJobs = filterRolesByDepartment(JOBS, selectedDepartment);

  return (
    <div className="min-h-screen bg-[#0B1018] text-[#EAF2F8] font-inter selection:bg-[#00D9F5] selection:text-[#06131A]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-[4px] focus:bg-[#00D9F5] focus:text-[#06131A] focus:font-space focus:font-semibold"
      >
        Skip to main content
      </a>
      {/* 1. Industrial Navigation */}
      <header className="bg-[#0B1018]/95 backdrop-blur-md border-b border-[rgba(145,164,183,0.16)] sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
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

            <nav className="hidden md:flex items-center gap-7 text-sm font-medium">
              <a
                href="#capabilities"
                className="text-[#91A4B7] hover:text-[#EAF2F8] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#00D9F5]"
              >
                Capabilities
              </a>
              <a
                href="#workspaces"
                className="text-[#91A4B7] hover:text-[#EAF2F8] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#00D9F5]"
              >
                Workspaces
              </a>
              <a
                href="#careers"
                className="text-[#91A4B7] hover:text-[#EAF2F8] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#00D9F5]"
              >
                Careers
              </a>
              <Link
                to="/internship"
                className="text-[#91A4B7] hover:text-[#EAF2F8] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#00D9F5]"
              >
                Internship
              </Link>
              <a
                href="https://www.tronix365.in/e-commerse/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#91A4B7] hover:text-[#00D9F5] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#00D9F5]"
              >
                Shop
              </a>
              <Link
                to="/apply"
                className="px-4 py-2 rounded-[4px] bg-[#00D9F5] hover:bg-[#00B8D4] text-[#06131A] font-space font-semibold text-sm transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00D9F5]"
              >
                Apply
              </Link>
            </nav>

            <button
              type="button"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              aria-expanded={isMenuOpen}
              aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden p-2 rounded-[4px] text-[#91A4B7] hover:text-[#EAF2F8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#00D9F5]"
            >
              {isMenuOpen ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <nav className="md:hidden bg-[#111924] border-t border-[rgba(145,164,183,0.16)] px-4 py-4 space-y-2">
            <a
              href="#capabilities"
              onClick={() => setIsMenuOpen(false)}
              className="block px-3 py-2.5 rounded-[4px] text-sm text-[#91A4B7] hover:text-[#EAF2F8] hover:bg-[#182330]"
            >
              Capabilities
            </a>
            <a
              href="#workspaces"
              onClick={() => setIsMenuOpen(false)}
              className="block px-3 py-2.5 rounded-[4px] text-sm text-[#91A4B7] hover:text-[#EAF2F8] hover:bg-[#182330]"
            >
              Workspaces
            </a>
            <a
              href="#careers"
              onClick={() => setIsMenuOpen(false)}
              className="block px-3 py-2.5 rounded-[4px] text-sm text-[#91A4B7] hover:text-[#EAF2F8] hover:bg-[#182330]"
            >
              Careers
            </a>
            <Link
              to="/internship"
              onClick={() => setIsMenuOpen(false)}
              className="block px-3 py-2.5 rounded-[4px] text-sm text-[#91A4B7] hover:text-[#EAF2F8] hover:bg-[#182330]"
            >
              Internship Program
            </Link>
            <a
              href="https://www.tronix365.in/e-commerse/"
              target="_blank"
              rel="noopener noreferrer"
              className="block px-3 py-2.5 rounded-[4px] text-sm text-[#00D9F5] hover:bg-[#182330]"
            >
              Shop E-Commerce
            </a>
            <Link
              to="/apply"
              onClick={() => setIsMenuOpen(false)}
              className="block text-center mt-2 px-4 py-2.5 rounded-[4px] bg-[#00D9F5] text-[#06131A] font-space font-semibold text-sm"
            >
              Apply Now
            </Link>
          </nav>
        )}
      </header>

      <main id="main-content">
        {/* 2. Hero Section */}
        <section className="relative bg-[#0B1018] pt-8 pb-14 lg:pt-16 lg:pb-24 border-b border-[rgba(145,164,183,0.12)]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-5 text-left">
                <p className="font-plex-mono text-xs tracking-wider text-[#00D9F5] mb-4">
                  TRONIX365 ENGINEERING LABS · PUNE
                </p>
                <h1 className="font-space text-4xl sm:text-5xl lg:text-[56px] font-bold tracking-[-0.025em] leading-[1.06] text-[#EAF2F8]">
                  Build the Future with Tronix365
                </h1>
                <p className="mt-5 font-inter text-base sm:text-lg leading-relaxed text-[#91A4B7] max-w-[52ch]">
                  Precision robotics, embedded systems, industrial IoT, PCB design, and 3D prototyping—engineered from concept to deployment.
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a
                    href="#careers"
                    className="inline-flex items-center justify-center px-6 py-3.5 rounded-[4px] bg-[#00D9F5] hover:bg-[#00B8D4] text-[#06131A] font-space font-semibold text-sm sm:text-base transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00D9F5]"
                  >
                    Explore Opportunities
                  </a>
                  <Link
                    to="/apply"
                    className="inline-flex items-center justify-center px-6 py-3.5 rounded-[4px] border border-[rgba(145,164,183,0.28)] hover:border-[#00D9F5] text-[#EAF2F8] font-space font-medium text-sm sm:text-base transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00D9F5]"
                  >
                    Apply Now
                  </Link>
                </div>
              </div>
              <div className="lg:col-span-7">
                <HeroRoboticsStage />
              </div>
            </div>
          </div>
        </section>

        {/* 3. Company Introduction & Engineering Capabilities */}
        <section
          id="capabilities"
          className="scroll-mt-20 py-16 lg:py-24 bg-[#0B1018] border-b border-[rgba(145,164,183,0.12)]"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-5">
                <p className="font-plex-mono text-xs tracking-wider text-[#91A4B7] mb-3">
                  ENGINEERING CAPABILITIES
                </p>
                <h2 className="font-space text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-[#EAF2F8]">
                  Hardware R&amp;D built on bench discipline.
                </h2>
                <p className="mt-4 font-inter text-base text-[#91A4B7] leading-relaxed max-w-[48ch]">
                  Since 2017, Tronix365 has focused on practical electronics and automation—bridging custom PCB layout, deterministic firmware, mechanical fabrication, and industrial IoT telemetry.
                </p>
              </div>

              <div className="lg:col-span-7 divide-y divide-[rgba(145,164,183,0.16)] border-t border-b border-[rgba(145,164,183,0.16)]">
                {CAPABILITIES.map((cap) => (
                  <div
                    key={cap.code}
                    className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline"
                  >
                    <span className="sm:col-span-2 font-plex-mono text-xs text-[#00D9F5]">
                      {cap.code}
                    </span>
                    <h3 className="sm:col-span-4 font-space text-lg font-semibold text-[#EAF2F8]">
                      {cap.title}
                    </h3>
                    <p className="sm:col-span-6 font-inter text-sm text-[#91A4B7] leading-relaxed">
                      {cap.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 4. Engineering Workspaces (Asymmetric Lab Layout) */}
        <section
          id="workspaces"
          className="scroll-mt-20 py-16 lg:py-24 bg-[#111924] border-b border-[rgba(145,164,183,0.12)]"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-12">
              <p className="font-plex-mono text-xs tracking-wider text-[#00D9F5] mb-3">
                LABORATORY WORKSPACES
              </p>
              <h2 className="font-space text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-[#EAF2F8]">
                Where prototypes become production hardware.
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Large Primary Bay */}
              <article className="lg:col-span-7 bg-[#182330] border border-[rgba(145,164,183,0.18)] rounded-[6px] overflow-hidden flex flex-col">
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#0B1018]">
                  <img
                    src="/innovation_lab.png"
                    alt="Tronix365 electronics soldering and robotics assembly workbench"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="font-plex-mono text-xs text-[#FF7438] mb-2">
                      BAY 01 // ELECTRONICS &amp; SOLDERING
                    </p>
                    <h3 className="font-space text-xl font-semibold text-[#EAF2F8]">
                      Bench Assembly, Rework &amp; Bring-Up
                    </h3>
                    <p className="mt-2 font-inter text-sm text-[#91A4B7] leading-relaxed max-w-[56ch]">
                      ESD-safe stations equipped for fine-pitch SMD soldering, hot-air rework, oscilloscope signal verification, and harness assembly.
                    </p>
                  </div>
                </div>
              </article>

              {/* Stacked Side Bays */}
              <div className="lg:col-span-5 flex flex-col gap-6">
                <article className="bg-[#182330] border border-[rgba(145,164,183,0.18)] rounded-[6px] p-6 sm:p-7 flex-1">
                  <p className="font-plex-mono text-xs text-[#00D9F5] mb-2">
                    BAY 02 // ROBOTICS &amp; MOTION
                  </p>
                  <h3 className="font-space text-xl font-semibold text-[#EAF2F8]">
                    Actuator &amp; Kinematics Cell
                  </h3>
                  <p className="mt-2 font-inter text-sm text-[#91A4B7] leading-relaxed">
                    Dedicated testbed for multi-axis arm calibration, stepper/servo driver tuning, and closed-loop sensor integration.
                  </p>
                </article>

                <article className="bg-[#182330] border border-[rgba(145,164,183,0.18)] rounded-[6px] p-6 sm:p-7 flex-1">
                  <p className="font-plex-mono text-xs text-[#00D9F5] mb-2">
                    BAY 03 // EMBEDDED &amp; IOT
                  </p>
                  <h3 className="font-space text-xl font-semibold text-[#EAF2F8]">
                    Firmware &amp; Datalogger Lab
                  </h3>
                  <p className="mt-2 font-inter text-sm text-[#91A4B7] leading-relaxed">
                    Logic analyzers, JTAG/SWD debuggers, and long-duration soak rigs for ESP32, STM32, and industrial field gateways.
                  </p>
                </article>
              </div>

              {/* Lower Horizontal Split */}
              <article className="lg:col-span-12 bg-[#182330] border border-[rgba(145,164,183,0.18)] rounded-[6px] overflow-hidden grid grid-cols-1 md:grid-cols-12">
                <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-center">
                  <p className="font-plex-mono text-xs text-[#FF7438] mb-2">
                    BAY 04 // 3D PRINTING &amp; PCB FABRICATION
                  </p>
                  <h3 className="font-space text-xl font-semibold text-[#EAF2F8]">
                    Additive Enclosures &amp; Custom Controller Boards
                  </h3>
                  <p className="mt-2 font-inter text-sm text-[#91A4B7] leading-relaxed max-w-[58ch]">
                    Rapid FDM and resin iteration for custom robot grippers, sensor mounts, and mechanical housings paired with Tronix365 controller PCBs.
                  </p>
                </div>
                <div className="md:col-span-5 aspect-[16/10] md:aspect-auto bg-[#0B1018] overflow-hidden">
                  <img
                    src="/hero-lab.png"
                    alt="Tronix365 ESP32 controller PCB assembly"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* 5. Career Opportunities with Department Filters */}
        <section
          id="careers"
          className="scroll-mt-20 py-16 lg:py-24 bg-[#0B1018] border-b border-[rgba(145,164,183,0.12)]"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
              <div>
                <p className="font-plex-mono text-xs tracking-wider text-[#00D9F5] mb-3">
                  CAREER OPPORTUNITIES
                </p>
                <h2 className="font-space text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-[#EAF2F8]">
                  Join the engineering &amp; lab team.
                </h2>
                <p className="mt-3 font-inter text-sm sm:text-base text-[#91A4B7] max-w-[62ch]">
                  Our Engineering Intern cohort is open for registration. Additional full-time roles accept talent-pipeline applications as project teams expand.
                </p>
              </div>
              <Link
                to="/apply?role=general"
                className="inline-flex items-center justify-center px-5 py-2.5 rounded-[4px] border border-[rgba(145,164,183,0.28)] hover:border-[#00D9F5] text-sm font-space font-medium text-[#EAF2F8] transition-colors self-start lg:self-auto focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#00D9F5]"
              >
                General Application
              </Link>
            </div>

            {/* Department Filter Bar */}
            <div
              className="flex flex-wrap gap-2 mb-8"
              role="group"
              aria-label="Filter career opportunities by department"
            >
              {DEPARTMENTS.map((dept) => {
                const isActive = selectedDepartment === dept;
                return (
                  <button
                    key={dept}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setSelectedDepartment(dept)}
                    className={`px-4 py-2 rounded-[4px] font-space text-sm transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#00D9F5] ${
                      isActive
                        ? 'bg-[#00D9F5] text-[#06131A] font-semibold'
                        : 'bg-[#182330] text-[#91A4B7] border border-[rgba(145,164,183,0.18)] hover:text-[#EAF2F8] hover:border-[rgba(145,164,183,0.4)]'
                    }`}
                  >
                    {dept}
                  </button>
                );
              })}
            </div>

            {/* Structured Role Directory */}
            <div className="divide-y divide-[rgba(145,164,183,0.16)] border-t border-b border-[rgba(145,164,183,0.16)]">
              {filteredJobs.map((job) => {
                const isOpen = job.status === 'open';
                return (
                  <article
                    key={job.id}
                    className="py-6 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start"
                  >
                    <div className="lg:col-span-4">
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
                        <span className="font-plex-mono text-xs text-[#91A4B7]">
                          {job.department}
                        </span>
                      </div>
                      <h3 className="font-space text-xl font-semibold text-[#EAF2F8]">
                        {job.title}
                      </h3>
                      <p className="mt-1 font-plex-mono text-xs text-[#5C7085]">
                        {job.location} · {job.employmentType}
                      </p>
                    </div>

                    <div className="lg:col-span-5">
                      <p className="font-inter text-sm text-[#91A4B7] leading-relaxed">
                        {job.description}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {job.skills.map((skill) => (
                          <span
                            key={skill}
                            className="font-plex-mono text-[11px] px-2 py-0.5 rounded-[2px] bg-[#182330] text-[#91A4B7] border border-[rgba(145,164,183,0.14)]"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="lg:col-span-3 flex lg:justify-end items-center gap-3 pt-1">
                      <Link
                        to={`/apply?role=${job.id}`}
                        className="px-4 py-2 rounded-[4px] bg-[#182330] hover:bg-[#223042] border border-[rgba(145,164,183,0.24)] hover:border-[#00D9F5] text-sm font-space font-medium text-[#EAF2F8] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#00D9F5]"
                      >
                        {isOpen ? 'Apply for Role' : 'Express Interest'}
                      </Link>
                      {job.externalRoute && (
                        <Link
                          to={job.externalRoute}
                          className="text-sm font-space font-medium text-[#00D9F5] hover:underline underline-offset-4"
                        >
                          Program Details
                        </Link>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 6. Working at Tronix365 (Verified Facts Only) */}
        <section className="py-16 lg:py-24 bg-[#111924] border-b border-[rgba(145,164,183,0.12)]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-12">
              <p className="font-plex-mono text-xs tracking-wider text-[#91A4B7] mb-3">
                WORKING AT TRONIX365
              </p>
              <h2 className="font-space text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-[#EAF2F8]">
                Built for engineers who like working hardware.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {WORKING_PRINCIPLES.map((item) => (
                <div
                  key={item.label}
                  className="bg-[#182330] border border-[rgba(145,164,183,0.16)] rounded-[6px] p-6"
                >
                  <h3 className="font-space text-lg font-semibold text-[#EAF2F8] mb-2">
                    {item.label}
                  </h3>
                  <p className="font-inter text-sm text-[#91A4B7] leading-relaxed">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Existing Internship Program Spotlight */}
        <section className="py-16 lg:py-20 bg-[#0B1018] border-b border-[rgba(145,164,183,0.12)]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-[#182330] border border-[rgba(0,217,245,0.28)] rounded-[6px] p-8 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8">
                <p className="font-plex-mono text-xs text-[#00D9F5] mb-2">
                  TRAINING &amp; INTERNSHIP COHORT
                </p>
                <h2 className="font-space text-2xl sm:text-3xl font-semibold text-[#EAF2F8]">
                  45-Day Embedded Systems &amp; IoT Internship
                </h2>
                <p className="mt-3 font-inter text-sm sm:text-base text-[#91A4B7] max-w-[60ch] leading-relaxed">
                  Master Arduino, ESP32, PCB design, soldering, sensor integration, and robotics fundamentals with live seat tracking and hands-on lab mentorship in Pune.
                </p>
              </div>
              <div className="lg:col-span-4 flex lg:justify-end">
                <Link
                  to="/internship"
                  className="inline-flex items-center justify-center px-6 py-3.5 rounded-[4px] bg-[#00D9F5] hover:bg-[#00B8D4] text-[#06131A] font-space font-semibold text-sm sm:text-base transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#00D9F5]"
                >
                  View Internship Program
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 8. Application CTA */}
        <section className="py-16 lg:py-20 bg-[#0B1018]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <h2 className="font-space text-2xl sm:text-3xl font-semibold text-[#EAF2F8]">
                Ready to build with our lab?
              </h2>
              <p className="mt-2 font-inter text-sm sm:text-base text-[#91A4B7] max-w-[56ch]">
                Share your resume, schematics, firmware repositories, or CAD portfolio through our application portal.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/apply"
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-[4px] bg-[#00D9F5] hover:bg-[#00B8D4] text-[#06131A] font-space font-semibold text-sm sm:text-base transition-colors"
              >
                Start Application
              </Link>
              <a
                href="https://www.tronix365.in/e-commerse/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-[4px] border border-[rgba(145,164,183,0.28)] hover:border-[#00D9F5] text-[#EAF2F8] font-space font-medium text-sm sm:text-base transition-colors"
              >
                Visit E-Commerce Store
              </a>
            </div>
          </div>
        </section>
      </main>

      <div id="contact">
        <Footer />
      </div>
    </div>
  );
};

export default Tronix365Home;
