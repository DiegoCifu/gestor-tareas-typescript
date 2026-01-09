import { useState } from "react";
import type { Task } from "../types/index";

// Definimos qué funciones espera recibir este componente desde el padre
interface TaskFormProps {
  onAddTask: (task: Task) => void;
}

export default function TaskForm({ onAddTask }: TaskFormProps) {
  // Creamos estados locales para capturar lo que el usuario escribe
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState<Task["priority"]>("Media");

  // Esta función se ejecuta cuando el usuario hace clic en "Añadir"
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault(); // Evita que la página se recargue

    if (!title.trim()) return; // No añade tareas vacías

    // Creamos el objeto de la nueva tarea
    const newTask: Task = {
      id: crypto.randomUUID(), // Genera un ID único automáticamente
      title,
      description,
      completed: false,
      priority,
    };

    onAddTask(newTask); // Enviamos la tarea al componente Dashboard

    // Limpiamos los campos del formulario
    setTitle("");
    setDescription("");
    setPriority("Media");
  };

  return (
    <form 
      onSubmit={handleSubmit} 
      className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm mb-10"
    >
      <h2 className="text-xl font-bold mb-4 text-gray-800">Nueva Tarea</h2>
      
      <div className="grid grid-cols-1 gap-4">
        <input
          type="text"
          placeholder="Título de la tarea"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
        />
        
        <textarea
          placeholder="Descripción (opcional)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none h-24"
        />

        <div className="flex flex-col sm:flex-row gap-4 items-center">
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value as Task["priority"])}
            className="w-full sm:w-auto p-2 border border-gray-300 rounded-lg outline-none"
          >
            <option value="Baja">Baja</option>
            <option value="Media">Media</option>
            <option value="Alta">Alta</option>
          </select>

          <button
            type="submit"
            className="w-full sm:w-auto bg-blue-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-blue-700 transition"
          >
            Añadir Tarea
          </button>
        </div>
      </div>
    </form>
  );
}