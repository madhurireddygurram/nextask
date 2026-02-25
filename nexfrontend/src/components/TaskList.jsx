import { useEffect, useState } from "react";

function TaskList() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/tasks")
      .then((res) => res.json())
      .then((data) => setTasks(data));
  }, []);

  const deleteTask = async (id) => {
    await fetch(`http://localhost:5000/api/tasks/${id}`, {
      method: "DELETE",
    });

    setTasks(tasks.filter((task) => task._id !== id));
  };

  const toggleComplete = (id) => {
    setTasks(
      tasks.map((task) =>
        task._id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  return (
    <div className="bg-white p-8 rounded-2xl shadow-lg border border-blue-100">
      <h2 className="text-2xl font-semibold text-[#1e40af] mb-6">
        Task List
      </h2>

      {tasks.length === 0 ? (
        <p className="text-gray-400 text-center py-6">
          No tasks yet
        </p>
      ) : (
        <div className="space-y-6">
          {tasks.map((task) => (
            <div
              key={task._id}
              className="flex justify-between items-start p-6 bg-[#f9fbff] rounded-xl shadow-sm border border-blue-100 hover:shadow-md transition"
            >
              <div>
                <h3
                  className={`text-lg font-semibold ${
                    task.completed
                      ? "line-through text-gray-400"
                      : "text-gray-800"
                  }`}
                >
                  {task.title}
                </h3>

                <p className="text-sm text-gray-600 mt-2">
                  {task.description}
                </p>

                <p className="text-xs text-blue-500 mt-3">
                  📅 Deadline:{" "}
                  {new Date(task.deadline).toLocaleDateString()}
                </p>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => toggleComplete(task._id)}
                  className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg text-sm transition"
                >
                  {task.completed ? "Undo" : "Complete"}
                </button>

                <button
                  onClick={() => deleteTask(task._id)}
                  className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm transition"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default TaskList;