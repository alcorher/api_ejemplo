"use client";
import { useEffect, useState } from "react";

export default function Tasks() {
  const [tareas, setTareas] = useState([]);
  const [newTask, setNewTask] = useState("");

  async function traeTareas() {
    fetch("/api/task").then((response) =>
      response.json().then((data) => setTareas(data)),
    );
  }

  useEffect(() => {
    traeTareas();
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      await fetch("/api/task", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ tarea: newTask }),
      });

      await traeTareas();
      setNewTask("");
    } catch (error) {
      console.log("Error al agregar tarea");
    }
  }

  async function toggleCompleted(id) {
    try {
      await fetch("/api/task", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id }),
      });

      await traeTareas();
    } catch (error) {
      console.log("Error al actualizar tarea");
    }
  }

  async function deleteTask(id, title) {
    const confirmDelete = window.confirm(`¿Estás seguro de eliminar la tarea "${title}"?`);
    
    if (!confirmDelete) return;

    try {
      await fetch("/api/task", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id }),
      });

      await traeTareas();
    } catch (error) {
      console.log("Error al eliminar tarea");
    }
  }

  return (
    <div className="p-8">
      <h1 className="text-5xl">Tareas</h1>
      <ul>
        {tareas.map((tarea) => (
          <li key={tarea.id} className="flex items-center gap-2 my-2">
            <span>
              {!tarea.completed ? tarea.title : <s>{tarea.title}</s>}
            </span>
            <button
              onClick={() => toggleCompleted(tarea.id)}
              className="bg-green-500 text-white px-2 py-1 rounded text-sm"
            >
              {tarea.completed ? "Desmarcar" : "Completar"}
            </button>
            <button
              onClick={() => deleteTask(tarea.id, tarea.title)}
              className="bg-red-500 text-white px-2 py-1 rounded text-sm"
            >
              Eliminar
            </button>
          </li>
        ))}
      </ul>

      <form onSubmit={handleSubmit} className="mt-4">
        <label>Nueva tarea:</label>
        <input
          className="border mx-2 p-1 rounded"
          type="text"
          name="tarea"
          value={newTask || ""}
          onChange={(e) => {
            setNewTask(e.target.value);
          }}
        />
        <button className="bg-blue-500 text-white p-1 rounded" type="submit">
          Agregar
        </button>
      </form>
    </div>
  );
}
