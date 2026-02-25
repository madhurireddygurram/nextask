import axios from "axios";

function TaskList({ tasks, fetchTasks }) {

  const toggleComplete = async (id, completed) => {
    await axios.put(`http://localhost:5000/api/tasks/${id}`, {
      completed: !completed,
    });

    fetchTasks();
  };

  const deleteTask = async (id) => {
    await axios.delete(`http://localhost:5000/api/tasks/${id}`);
    fetchTasks();
  };

  return (
    <div className="mt-8 bg-white p-6 rounded-xl shadow-lg">
      <h2 className="text-xl font-bold text-indigo-600 mb-4">
        Task List
      </h2>

      {tasks.length === 0 ? (
        <p className="text-gray-500">No tasks yet.</p>
      ) : (
        <div className="space-y-4">
          {tasks.map((task) => (
            <div
              key={task._id}
              className="flex justify-between items-center p-4 border rounded-lg hover:shadow-md transition"
            >
              <div>
                <h3
                  className={`font-semibold text-lg ${
                    task.completed
                      ? "line-through text-gray-400"
                      : "text-gray-800"
                  }`}
                >
                  {task.title}
                </h3>

                {task.description && (
                  <p className="text-sm text-gray-500">
                    {task.description}
                  </p>
                )}

                {task.deadline && (
                  <p className="text-xs text-gray-400">
                    Deadline:{" "}
                    {new Date(task.deadline).toLocaleDateString()}
                  </p>
                )}
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() =>
                    toggleComplete(task._id, task.completed)
                  }
                  className="bg-green-500 text-white px-3 py-1 rounded-lg hover:bg-green-600 transition"
                >
                  {task.completed ? "Undo" : "Complete"}
                </button>

                <button
                  onClick={() => deleteTask(task._id)}
                  className="bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600 transition"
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