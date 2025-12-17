import React, { useEffect, useState } from "react";

const Tasks = () => {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const todoString = localStorage.getItem("todos");
    if (todoString) {
setTasks(JSON.parse(todoString));
    }
  }, []); 
  return (
    <div className="bg-blue-200 min-h-screen flex flex-col items-center p-4 sm:p-6">
      <h1 className="text-2xl sm:text-3xl font-bold text-blue-900 mb-6">
        📋 My Tasks
      </h1>

      <div className="w-full max-w-3xl bg-blue-100 p-4 sm:p-6 rounded-xl shadow-lg">
        {tasks.length === 0 ? (
          <div className="text-center text-gray-700 font-medium">
            No tasks available
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {tasks.map((task) => (
              <div
                key={task.id}
                className="bg-white rounded-xl shadow-md p-4 flex flex-col justify-between border border-blue-300 hover:shadow-lg transition-all duration-200"
              >
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={task.isCompleted}
                    readOnly
                    className="w-4 h-4 accent-blue-600"
                  />
                  <span
                    className={`text-gray-800 font-medium ${
                      task.isCompleted ? "line-through text-gray-500" : ""
                    }`}
                  >
                    {task.todo}
                  </span>
                </div>

                <div className="flex justify-end gap-2 mt-3">
                  <button className="bg-blue-500 hover:bg-blue-700 text-white font-semibold px-3 py-1 rounded-md text-sm flex items-center gap-1">
                    ✏️ Edit
                  </button>
                  <button className="bg-red-500 hover:bg-red-700 text-white font-semibold px-3 py-1 rounded-md text-sm flex items-center gap-1">
                    🗑️ Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Tasks;
