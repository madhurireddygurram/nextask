function Summary({ tasks }) {

  const total = tasks.length;
  const completed = tasks.filter(task => task.completed).length;
  const pending = total - completed;

  const progress = total === 0
    ? 0
    : Math.round((completed / total) * 100);

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg">
      <h2 className="text-xl font-bold text-indigo-600 mb-4">
        Task Summary
      </h2>

      <div className="space-y-2 mb-6">
        <p className="flex justify-between">
          <span>Total Tasks</span>
          <span className="font-bold">{total}</span>
        </p>

        <p className="flex justify-between">
          <span>Completed</span>
          <span className="font-bold text-green-600">{completed}</span>
        </p>

        <p className="flex justify-between">
          <span>Pending</span>
          <span className="font-bold text-red-500">{pending}</span>
        </p>
      </div>

      <div>
        <div className="flex justify-between mb-2">
          <span>Progress</span>
          <span>{progress}%</span>
        </div>

        <div className="w-full bg-gray-200 rounded-full h-4">
          <div
            className="bg-indigo-600 h-4 rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
}

export default Summary;