import React from 'react';
import { Task } from '../types';
import { X, Clock, AlignLeft, Calendar as CalendarIcon, CheckCircle2 } from 'lucide-react';

interface TaskDetailsProps {
  task: Task | null;
  onUpdate: (id: number, updates: Partial<Task>) => void;
  onClose: () => void;
}

export const TaskDetails: React.FC<TaskDetailsProps> = ({ task, onUpdate, onClose }) => {
  if (!task) {
    return (
      <div className="h-full flex flex-col items-center justify-center bg-gray-50 border-l border-gray-100 text-gray-400 p-8 text-center">
        <div className="w-16 h-16 bg-white rounded-full shadow-sm flex items-center justify-center mb-4">
          <AlignLeft className="w-8 h-8 opacity-20" />
        </div>
        <h3 className="text-lg font-semibold text-gray-500">Detay Görüntüle</h3>
        <p className="text-sm mt-2 max-w-[200px]">Düzenlemek için listeden bir göreve tıklayın.</p>
      </div>
    );
  }

  const formattedDate = new Date(task.gun).toLocaleDateString('tr-TR', {
    day: 'numeric',
    month: 'long'
  });

  return (
    <div className="h-full flex flex-col bg-white border-l border-gray-200">
      {/* Header */}
      <div className="px-6 py-5 border-b flex items-center justify-between bg-white sticky top-0 z-10">
        <h3 className="font-semibold text-gray-700 flex items-center gap-2">
          <AlignLeft className="w-4 h-4" />
          Görev Detayı
        </h3>
        <button 
          onClick={onClose}
          className="md:hidden p-2 -mr-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-8">
        
        {/* Status Banner */}
        <div className="flex items-center gap-3">
          <button 
             onClick={() => onUpdate(task.id, { yapildi: !task.yapildi })}
             className={`
               flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors
               ${task.yapildi 
                 ? 'bg-green-100 text-green-700 hover:bg-green-200' 
                 : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
               }
             `}
          >
            <CheckCircle2 className="w-4 h-4" />
            {task.yapildi ? 'Tamamlandı' : 'Tamamlanmadı'}
          </button>
          
          <div className="flex items-center gap-1 text-sm text-gray-500 bg-gray-50 px-3 py-2 rounded-full border">
             <CalendarIcon className="w-3 h-3" />
             {formattedDate}
          </div>
        </div>

        {/* Task Title Edit */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Görev Başlığı</label>
          <input 
            type="text"
            value={task.metin}
            onChange={(e) => onUpdate(task.id, { metin: e.target.value })}
            className="w-full text-lg font-medium text-gray-900 border-b border-transparent hover:border-gray-200 focus:border-primary-500 focus:outline-none py-1 transition-colors bg-transparent placeholder-gray-300"
            placeholder="Görev adı..."
          />
        </div>

        {/* Time Edit */}
        <div className="space-y-2">
          <label className="flex items-center gap-2 text-xs font-bold text-gray-400 uppercase tracking-wider">
            <Clock className="w-3 h-3" />
            Saat
          </label>
          <input
            type="time"
            value={task.saat}
            onChange={(e) => onUpdate(task.id, { saat: e.target.value })}
            className="w-full bg-gray-50 border border-gray-200 text-gray-800 text-sm rounded-lg focus:ring-primary-500 focus:border-primary-500 block p-2.5"
          />
        </div>

        {/* Description Edit */}
        <div className="space-y-2 flex-1 flex flex-col">
          <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Açıklama & Notlar</label>
          <textarea
            value={task.aciklama}
            onChange={(e) => onUpdate(task.id, { aciklama: e.target.value })}
            placeholder="Bu görev hakkında detaylı notlar ekleyin..."
            className="w-full flex-1 min-h-[200px] bg-yellow-50/50 border border-yellow-100 text-gray-700 text-sm rounded-lg p-4 focus:ring-yellow-400 focus:border-yellow-400 focus:bg-yellow-50 resize-none transition-all"
          />
        </div>
      </div>
      
      <div className="p-4 border-t bg-gray-50 text-xs text-gray-400 text-center">
        Değişiklikler otomatik kaydedilir.
      </div>
    </div>
  );
};