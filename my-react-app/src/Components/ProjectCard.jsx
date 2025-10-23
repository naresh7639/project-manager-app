import React from 'react';

function ProgressBar({ value }) {
  return (
    <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden mt-2">
      <div className="h-2 bg-indigo-500" style={{ width: `${value}%` }} />
    </div>
  );
}

export default function ProjectCard({ project, progress, onOpen }) {
  const initials = project.name.split(' ').map(s=>s[0]).slice(0,2).join('').toUpperCase();
  const avatarClass = ['g1','g2','g3','g4','g5'][project.id.charCodeAt( project.id.length -1 ) % 5];
  return (
    <div className={`p-4 rounded-lg shadow-sm border project-card ${progress >= 75 ? 'priority-high' : progress >= 40 ? 'priority-medium' : 'priority-low'}`}>
      <div className="meta-row">
        <div style={{display:'flex',alignItems:'center',gap:12}}>
          <div className={`avatar ${avatarClass}`}>{initials}</div>
          <div>
            <h4 className="font-semibold">{project.name}</h4>
            <div className="text-sm muted">{project.description}</div>
          </div>
        </div>
        <div style={{textAlign:'right'}}>
          <div className="text-sm muted">{progress}%</div>
          <div className="progress-bar" style={{width:120, marginTop:8}}><span style={{width:progress + '%'}} /></div>
        </div>
      </div>
      <div style={{marginTop:12, display:'flex', justifyContent:'flex-end'}}>
        <button className="text-indigo-600" onClick={() => onOpen && onOpen(project.id)}>Open</button>
      </div>
    </div>
  );
}
