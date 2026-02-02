import { useState } from 'react';
import './App.css';
function App() {
  const [inputValue, setInputValue] = useState("");
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    if (inputValue.trim() !== "") {
      setTasks([...tasks, inputValue]);
      setInputValue("");
    }
  };

  const deleteTask = (indexToRemove) => {
    setTasks(tasks.filter((_, index) => index !== indexToRemove));
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") addTask();
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-500 to-purple-600 p-4">
      <div className="backdrop-blur-md bg-white/90 shadow-2xl rounded-2xl w-full max-w-md p-8">

        <h1 className="text-3xl font-extrabold text-center text-gray-800 mb-6">
          📝 My Todo List
        </h1>

        {/* Input */}
        <div className="flex gap-2 mb-6">
          <p>Exercise Name</p>
          <input
            type="text"
            className="flex-1 px-4 py-2 rounded-xl border border-gray-300 focus:ring-2 focus:ring-purple-500 focus:outline-none"
            placeholder="What do you need to do?"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <button
            onClick={addTask}
            className="bg-purple-600 text-white px-5 py-2 rounded-xl hover:bg-purple-700 transition-all active:scale-95"
          >
            ➕
          </button>
        </div>

        {/* Task List */}
        <ul className="space-y-3">
          {tasks.map((task, index) => (
            <li
              key={index}
              className="flex justify-between items-center bg-white p-3 rounded-xl shadow-sm hover:shadow-md transition"
            >
              <span className="text-gray-700 font-medium">{task}</span>
              <button
                onClick={() => deleteTask(index)}
                className="text-red-500 hover:text-red-700 transition font-semibold"
              >
                ❌
              </button>
            </li>
          ))}
        </ul>

        {/* Footer */}
        <div className="mt-6 text-center">
          <span className="inline-block bg-purple-100 text-purple-700 px-4 py-1 rounded-full text-sm font-medium">
            {tasks.length === 0
              ? "✨ No tasks yet"
              : `📌 ${tasks.length} pending task${tasks.length > 1 ? "s" : ""}`}
          </span>
        </div>
      </div>
    </div>
  );
}

export default App;
