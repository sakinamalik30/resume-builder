import React, { useState } from "react";

export default function ResumeEditor({ initialData, onSave, onReset }) {
  const [formData, setFormData] = useState(initialData);
  const [newSkill, setNewSkill] = useState("");

  // Controls which accordion sections are expanded
  const [openSections, setOpenSections] = useState({
    profile: true,
    contact: false,
    summary: false,
    keyAchievements: false,
    skills: false,
    experience: false,
    projects: false,
    education: false,
  });

  const toggleSection = (key) => {
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  // Rename any section heading
  const handleSectionTitleChange = (key, value) => {
    setFormData((prev) => ({
      ...prev,
      sectionTitles: { ...prev.sectionTitles, [key]: value },
    }));
  };

  // Profile fields
  const handleProfileChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      profile: { ...prev.profile, [field]: value },
    }));
  };

  // Local image upload for avatar
  const handleAvatarUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      handleProfileChange("avatarUrl", reader.result);
    };
    reader.readAsDataURL(file);
  };

  // Extra Contact Items (LinkedIn, Website, etc.)
  const addExtraContact = () => {
    setFormData((prev) => ({
      ...prev,
      extraContacts: [...(prev.extraContacts || []), { icon: "🔗", label: "", value: "" }],
    }));
  };

  const updateExtraContact = (index, field, value) => {
    const updated = [...(formData.extraContacts || [])];
    updated[index] = { ...updated[index], [field]: value };
    setFormData((prev) => ({ ...prev, extraContacts: updated }));
  };

  const removeExtraContact = (index) => {
    setFormData((prev) => ({
      ...prev,
      extraContacts: prev.extraContacts.filter((_, i) => i !== index),
    }));
  };

  // Key Achievements
  const addAchievement = () => {
    setFormData((prev) => ({
      ...prev,
      keyAchievements: [...prev.keyAchievements, { title: "", detail: "" }],
    }));
  };

  const updateAchievement = (index, field, value) => {
    const updated = [...formData.keyAchievements];
    updated[index] = { ...updated[index], [field]: value };
    setFormData((prev) => ({ ...prev, keyAchievements: updated }));
  };

  const removeAchievement = (index) => {
    setFormData((prev) => ({
      ...prev,
      keyAchievements: prev.keyAchievements.filter((_, i) => i !== index),
    }));
  };

  // Skills
  const handleAddSkill = (e) => {
    e.preventDefault();
    if (!newSkill.trim()) return;
    setFormData((prev) => ({
      ...prev,
      skills: [...prev.skills, newSkill.trim()],
    }));
    setNewSkill("");
  };

  const removeSkill = (index) => {
    setFormData((prev) => ({
      ...prev,
      skills: prev.skills.filter((_, i) => i !== index),
    }));
  };

  // Experience & Bullets
  const addExperience = () => {
    setFormData((prev) => ({
      ...prev,
      experience: [
        ...prev.experience,
        { role: "", company: "", period: "", subtitle: "", bullets: [""] },
      ],
    }));
  };

  const updateExperience = (index, field, value) => {
    const updated = [...formData.experience];
    updated[index] = { ...updated[index], [field]: value };
    setFormData((prev) => ({ ...prev, experience: updated }));
  };

  const removeExperience = (index) => {
    setFormData((prev) => ({
      ...prev,
      experience: prev.experience.filter((_, i) => i !== index),
    }));
  };

  const addExpBullet = (expIndex) => {
    const updated = [...formData.experience];
    updated[expIndex].bullets.push("");
    setFormData((prev) => ({ ...prev, experience: updated }));
  };

  const updateExpBullet = (expIndex, bulletIndex, value) => {
    const updated = [...formData.experience];
    updated[expIndex].bullets[bulletIndex] = value;
    setFormData((prev) => ({ ...prev, experience: updated }));
  };

  const removeExpBullet = (expIndex, bulletIndex) => {
    const updated = [...formData.experience];
    updated[expIndex].bullets = updated[expIndex].bullets.filter((_, i) => i !== bulletIndex);
    setFormData((prev) => ({ ...prev, experience: updated }));
  };

  // Projects & Bullets
  const addProject = () => {
    setFormData((prev) => ({
      ...prev,
      projects: [...prev.projects, { title: "", period: "", bullets: [""] }],
    }));
  };

  const updateProject = (index, field, value) => {
    const updated = [...formData.projects];
    updated[index] = { ...updated[index], [field]: value };
    setFormData((prev) => ({ ...prev, projects: updated }));
  };

  const removeProject = (index) => {
    setFormData((prev) => ({
      ...prev,
      projects: prev.projects.filter((_, i) => i !== index),
    }));
  };

  const addProjectBullet = (projIndex) => {
    const updated = [...formData.projects];
    updated[projIndex].bullets.push("");
    setFormData((prev) => ({ ...prev, projects: updated }));
  };

  const updateProjectBullet = (projIndex, bulletIndex, value) => {
    const updated = [...formData.projects];
    updated[projIndex].bullets[bulletIndex] = value;
    setFormData((prev) => ({ ...prev, projects: updated }));
  };

  const removeProjectBullet = (projIndex, bulletIndex) => {
    const updated = [...formData.projects];
    updated[projIndex].bullets = updated[projIndex].bullets.filter((_, i) => i !== bulletIndex);
    setFormData((prev) => ({ ...prev, projects: updated }));
  };

  // Education
  const addEducation = () => {
    setFormData((prev) => ({
      ...prev,
      education: [
        ...prev.education,
        { degree: "", institution: "", period: "", details: "" },
      ],
    }));
  };

  const updateEducation = (index, field, value) => {
    const updated = [...formData.education];
    updated[index] = { ...updated[index], [field]: value };
    setFormData((prev) => ({ ...prev, education: updated }));
  };

  const removeEducation = (index) => {
    setFormData((prev) => ({
      ...prev,
      education: prev.education.filter((_, i) => i !== index),
    }));
  };

  const inputClass =
    "w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-indigo-500 transition-colors";
  const labelClass = "block text-xs font-medium text-slate-400 mb-1";

  // Reusable Accordion Wrapper with Editable Section Title
  const SectionCard = ({ sectionKey, defaultLabel, titleKey, children }) => {
    const isOpen = openSections[sectionKey];
    return (
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-lg">
        <div
          onClick={() => toggleSection(sectionKey)}
          className="flex items-center justify-between px-6 py-4 bg-slate-900/90 hover:bg-slate-800/60 cursor-pointer select-none transition-colors"
        >
          <div className="flex items-center gap-3 flex-1" onClick={(e) => titleKey && e.stopPropagation()}>
            <span className="w-2.5 h-2.5 rounded-full bg-indigo-500"></span>
            {titleKey ? (
              <div className="flex items-center gap-2 flex-1 max-w-md">
                <input
                  type="text"
                  value={formData.sectionTitles[titleKey]}
                  onChange={(e) => handleSectionTitleChange(titleKey, e.target.value)}
                  className="bg-slate-950/80 border border-slate-700/80 rounded-md px-2.5 py-1 text-sm font-bold text-white focus:outline-none focus:border-indigo-400 w-full"
                  title="Rename this section heading"
                />
                <span className="text-[11px] text-slate-500 whitespace-nowrap">(Editable Title)</span>
              </div>
            ) : (
              <h3 className="text-base font-bold text-white">{defaultLabel}</h3>
            )}
          </div>

          <button
            type="button"
            className="text-xs font-semibold text-indigo-400 flex items-center gap-1 ml-4"
          >
            {isOpen ? "Collapse ▲" : "Expand ▼"}
          </button>
        </div>

        {isOpen && <div className="p-6 border-t border-slate-800 space-y-5">{children}</div>}
      </div>
    );
  };

  return (
    <div className="max-w-4xl mx-auto space-y-5 pb-16">
      {/* Expand / Collapse All Helper Bar */}
      <div className="flex flex-wrap justify-between items-center gap-3 bg-slate-900/70 border border-slate-800 px-5 py-3 rounded-xl">
        <p className="text-xs text-slate-400">
          Click any section to expand/collapse. You can also rename section headings directly in their header boxes.
        </p>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() =>
              setOpenSections({
                profile: true,
                contact: true,
                summary: true,
                keyAchievements: true,
                skills: true,
                experience: true,
                projects: true,
                education: true,
              })
            }
            className="text-xs px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200"
          >
            Expand All
          </button>
          <button
            type="button"
            onClick={() =>
              setOpenSections({
                profile: false,
                contact: false,
                summary: false,
                keyAchievements: false,
                skills: false,
                experience: false,
                projects: false,
                education: false,
              })
            }
            className="text-xs px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200"
          >
            Collapse All
          </button>
        </div>
      </div>

      {/* 1. Name, Headline Title & Avatar */}
      <SectionCard sectionKey="profile" defaultLabel="Header & Job Title">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>Full Name</label>
            <input
              type="text"
              value={formData.profile.name}
              onChange={(e) => handleProfileChange("name", e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Professional Title / Headline</label>
            <input
              type="text"
              value={formData.profile.title}
              onChange={(e) => handleProfileChange("title", e.target.value)}
              className={inputClass}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
          <div>
            <label className={labelClass}>Profile Image URL</label>
            <input
              type="text"
              value={formData.profile.avatarUrl}
              onChange={(e) => handleProfileChange("avatarUrl", e.target.value)}
              className={inputClass}
              placeholder="/zainabprofile.jpeg or https://..."
            />
          </div>
          <div>
            <label className={labelClass}>Or Upload New Photo</label>
            <input
              type="file"
              accept="image/*"
              onChange={handleAvatarUpload}
              className="block w-full text-xs text-slate-400 file:mr-3 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-indigo-600 file:text-white hover:file:bg-indigo-500 cursor-pointer"
            />
          </div>
        </div>
      </SectionCard>

      {/* 2. Contact Info */}
      <SectionCard sectionKey="contact" titleKey="contact">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className={labelClass}>Email Address</label>
            <input
              type="email"
              value={formData.profile.email}
              onChange={(e) => handleProfileChange("email", e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Phone Number</label>
            <input
              type="text"
              value={formData.profile.phone}
              onChange={(e) => handleProfileChange("phone", e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Location / Address</label>
            <input
              type="text"
              value={formData.profile.location}
              onChange={(e) => handleProfileChange("location", e.target.value)}
              className={inputClass}
            />
          </div>
        </div>

        {/* Dynamic Extra Contact Fields */}
        <div className="space-y-3 pt-2">
          <div className="flex justify-between items-center">
            <span className="text-xs font-semibold text-slate-300">Additional Links / Contact Info</span>
            <button
              type="button"
              onClick={addExtraContact}
              className="text-xs px-3 py-1.5 rounded-lg bg-indigo-600/20 text-indigo-300 border border-indigo-500/40 hover:bg-indigo-600/30"
            >
              + Add Contact Field
            </button>
          </div>
          {(formData.extraContacts || []).map((item, idx) => (
            <div key={idx} className="flex gap-2 items-center">
              <input
                type="text"
                value={item.icon}
                onChange={(e) => updateExtraContact(idx, "icon", e.target.value)}
                className="w-14 bg-slate-950 border border-slate-800 rounded-lg px-2 py-2 text-center text-sm"
                placeholder="🔗"
              />
              <input
                type="text"
                value={item.value}
                onChange={(e) => updateExtraContact(idx, "value", e.target.value)}
                className={inputClass}
                placeholder="e.g., linkedin.com/in/username"
              />
              <button
                type="button"
                onClick={() => removeExtraContact(idx)}
                className="text-xs px-3 py-2 rounded-lg bg-rose-950/60 text-rose-400 border border-rose-800/50 hover:bg-rose-900/60"
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      </SectionCard>

      {/* 3. Summary */}
      <SectionCard sectionKey="summary" titleKey="summary">
        <div>
          <label className={labelClass}>Professional Summary</label>
          <textarea
            rows={4}
            value={formData.profile.summary}
            onChange={(e) => handleProfileChange("summary", e.target.value)}
            className={inputClass}
          />
        </div>
      </SectionCard>

      {/* 4. Key Achievements */}
      <SectionCard sectionKey="keyAchievements" titleKey="keyAchievements">
        <div className="space-y-4">
          {formData.keyAchievements.map((ach, idx) => (
            <div key={idx} className="p-4 bg-slate-950/80 border border-slate-800 rounded-xl space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-indigo-400">Achievement #{idx + 1}</span>
                <button
                  type="button"
                  onClick={() => removeAchievement(idx)}
                  className="text-xs text-rose-400 hover:text-rose-300"
                >
                  Delete
                </button>
              </div>
              <input
                type="text"
                value={ach.title}
                onChange={(e) => updateAchievement(idx, "title", e.target.value)}
                className={inputClass}
                placeholder="Achievement Title"
              />
              <textarea
                rows={2}
                value={ach.detail}
                onChange={(e) => updateAchievement(idx, "detail", e.target.value)}
                className={inputClass}
                placeholder="Achievement Description"
              />
            </div>
          ))}
          <button
            type="button"
            onClick={addAchievement}
            className="w-full py-2.5 rounded-xl border border-dashed border-indigo-500/50 text-xs font-semibold text-indigo-300 hover:bg-indigo-950/30"
          >
            + Add Key Achievement
          </button>
        </div>
      </SectionCard>

      {/* 5. Skills */}
      <SectionCard sectionKey="skills" titleKey="skills">
        <div className="flex flex-wrap gap-2">
          {formData.skills.map((skill, idx) => (
            <span
              key={idx}
              className="inline-flex items-center gap-2 bg-slate-950 border border-slate-700 text-indigo-300 text-xs px-3 py-1.5 rounded-lg"
            >
              {skill}
              <button
                type="button"
                onClick={() => removeSkill(idx)}
                className="text-slate-400 hover:text-rose-400 font-bold"
              >
                ×
              </button>
            </span>
          ))}
        </div>
        <div className="flex gap-2 pt-2">
          <input
            type="text"
            value={newSkill}
            onChange={(e) => setNewSkill(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleAddSkill(e)}
            className={inputClass}
            placeholder="Type a skill and click Add..."
          />
          <button
            type="button"
            onClick={handleAddSkill}
            className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold whitespace-nowrap"
          >
            + Add Skill
          </button>
        </div>
      </SectionCard>

      {/* 6. Experience */}
      <SectionCard sectionKey="experience" titleKey="experience">
        <div className="space-y-5">
          {formData.experience.map((exp, expIdx) => (
            <div key={expIdx} className="p-4 bg-slate-950/80 border border-slate-800 rounded-xl space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-indigo-400">Role #{expIdx + 1}</span>
                <button
                  type="button"
                  onClick={() => removeExperience(expIdx)}
                  className="text-xs text-rose-400 hover:text-rose-300"
                >
                  Delete Role
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className={labelClass}>Job Role / Position</label>
                  <input
                    type="text"
                    value={exp.role}
                    onChange={(e) => updateExperience(expIdx, "role", e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Company Name</label>
                  <input
                    type="text"
                    value={exp.company}
                    onChange={(e) => updateExperience(expIdx, "company", e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Period & Location</label>
                  <input
                    type="text"
                    value={exp.period}
                    onChange={(e) => updateExperience(expIdx, "period", e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Company / Role Subtitle (Optional)</label>
                  <input
                    type="text"
                    value={exp.subtitle || ""}
                    onChange={(e) => updateExperience(expIdx, "subtitle", e.target.value)}
                    className={inputClass}
                  />
                </div>
              </div>

              {/* Bullet Points */}
              <div className="space-y-2 pt-2">
                <label className={labelClass}>Responsibilities & Bullet Points</label>
                {exp.bullets.map((bullet, bIdx) => (
                  <div key={bIdx} className="flex gap-2 items-start">
                    <textarea
                      rows={2}
                      value={bullet}
                      onChange={(e) => updateExpBullet(expIdx, bIdx, e.target.value)}
                      className={inputClass}
                    />
                    <button
                      type="button"
                      onClick={() => removeExpBullet(expIdx, bIdx)}
                      className="text-xs px-2.5 py-2 rounded-lg bg-rose-950/60 text-rose-400 hover:bg-rose-900/60"
                    >
                      ×
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => addExpBullet(expIdx)}
                  className="text-xs text-indigo-400 hover:text-indigo-300 font-medium"
                >
                  + Add Bullet Point
                </button>
              </div>
            </div>
          ))}
          <button
            type="button"
            onClick={addExperience}
            className="w-full py-2.5 rounded-xl border border-dashed border-indigo-500/50 text-xs font-semibold text-indigo-300 hover:bg-indigo-950/30"
          >
            + Add Experience Entry
          </button>
        </div>
      </SectionCard>

      {/* 7. Projects */}
      <SectionCard sectionKey="projects" titleKey="projects">
        <div className="space-y-5">
          {formData.projects.map((proj, pIdx) => (
            <div key={pIdx} className="p-4 bg-slate-950/80 border border-slate-800 rounded-xl space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-indigo-400">Project #{pIdx + 1}</span>
                <button
                  type="button"
                  onClick={() => removeProject(pIdx)}
                  className="text-xs text-rose-400 hover:text-rose-300"
                >
                  Delete Project
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div className="md:col-span-2">
                  <label className={labelClass}>Project Title</label>
                  <input
                    type="text"
                    value={proj.title}
                    onChange={(e) => updateProject(pIdx, "title", e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Timeframe / Year</label>
                  <input
                    type="text"
                    value={proj.period}
                    onChange={(e) => updateProject(pIdx, "period", e.target.value)}
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="space-y-2 pt-1">
                <label className={labelClass}>Project Highlights</label>
                {proj.bullets.map((bullet, bIdx) => (
                  <div key={bIdx} className="flex gap-2 items-start">
                    <textarea
                      rows={2}
                      value={bullet}
                      onChange={(e) => updateProjectBullet(pIdx, bIdx, e.target.value)}
                      className={inputClass}
                    />
                    <button
                      type="button"
                      onClick={() => removeProjectBullet(pIdx, bIdx)}
                      className="text-xs px-2.5 py-2 rounded-lg bg-rose-950/60 text-rose-400 hover:bg-rose-900/60"
                    >
                      ×
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => addProjectBullet(pIdx)}
                  className="text-xs text-indigo-400 hover:text-indigo-300 font-medium"
                >
                  + Add Highlight Bullet
                </button>
              </div>
            </div>
          ))}
          <button
            type="button"
            onClick={addProject}
            className="w-full py-2.5 rounded-xl border border-dashed border-indigo-500/50 text-xs font-semibold text-indigo-300 hover:bg-indigo-950/30"
          >
            + Add Project
          </button>
        </div>
      </SectionCard>

      {/* 8. Education */}
      <SectionCard sectionKey="education" titleKey="education">
        <div className="space-y-4">
          {formData.education.map((edu, idx) => (
            <div key={idx} className="p-4 bg-slate-950/80 border border-slate-800 rounded-xl space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-indigo-400">Education #{idx + 1}</span>
                <button
                  type="button"
                  onClick={() => removeEducation(idx)}
                  className="text-xs text-rose-400 hover:text-rose-300"
                >
                  Delete
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className={labelClass}>Degree / Certificate</label>
                  <input
                    type="text"
                    value={edu.degree}
                    onChange={(e) => updateEducation(idx, "degree", e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Institution / School</label>
                  <input
                    type="text"
                    value={edu.institution}
                    onChange={(e) => updateEducation(idx, "institution", e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Period / Location</label>
                  <input
                    type="text"
                    value={edu.period}
                    onChange={(e) => updateEducation(idx, "period", e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Additional Details / Major</label>
                  <input
                    type="text"
                    value={edu.details || ""}
                    onChange={(e) => updateEducation(idx, "details", e.target.value)}
                    className={inputClass}
                  />
                </div>
              </div>
            </div>
          ))}
          <button
            type="button"
            onClick={addEducation}
            className="w-full py-2.5 rounded-xl border border-dashed border-indigo-500/50 text-xs font-semibold text-indigo-300 hover:bg-indigo-950/30"
          >
            + Add Education Entry
          </button>
        </div>
      </SectionCard>

      {/* Bottom Save Action Bar */}
      <div className="sticky bottom-4 z-20 flex justify-between items-center bg-slate-900/95 backdrop-blur-md border border-indigo-500/40 p-4 rounded-2xl shadow-2xl">
        <button
          type="button"
          onClick={onReset}
          className="text-xs font-medium text-slate-400 hover:text-rose-400 transition-colors"
        >
          Reset to Default Data
        </button>

        <button
          type="button"
          onClick={() => onSave(formData)}
          className="relative group overflow-hidden rounded-xl p-[2px] focus:outline-none"
        >
          <span className="absolute inset-0 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-xl blur-sm"></span>
          <span className="relative flex items-center gap-2 bg-slate-950 hover:bg-slate-900 text-white font-semibold text-sm px-6 py-2.5 rounded-xl transition-all">
            Save & Go to Preview →
          </span>
        </button>
      </div>
    </div>
  );
}