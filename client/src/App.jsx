import { useEffect, useState } from "react";

const API = import.meta.env.VITE_API_URL;

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const request = async (url, options) => {
    try {
      setError("");
      const res = await fetch(url, options);
      if (!res.ok) throw new Error("Request failed");
      return await res.json();
    } catch (err) {
      setError("Server se connect nahi ho pa raha. Thodi der baad try karo.");
      return null;
    }
  };

  const loadTasks = async () => {
    const data = await request(API);
    if (data) setTasks(data);
    setLoading(false);
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const addTask = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    await request(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title }),
    });
    setTitle("");
    loadTasks();
  };

  const toggleTask = async (id) => {
    await request(`${API}/${id}`, { method: "PATCH" });
    loadTasks();
  };

  const deleteTask = async (id) => {
    await request(`${API}/${id}`, { method: "DELETE" });
    loadTasks();
  };

  return (
    <div className="mx-auto mt-10 max-w-md p-4">
      <h1 className="mb-4 text-3xl font-bold">Task Manager</h1>

      {error && (
        <p className="mb-4 rounded bg-red-100 p-2 text-red-700">{error}</p>
      )}

      <form onSubmit={addTask} className="mb-4 flex gap-2">
        <input
          className="flex-1 rounded border p-2"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="New task"
        />
        <button className="rounded bg-blue-500 px-4 text-white">Add</button>
      </form>

      {loading ? (
        <p className="text-gray-500">Loading...</p>
      ) : tasks.length === 0 ? (
        <p className="text-gray-500">Koi task nahi hai. Ek add karo.</p>
      ) : (
        <ul className="space-y-2">
          {tasks.map((t) => (
            <li key={t._id} className="flex items-center justify-between rounded border p-2">
              <span
                onClick={() => toggleTask(t._id)}
                className={`cursor-pointer ${t.done ? "text-gray-400 line-through" : ""}`}
              >
                {t.title}
              </span>
              <button onClick={() => deleteTask(t._id)} className="text-red-500">
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}