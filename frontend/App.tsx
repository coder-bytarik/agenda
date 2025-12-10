import React, { useState, useEffect } from "react";
import { Calendar } from "./components/Calendar";
import { TodoList } from "./components/TodoList";
import { TaskDetails } from "./components/TaskDetails";
import { Task, getTodayKey } from "./types";
import { Layout, Menu } from "lucide-react";

// Backend Adress
const API_URL = "http://localhost:5189/api/agendatasks";

export default function App() {
  // --- State Management ---
  const [isLoading, setIsLoading] = useState(true);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [selectedDay, setSelectedDay] = useState<string>(getTodayKey());
  const [activeTaskId, setActiveTaskId] = useState<number | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // --- Effects ---

  // when the page load, fetch  data from the api
  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      try {
        const response = await fetch(API_URL);
        if (response.ok) {
          const data = await response.json();
          setTasks(data);
        }
      } catch (error) {
        console.error("Bağlantı hatası:", error);
      } finally {
        // There is a mistake or not say load is finished
        setIsLoading(false);
      }
    };

    fetchData(); // <-- İŞTE EKSİK OLAN PARÇA BUYDU!
  }, []);

  // --- Handlers (CRUD) ---

  const handleAddTask = async (text: string) => {
    const newTaskPartial = {
      metin: text,
      gun: selectedDay,
      yapildi: false,
      saat: "09:00",
      aciklama: "",
    };

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newTaskPartial),
      });

      if (response.ok) {
        const savedTask = await response.json();
        setTasks((prev) => [...prev, savedTask]);
      }
    } catch (error) {
      console.error("Ekleme hatası:", error);
    }
  };

  const handleToggleTask = async (id: number) => {
    const taskToUpdate = tasks.find((t) => t.id === id);
    if (!taskToUpdate) return;

    const updatedTask = { ...taskToUpdate, yapildi: !taskToUpdate.yapildi };
    setTasks((prev) => prev.map((t) => (t.id === id ? updatedTask : t)));

    try {
      await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedTask),
      });
    } catch (error) {
      console.error("Güncelleme hatası:", error);
    }
  };

  const handleDeleteTask = async (id: number) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
    if (activeTaskId === id) setActiveTaskId(null);

    try {
      await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
      });
    } catch (error) {
      console.error("Silme hatası:", error);
    }
  };

  const handleUpdateTask = async (id: number, updates: Partial<Task>) => {
    const taskToUpdate = tasks.find((t) => t.id === id);
    if (!taskToUpdate) return;

    const fullUpdatedTask = { ...taskToUpdate, ...updates };

    setTasks((prev) =>
      prev.map((task) => (task.id === id ? fullUpdatedTask : task))
    );

    try {
      await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(fullUpdatedTask),
      });
    } catch (error) {
      console.error("Detay güncelleme hatası:", error);
    }
  };

  const handleSelectTask = (id: number) => {
    setActiveTaskId(id);
  };

  const activeTask = tasks.find((t) => t.id === activeTaskId) || null;
  const filteredTasks = tasks.filter((t) => t.gun === selectedDay);

  return (
    <div className="flex h-screen w-full flex-col bg-gray-50 text-gray-900 overflow-hidden">
      {/* Header */}
      <header className="md:hidden flex items-center justify-between px-4 py-3 bg-white border-b shadow-sm z-20">
        <div className="flex items-center gap-2 font-bold text-gray-800">
          <Layout className="w-5 h-5 text-primary-600" />
          <span>Agün Agenda</span>
        </div>
        <button
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="p-2 rounded-md hover:bg-gray-100 text-gray-600"
        >
          <Menu className="w-6 h-6" />
        </button>
      </header>

      <main className="flex flex-1 overflow-hidden relative">
        {/* Left Column: Calendar */}
        <div
          className={`
          absolute inset-y-0 left-0 z-10 w-80 transform bg-white border-r shadow-lg transition-transform duration-300 ease-in-out md:static md:translate-x-0 md:shadow-none
          ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}
        `}
        >
          <Calendar
            selectedDay={selectedDay}
            onSelectDay={(day) => {
              setSelectedDay(day);
              setActiveTaskId(null);
              setIsSidebarOpen(false);
            }}
            tasks={tasks}
          />
        </div>

        {isSidebarOpen && (
          <div
            className="fixed inset-0 bg-black/50 z-0 md:hidden"
            onClick={() => setIsSidebarOpen(false)}
          />
        )}

        {/* Middle Column: Todo List */}
        <div className="flex-1 flex flex-col min-w-0 bg-gray-50/50 border-r border-gray-200 relative">
          {/* YÜKLENİYOR LOGİC */}
          {isLoading ? (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/80 z-50">
              <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary-600 mb-4"></div>
              <p className="text-gray-500 font-medium">Veriler Yükleniyor...</p>
            </div>
          ) : (
            <TodoList
              day={selectedDay}
              tasks={filteredTasks}
              activeTaskId={activeTaskId}
              onAddTask={handleAddTask}
              onToggleTask={handleToggleTask}
              onDeleteTask={handleDeleteTask}
              onSelectTask={handleSelectTask}
            />
          )}
        </div>

        {/* Right Column: Task Details */}
        <div
          className={`
          fixed inset-y-0 right-0 z-20 w-full sm:w-80 md:w-80 lg:w-96 bg-white shadow-xl transform transition-transform duration-300 md:static md:translate-x-0 md:shadow-none
          ${activeTaskId ? "translate-x-0" : "translate-x-full md:translate-x-0"}
          ${!activeTaskId && "hidden md:block"}
        `}
        >
          <TaskDetails
            task={activeTask}
            onUpdate={handleUpdateTask}
            onClose={() => setActiveTaskId(null)}
          />
        </div>
      </main>
    </div>
  );
}
