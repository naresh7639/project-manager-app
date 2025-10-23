import React from 'react';

export default function TaskCard({ task, onEdit, onDelete }) {
  return (
    <div className="task-card p-4 bg-white rounded-xl shadow-md border border-gray-200 hover:shadow-xl transition-transform transform hover:-translate-y-1">
  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
    <div>
      <h5 className="font-semibold text-gray-900 text-lg">{task.title}</h5>
      <p className="text-sm text-gray-500 mt-1">{task.assignedTo} • {task.priority}</p>
    </div>
    <div className="text-sm text-gray-600 mt-2 sm:mt-0">{task.dueDate}</div>
  </div>

  <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 my-own-Design">
    <span className={`text-xs font-medium px-3 py-1 rounded-full ${
      task.status === "To Do" ? "bg-yellow-50 text-yellow-700" :
      task.status === "In Progress" ? "bg-blue-50 text-blue-700" :
      "bg-green-50 text-green-700"
    }`}>
      {task.status}
    </span>

    <div className="flex gap-3 mt-2 sm:mt-0">
      <button
        className="text-sm text-indigo-600 font-medium hover:bg-indigo-50 px-2 py-1 rounded "
        onClick={() => onEdit(task)}
      >
        Edit
      </button>
      <button
        className="text-sm text-red-600 font-medium hover:bg-red-50 px-2 py-1 rounded"
        onClick={() => onDelete(task.id)}
      >
        Delete
      </button>
    </div>
  </div>
</div>


  );
}
