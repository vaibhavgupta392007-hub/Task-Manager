import React, { useState } from "react";
import Navbar from "./Navbar.jsx";
import Task from "./Task.jsx";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [taskInput, setTaskInput] = useState("");
  const [filter, setFilter] = useState("All");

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
    <>
      <Navbar />
      <p>Total tasks: {tasks.length}</p>

      <h2>Todo List</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter todo"
          value={taskInput}
          onChange={(e) => setTaskInput(e.target.value)}
        />
        <button type="submit">Add</button>
      </form>

      <button onClick={() => setFilter("All")}>All</button>
      <button onClick={() => setFilter("Completed")}>Completed</button>
      <button onClick={() => setFilter("Pending")}>Pending</button>

      <ul>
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
    </>
  );
}
