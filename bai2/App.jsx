import React, { useState } from "react";

function TaskItem({ text }) {
  return <li className="task-item">{text}</li>;
}

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");

  const addTask = () => {
    const v = input.trim();
    if (!v) return;
    setTasks(prev => [...prev, v]);
    setInput("");
  };

  const onKey = (e) => {
    if (e.key === "Enter") addTask();
  };

  return (
    <div className="exercise" style={{ padding: 24, fontFamily: 'Arial, sans-serif' }}>
      <h2>Bài 2: Danh sách công việc</h2>
      <p>Nhập công việc vào ô đầu vào và nhấn nút "Thêm". Danh sách công việc hiển thị bên dưới. Mỗi công việc là một thành phần nhận dữ liệu từ props.</p>

      <div className="todo-input">
        <input
          placeholder="Nhập công việc"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={onKey}
        />
        <button onClick={addTask}>Thêm</button>
      </div>

      <ul className="task-list">
        {tasks.map((t, i) => (
          <TaskItem key={i} text={t} />
        ))}
      </ul>
    </div>
  );
}
