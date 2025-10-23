import React, { useReducer, useEffect } from 'react';

const initial = { name: '', description: '' };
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

export default function ProjectForm({ onCancel, onSave, initialData }) {
  const [state, dispatch] = useReducer(reducer, initial);
  const [errors, setErrors] = React.useState({});

  useEffect(() => {
    if (initialData) dispatch({ type: 'init', payload: initialData });
  }, [initialData]);

  function validate() {
    const e = {};
    if (!state.name || state.name.trim().length < 3) e.name = 'Name must be at least 3 characters';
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
        <label className="block text-sm font-medium">Name</label>
        <input value={state.name} onChange={(e) => dispatch({ type: 'set', field: 'name', value: e.target.value })} className="mt-1 block w-full border rounded-md px-3 py-2" />
        {errors.name && <div className="text-xs text-red-500">{errors.name}</div>}
      </div>
      <div>
        <label className="block text-sm font-medium">Description</label>
        <textarea value={state.description} onChange={(e) => dispatch({ type: 'set', field: 'description', value: e.target.value })} className="mt-1 block w-full border rounded-md px-3 py-2" />
      </div>
      <div className="flex justify-end gap-2">
        <button type="button" onClick={onCancel} className="px-3 py-1 rounded-md bg-gray-200">Cancel</button>
        <button type="submit" className="px-3 py-1 rounded-md bg-indigo-600 text-white">Save</button>
      </div>
    </form>
  );
}
