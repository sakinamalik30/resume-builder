import React, { useState, useEffect } from "react";
import { DEFAULT_RESUME_DATA } from "../data/defaultResume";
import ResumeEditor from "./ResumeEditor";

const STORAGE_KEY = "resume_builder_saved_data_v1";

export default function ResumeTemplate() {
  const [activeTab, setActiveTab] = useState("preview"); // "preview" | "edit"
  const [resumeData, setResumeData] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : DEFAULT_RESUME_DATA;
    } catch {
      return DEFAULT_RESUME_DATA;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(resumeData));
    } catch (err) {
      console.error("Could not save resume to localStorage:", err);
    }
  }, [resumeData]);

  const handleSaveEdits = (updatedData) => {
    setResumeData(updatedData);
    setActiveTab("preview");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleResetData = () => {
    if (window.confirm("Reset all fields back to the original resume data?")) {
      setResumeData(DEFAULT_RESUME_DATA);
      localStorage.removeItem(STORAGE_KEY);
      setActiveTab("preview");
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const {
    sectionTitles = DEFAULT_RESUME_DATA.sectionTitles,
    profile,
    extraContacts = [],
    skills,
    keyAchievements,
    experience,
    projects,
    education,
  } = resumeData;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-6 px-4 print:p-0 print:m-0 print:bg-slate-950">
      {/* Top Navigation & Controls (Hidden when printing/downloading PDF) */}
      <div className="max-w-5xl mx-auto mb-6 flex flex-wrap justify-between items-center gap-4 print:hidden">
        <div>
          <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            {activeTab === "preview" ? "Resume Live Preview" : "Edit Resume Details"}
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            {activeTab === "preview"
              ? "Export-ready React & Tailwind Template"
              : "Customize headings, expand sections, and save to update preview"}
          </p>
        </div>

        <div className="flex items-center gap-3">
          {/* 2-Tab Switcher: Preview vs Edit */}
          <div className="bg-slate-900 p-1 rounded-xl border border-slate-800 flex items-center">
            <button
              onClick={() => setActiveTab("edit")}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
                activeTab === "edit"
                  ? "bg-indigo-600 text-white shadow-md"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              ✏️ Edit Resume
            </button>
            <button
              onClick={() => setActiveTab("preview")}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
                activeTab === "preview"
                  ? "bg-indigo-600 text-white shadow-md"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              👁️ Preview Resume
            </button>
          </div>

          {/* Save as PDF Button (Shown in Preview mode) */}
          {activeTab === "preview" && (
            <button
              onClick={handlePrint}
              className="relative group overflow-hidden rounded-xl p-[2px] focus:outline-none"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-xl group-hover:opacity-100 transition-opacity blur-sm"></span>
              <span className="relative flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm px-5 py-2 rounded-xl transition-all border border-slate-700/50">
                <svg className="w-5 h-5 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"
                  />
                </svg>
                Save as PDF
              </span>
            </button>
          )}
        </div>
      </div>

      {/* Conditional View: Editor vs Preview */}
      {activeTab === "edit" ? (
        <ResumeEditor
          initialData={resumeData}
          onSave={handleSaveEdits}
          onReset={handleResetData}
        />
      ) : (
        /* Main Resume Canvas Container */
        <div className="resume-container max-w-5xl mx-auto bg-slate-900 shadow-2xl rounded-2xl overflow-hidden border border-slate-800 print:max-w-none print:w-full print:border-none print:rounded-none">
          <div className="grid grid-cols-1 md:grid-cols-3 print:grid-cols-3 min-h-[1080px]">
            {/* Left Sidebar */}
            <aside className="bg-slate-950 p-8 space-y-8 border-r border-slate-800/80 print:bg-slate-950">
              {/* Profile Avatar with Glowing Aura */}
              <div className="flex flex-col items-center text-center">
                <div className="relative">
                  <div className="absolute -inset-1.5 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-full blur-md opacity-80"></div>
                  <img
                    src={profile.avatarUrl}
                    alt={profile.name}
                    className="relative w-32 h-32 rounded-full object-cover border-2 border-indigo-400 shadow-xl mb-4"
                  />
                </div>
                <h2 className="text-2xl font-bold text-white mt-1">{profile.name}</h2>
                <p className="text-xs font-semibold mt-1.5 uppercase tracking-wider bg-gradient-to-r from-indigo-400 via-purple-300 to-pink-400 bg-clip-text text-transparent">
                  {profile.title}
                </p>
              </div>

              {/* Contact Details */}
              <div className="space-y-3 text-xs text-slate-300">
                <h3 className="text-xs font-bold tracking-widest text-slate-400 uppercase border-b border-slate-800 pb-1.5">
                  {sectionTitles.contact}
                </h3>
                {profile.email && (
                  <p className="flex items-center gap-2">
                    📧 <span className="truncate">{profile.email}</span>
                  </p>
                )}
                {profile.phone && <p className="flex items-center gap-2">📱 {profile.phone}</p>}
                {profile.location && <p className="flex items-center gap-2">📍 {profile.location}</p>}
                {extraContacts.map(
                  (c, idx) =>
                    c.value && (
                      <p key={idx} className="flex items-center gap-2">
                        <span>{c.icon || "🔗"}</span>
                        <span className="truncate">{c.value}</span>
                      </p>
                    )
                )}
              </div>

              {/* Key Achievements */}
              {keyAchievements && keyAchievements.length > 0 && (
                <div className="space-y-3 print-break-avoid print-section-gap">
                  <h3 className="text-xs font-bold tracking-widest text-slate-400 uppercase border-b border-slate-800 pb-1.5">
                    {sectionTitles.keyAchievements}
                  </h3>
                  {keyAchievements.map((item, index) => (
                    <div key={index} className="bg-slate-900/80 p-3 rounded-xl border border-slate-800">
                      <p className="text-xs font-semibold text-indigo-300">{item.title}</p>
                      <p className="text-[11px] text-slate-300 mt-1 leading-normal">{item.detail}</p>
                    </div>
                  ))}
                </div>
              )}

              {/* Skills */}
              {skills && skills.length > 0 && (
                <div className="space-y-3 print-break-avoid print-section-gap">
                  <h3 className="text-xs font-bold tracking-widest text-slate-400 uppercase border-b border-slate-800 pb-1.5">
                    {sectionTitles.skills}
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {skills.map((skill, index) => (
                      <span
                        key={index}
                        className="bg-slate-900 text-indigo-300 text-[11px] px-2.5 py-1 rounded-md border border-slate-800 font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Education */}
              {education && education.length > 0 && (
                <div className="space-y-3 print-break-avoid print-section-gap">
                  <h3 className="text-xs font-bold tracking-widest text-slate-400 uppercase border-b border-slate-800 pb-1.5">
                    {sectionTitles.education}
                  </h3>
                  {education.map((edu, idx) => (
                    <div key={idx} className="space-y-0.5 border-l-2 border-indigo-500/40 pl-2.5">
                      <p className="font-semibold text-xs text-slate-100">{edu.degree}</p>
                      <p className="text-[11px] text-slate-400">{edu.institution}</p>
                      <p className="text-[10px] text-indigo-400 font-mono">{edu.period}</p>
                      {edu.details && (
                        <p className="text-[10px] text-slate-400 italic mt-0.5">{edu.details}</p>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </aside>

            {/* Right Main Content */}
            <main className="md:col-span-2 print:col-span-2 p-8 space-y-8 bg-slate-900/90 text-slate-200">
              {/* Summary */}
              {profile.summary && (
                <section className="space-y-2 print-break-avoid print-section-gap">
                  <div className="flex items-center gap-2 border-b-2 border-indigo-500/50 pb-1">
                    <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
                    <h3 className="text-sm font-bold text-slate-100 uppercase tracking-widest">
                      {sectionTitles.summary}
                    </h3>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed text-justify pt-1">
                    {profile.summary}
                  </p>
                </section>
              )}

              {/* Experience */}
              {experience && experience.length > 0 && (
                <section className="space-y-5">
                  <div className="flex items-center gap-2 border-b-2 border-indigo-500/50 pb-1">
                    <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
                    <h3 className="text-sm font-bold text-slate-100 uppercase tracking-widest">
                      {sectionTitles.experience}
                    </h3>
                  </div>
                  <div className="space-y-6">
                    {experience.map((exp, idx) => (
                      <div key={idx} className="space-y-1.5 print-break-avoid print-section-gap">
                        <div className="flex justify-between items-start">
                          <div>
                            <h4 className="font-bold text-slate-100 text-sm">{exp.role}</h4>
                            <p className="text-xs font-semibold text-indigo-400">{exp.company}</p>
                          </div>
                          <span className="text-[11px] bg-indigo-950/80 text-indigo-300 font-medium px-2.5 py-0.5 rounded-full border border-indigo-800/60">
                            {exp.period}
                          </span>
                        </div>
                        {exp.subtitle && (
                          <p className="text-[11px] text-slate-400 italic">{exp.subtitle}</p>
                        )}
                        <ul className="list-disc list-outside pl-4 text-xs text-slate-300 space-y-1">
                          {exp.bullets.map((bullet, bIdx) => (
                            <li key={bIdx} className="leading-relaxed">
                              {bullet}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Projects */}
              {projects && projects.length > 0 && (
                <section className="space-y-5">
                  <div className="flex items-center gap-2 border-b-2 border-indigo-500/50 pb-1">
                    <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
                    <h3 className="text-sm font-bold text-slate-100 uppercase tracking-widest">
                      {sectionTitles.projects}
                    </h3>
                  </div>
                  <div className="space-y-5">
                    {projects.map((proj, idx) => (
                      <div key={idx} className="space-y-1 print-break-avoid print-section-gap">
                        <div className="flex justify-between items-center">
                          <h4 className="font-bold text-slate-100 text-xs">{proj.title}</h4>
                          <span className="text-[10px] text-slate-400 font-mono">{proj.period}</span>
                        </div>
                        <ul className="list-disc list-outside pl-4 text-xs text-slate-300 space-y-1">
                          {proj.bullets.map((bullet, bIdx) => (
                            <li key={bIdx} className="leading-relaxed">
                              {bullet}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </section>
              )}
            </main>
          </div>
        </div>
      )}
    </div>
  );
}