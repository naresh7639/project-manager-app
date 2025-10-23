import React from 'react';

export default function Sidebar({ projects, onSelectProject, selectedId }) {
  return (
    <aside className="w-64 bg-white border-r p-4 hidden md:block sidebar">
      <h4 className="text-sm font-semibold mb-3">Projects</h4>
      <ul className="space-y-2">
        {projects.map((p) => {
          const dotColor = ['#f97316','#6366f1','#06b6d4','#fb7185','#34d399'][p.id.charCodeAt(p.id.length-1) % 5];
          return (
          <li key={p.id}>
            <button
              className={`w-full text-left px-3 py-2 rounded-md hover:bg-indigo-50 ${selectedId === p.id ? 'bg-indigo-100 font-semibold' : ''}`}
              onClick={() => onSelectProject(p.id)}
            >
              <span className="project-dot" style={{background:dotColor}} />
              {p.name}
            </button>
          </li>
        )})}
      </ul>
    </aside>
  );
}
