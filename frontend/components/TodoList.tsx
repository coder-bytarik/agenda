import React, { useState } from 'react';
import { Task } from '../types';
import { Plus, Trash2, CheckCircle2, Circle, Clock } from 'lucide-react';

interface TodoListProps {
  day: string; // YYYY-MM-DD
  tasks: Task[];
  activeTaskId: number | null;
  onAddTask: (text: string) => void;
  onToggleTask: (id: number) => void;
  onDeleteTask: (id: number) => void;
  onSelectTask: (id: number) => void;
}

export const TodoList: React.FC<TodoListProps> = ({
  day,
  tasks,
  activeTaskId,
  onAddTask,
  onToggleTask,
  onDeleteTask,
  onSelectTask
}) => {
  const [inputText, setInputText] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputText.trim()) {
      onAddTask(inputText.trim());
      setInputText('');
    }
  };

  // Sort: Incomplete first, then by ID (creation time)
  const sortedTasks = [...tasks].sort((a, b) => {
    if (a.yapildi === b.yapildi) return 0;
    return a.yapildi ? 1 : -1;
  });

  const completedCount = tasks.filter(t => t.yapildi).length;
  const totalCount = tasks.length;
  const progress = totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100);

  // Format date for display (e.g., "24 Ekim 2024, Perşembe")
  const dateObj = new Date(day);
  const formattedDate = dateObj.toLocaleDateString('tr-TR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    weekday: 'long'
  });

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="p-6 bg-white border-b sticky top-0 z-10">
        <div className="flex justify-between items-end mb-4">
          <div>
            <h2 className="text-xl md:text-2xl font-bold text-gray-900 capitalize leading-tight">
              {formattedDate}
            </h2>
            <p className="text-sm text-gray-500 mt-1">{totalCount} Görev · %{progress} Tamamlandı</p>
          </div>
        </div>
        
        {/* Add Task Input */}
        <form onSubmit={handleSubmit} className="relative">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Yeni bir görev ekle..."
            className="w-full pl-4 pr-12 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:bg-white transition-all shadow-sm"
          />
          <button 
            type="submit"
            disabled={!inputText.trim()}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:opacity-50 disabled:hover:bg-primary-600 transition-colors"
          >
            <Plus className="w-5 h-5" />
          </button>
        </form>
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {sortedTasks.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-gray-400 opacity-60">
            <div className="w-16 h-16 border-2 border-dashed border-gray-300 rounded-full flex items-center justify-center mb-4">
              <Plus className="w-8 h-8" />
            </div>
            <p className="text-sm">Bu gün için henüz plan yok.</p>
          </div>
        ) : (
          sortedTasks.map((task) => (
            <div
              key={task.id}
              onClick={() => onSelectTask(task.id)}
              className={`
                group relative flex items-center gap-3 p-4 rounded-xl border transition-all cursor-pointer select-none
                ${activeTaskId === task.id 
                  ? 'bg-white border-primary-400 ring-1 ring-primary-400 shadow-md z-10' 
                  : 'bg-white border-gray-100 hover:border-gray-300 shadow-sm hover:shadow'
                }
                ${task.yapildi ? 'bg-gray-50 opacity-75' : ''}
              `}
            >
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleTask(task.id);
                }}
                className={`
                  flex-shrink-0 transition-colors focus:outline-none
                  ${task.yapildi ? 'text-green-500' : 'text-gray-300 hover:text-primary-500'}
                `}
              >
                {task.yapildi ? (
                  <CheckCircle2 className="w-6 h-6" />
                ) : (
                  <Circle className="w-6 h-6" />
                )}
              </button>

              <div className="flex-1 min-w-0">
                <p className={`
                  text-sm font-medium truncate transition-all
                  ${task.yapildi ? 'text-gray-400 line-through' : 'text-gray-800'}
                `}>
                  {task.metin}
                </p>
                {task.saat && (
                  <div className="flex items-center gap-1 mt-1 text-xs text-gray-400">
                    <Clock className="w-3 h-3" />
                    <span>{task.saat}</span>
                    {task.aciklama && <span className="mx-1">•</span>}
                    {task.aciklama && <span className="truncate max-w-[150px]">{task.aciklama}</span>}
                  </div>
                )}
              </div>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onDeleteTask(task.id);
                }}
                className="opacity-0 group-hover:opacity-100 p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                title="Görevi Sil"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};