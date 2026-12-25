import React, { useState, useEffect } from "react";
import FilterButtons from "./FilterButtons.jsx";
import Navbar from "./Navbar.jsx";
import Task from "./Task.jsx";
import "./App.css";

export default function App() {
  const [tasks, setTasks] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("tasks") || "[]");
    } catch (error) {
      console.error("Failed to load tasks:", error);
      return [];
    }
  });
  const [taskInput, setTaskInput] = useState("");
  const [filter, setFilter] = useState("All");

  useEffect(
    () => localStorage.setItem("tasks", JSON.stringify(tasks)),
    [tasks],
  );

  function handleSubmit(event) {
    event.preventDefault();

    if (taskInput.trim() === "") return;

    const newTask = {
      id: Date.now(),
      title: taskInput,
      completed: false,
    };

    setTasks([...tasks, newTask]);
    setTaskInput("");
  }

  function handleComplete(id) {
    setTasks(
      tasks.map((task) => {
        if (id === task.id) {
          return { ...task, completed: task.completed ? false : true };
        } else {
          return task;
        }
      }),
    );
  }

  function handleDelete(id) {
    setTasks(tasks.filter((task) => task.id !== id));
  }

  const filteredTasks = tasks.filter(
    (task) =>
      filter === "All" ||
      (filter === "Completed" && task.completed === true) ||
      (filter === "Pending" && task.completed === false),
  );

  return (
    <div className="app-container">
      <Navbar />
      <p className="task-count">Total tasks: {tasks.length}</p>

      <h2>Todo List</h2>

      <form onSubmit={handleSubmit} className="task-form">
        <input
          type="text"
          placeholder="Enter todo"
          value={taskInput}
          onChange={(e) => setTaskInput(e.target.value)}
        />
        <button type="submit">Add</button>
      </form>

      <FilterButtons setFilter={setFilter} />

      <ul className="task-list">
        {filteredTasks.map((task) => (
          <Task
            key={task.id}
            title={task.title}
            completed={task.completed}
            handleComplete={() => handleComplete(task.id)}
            handleDelete={() => handleDelete(task.id)}
          />
        ))}
      </ul>
    </div>
  );
}
