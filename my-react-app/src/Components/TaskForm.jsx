import React, { useReducer, useEffect } from 'react';

const initial = {
  title: '',
  projectId: '',
  assignedTo: '',
  status: 'To Do',
  priority: 'Medium',
  dueDate: '',
};

function reducer(state, action) {
  switch (action.type) {
    case 'set':
      return { ...state, [action.field]: action.value };
    case 'reset':
      return initial;
    case 'init':
      return { ...state, ...action.payload };
    default:
      return state;
  }
}

export default function TaskForm({ projects, onCancel, onSave, initialData }) {
  const [state, dispatch] = useReducer(reducer, initial);
  const [errors, setErrors] = React.useState({});

  useEffect(() => {
    if (initialData) dispatch({ type: 'init', payload: initialData });
  }, [initialData]);

  function validate() {
    const e = {};
    if (!state.title || state.title.trim().length < 3) e.title = 'Title must be at least 3 characters';
    if (!state.projectId) e.projectId = 'Select a project';
    if (!state.assignedTo) e.assignedTo = 'Assign to someone';
    return e;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const eobj = validate();
    setErrors(eobj);
    if (Object.keys(eobj).length === 0) {
      onSave(state);
      dispatch({ type: 'reset' });
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div>
        <label className="block text-sm font-medium">Title</label>
        <input value={state.title} onChange={(e) => dispatch({ type: 'set', field: 'title', value: e.target.value })} className="mt-1 block w-full border rounded-md px-3 py-2" />
        {errors.title && <div className="text-xs text-red-500">{errors.title}</div>}
      </div>

      <div>
        <label className="block text-sm font-medium">Project</label>
        <select value={state.projectId} onChange={(e) => dispatch({ type: 'set', field: 'projectId', value: e.target.value })} className="mt-1 block w-full border rounded-md px-3 py-2">
          <option value="">-- choose --</option>
          {projects.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
        </select>
        {errors.projectId && <div className="text-xs text-red-500">{errors.projectId}</div>}
      </div>

      <div>
        <label className="block text-sm font-medium">Assigned To</label>
        <input value={state.assignedTo} onChange={(e) => dispatch({ type: 'set', field: 'assignedTo', value: e.target.value })} className="mt-1 block w-full border rounded-md px-3 py-2" />
        {errors.assignedTo && <div className="text-xs text-red-500">{errors.assignedTo}</div>}
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-sm font-medium">Status</label>
          <select value={state.status} onChange={(e) => dispatch({ type: 'set', field: 'status', value: e.target.value })} className="mt-1 block w-full border rounded-md px-3 py-2">
            <option>To Do</option>
            <option>In Progress</option>
            <option>Done</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium">Priority</label>
          <select value={state.priority} onChange={(e) => dispatch({ type: 'set', field: 'priority', value: e.target.value })} className="mt-1 block w-full border rounded-md px-3 py-2">
            <option>High</option>
            <option>Medium</option>
            <option>Low</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium">Due date</label>
        <input type="date" value={state.dueDate} onChange={(e) => dispatch({ type: 'set', field: 'dueDate', value: e.target.value })} className="mt-1 block w-full border rounded-md px-3 py-2" />
      </div>

      <div className="flex justify-end gap-2">
        <button type="button" onClick={onCancel} className="px-3 py-1 rounded-md bg-gray-200">Cancel</button>
        <button type="submit" className="px-3 py-1 rounded-md bg-indigo-600 text-white">Save</button>
      </div>
    </form>
  );
}
