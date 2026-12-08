import React from 'react';
import ResumeTemplate from './components/ResumeTemplate';

export default function App() {
  return (
    <div className="bg-slate-200 min-h-screen">
      {/* Renders Sakina's default data embedded in the template */}
      <ResumeTemplate />
    </div>
  );
}