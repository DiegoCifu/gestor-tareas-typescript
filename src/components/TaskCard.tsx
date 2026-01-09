import type { Task } from "../types/index";

// Definimos que ahora el componente recibe dos funciones más
interface TaskCardProps {
  task: Task;
  onDelete: (id: string) => void;
  onToggle: (id: string) => void;
}

export default function TaskCard({ task, onDelete, onToggle }: TaskCardProps) {
  const priorityStyles = {
    Baja: "bg-green-100 text-green-700 border-green-200",
    Media: "bg-yellow-100 text-yellow-700 border-yellow-200",
    Alta: "bg-red-100 text-red-700 border-red-200",
  };

  return (
    <div className={`bg-white border rounded-xl p-5 shadow-sm transition-all ${task.completed ? "opacity-60" : "opacity-100"}`}>
      <div className="flex justify-between items-start mb-3">
        <h3 className={`font-bold text-lg break-words max-w-[70%] ${task.completed ? "line-through text-gray-400" : "text-gray-800"}`}>
          {task.title}
        </h3>
        <span className={`text-xs px-2.5 py-0.5 rounded-full border font-medium ${priorityStyles[task.priority]}`}>
          {task.priority}
        </span>
      </div>
      
      <p className="text-gray-600 text-sm mb-6">
        {task.description}
      </p>

      <div className="flex items-center justify-between border-t pt-4">
        {/* Botón de Completar */}
        <button 
          onClick={() => onToggle(task.id)}
          className={`text-xs font-bold px-3 py-1 rounded transition ${
            task.completed ? "bg-gray-200 text-gray-600" : "bg-blue-100 text-blue-600 hover:bg-blue-200"
          }`}
        >
          {task.completed ? "Reabrir" : "Completar"}
        </button>

        {/* Botón de Eliminar */}
        <button 
          onClick={() => onDelete(task.id)}
          className="text-xs font-bold text-red-500 hover:text-red-700 transition"
        >
          Eliminar
        </button>
      </div>
    </div>
  );
}