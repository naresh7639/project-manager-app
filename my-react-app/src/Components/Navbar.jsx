import React from 'react';

export default function Navbar({ onSignOut }) {
  return (
    <header className="bg-white shadow-sm px-4 py-3 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div style={{display:'flex', alignItems:'center', gap:10}}>
          <div className="avatar g3" style={{width:40,height:40}}>PM</div>
          <div>
            <div className="text-lg font-semibold">Project Manager</div>
            <div className="text-sm muted">Manage projects & tasks</div>
          </div>
        </div>
      </div>
      <div>
        <button
          className="bg-red-500 text-white px-3 py-1 rounded-md hover:bg-red-600"
          onClick={onSignOut}
        >
          Sign out
        </button>
      </div>
    </header>
  );
}
