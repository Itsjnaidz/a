import { useState } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

function ActivityItem({ activity, onToggle }) {
  return (
    <li>
      {activity.title} - {activity.completed ? "Done" : "Pending"}{" "}
      <button onClick={() => onToggle(activity.id)}>Toggle</button>
    </li>
  );
}

function ActivityManager() {
  const [activities, setActivities] = useState([
    { id: 1, title: "Study React", completed: false },
    { id: 2, title: "Submit lab", completed: false },
  ]);
  const [text, setText] = useState("");

  const toggle = (id) =>
    setActivities(
      activities.map((a) =>
        a.id === id ? { ...a, completed: !a.completed } : a
      )
    );

  const add = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    setActivities([
      ...activities,
      { id: Date.now(), title: text.trim(), completed: false },
    ]);
    setText("");
  };

  return (
    <div>
      <h1>Activity Manager</h1>
      <form onSubmit={add}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="New activity"
        />
        <button type="submit">Add</button>
      </form>
      <ul>
        {activities.map((a) => (
          <ActivityItem key={a.id} activity={a} onToggle={toggle} />
        ))}
      </ul>
      {activities.length > 0 && activities.every((a) => a.completed) && (
        <p>All tasks finished!</p>
      )}
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link> | <Link to="/activities">Activities</Link>
      </nav>
      <Routes>
        <Route path="/" element={<h1>Home</h1>} />
        <Route path="/activities" element={<ActivityManager />} />
      </Routes>
    </BrowserRouter>
  );
}
