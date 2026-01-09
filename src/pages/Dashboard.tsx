import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import TaskCard from "../components/TaskCard";
import TaskForm from "../components/TaskForm";
import type { Task } from "../types/index";

export default function Dashboard() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTasks();
  }, []);

  async function fetchTasks() {
    const { data, error } = await supabase
      .from('tasks')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error("Error cargando tareas:", error.message);
    } else {
      setTasks(data || []);
    }
    setLoading(false);
  }

  const addTask = async (newTask: Task) => {
    const { data, error } = await supabase
      .from('tasks')
      .insert([{
        title: newTask.title,
        description: newTask.description,
        priority: newTask.priority,
        completed: newTask.completed
      }])
      .select();

    if (error) {
      console.error("Error al añadir:", error.message);
    } else if (data) {
      setTasks([data[0], ...tasks]);
    }
  };

  const deleteTask = async (id: string) => {
    const { error } = await supabase
      .from('tasks')
      .delete()
      .eq('id', id);

    if (error) {
      console.error("Error al eliminar:", error.message);
    } else {
      setTasks(tasks.filter((task) => task.id !== id));
    }
  };

  const toggleTask = async (id: string) => {
    const taskToUpdate = tasks.find(t => t.id === id);
    if (!taskToUpdate) return;

    const { error } = await supabase
      .from('tasks')
      .update({ completed: !taskToUpdate.completed })
      .eq('id', id);

    if (error) {
      console.error("Error al actualizar:", error.message);
    } else {
      setTasks(tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      ));
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-6">
        <header className="mb-10">
          <h1 className="text-3xl font-bold text-gray-900">Gestor con Supabase</h1>
          <p className="text-gray-600 mt-2">Tareas persistentes en base de datos real.</p>
        </header>

        <TaskForm onAddTask={addTask} />

        {loading ? (
          <p className="text-center text-gray-500">Cargando tareas...</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {tasks.length === 0 ? (
              <p className="text-gray-500 text-center col-span-full py-10 italic">
                No hay tareas en la base de datos.
              </p>
            ) : (
              tasks.map((task) => (
                <TaskCard 
                  key={task.id} 
                  task={task} 
                  onDelete={deleteTask} 
                  onToggle={toggleTask} 
                />
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}