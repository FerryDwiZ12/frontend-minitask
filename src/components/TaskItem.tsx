import React from 'react';
import { Trash2, ArrowRight } from 'lucide-react';
import type { Task } from '../types';
import type { TaskStatus } from '../types';

interface TaskItemProps {
  task: Task;
  onTriggerStatusUpdate: (id: string, currentStatus: TaskStatus) => void;
  onDeleteTask: (id: string) => void;
  onViewLogs: (taskId: string, taskTitle: string) => void;
}

export const TaskItem: React.FC<TaskItemProps> = ({
  task,
  onTriggerStatusUpdate,
  onDeleteTask,
  onViewLogs,
}) => {
  const getStatusBadge = (status: TaskStatus) => {
    const styles = {
      to_do: 'bg-gray-100 text-gray-800',
      pending: 'bg-yellow-100 text-yellow-800',
      in_progress: 'bg-blue-100 text-blue-800',
      done: 'bg-green-100 text-green-800',
    };
    return `px-2.5 py-1 rounded-full text-xs font-semibold ${styles[status]}`;
  };

  return (
    <div className="bg-white p-5 rounded-2xl shadow-xs border border-slate-200 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hover:border-slate-300 transition">
      <div className="space-y-1 max-w-md">
        <div className="flex items-center gap-2 flex-wrap">
          <h3 className="font-bold text-slate-900 text-base">{task.title}</h3>
          <span className={getStatusBadge(task.status)}>
            {task.status.replace('_', ' ').toUpperCase()}
          </span>
        </div>
        {task.description && (
          <p className="text-slate-500 text-sm line-clamp-2">{task.description}</p>
        )}
      </div>

      <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
        <button 
          onClick={() => onViewLogs(task._id, task.title)}
          className="text-xs text-blue-600 bg-blue-50 hover:bg-blue-100 font-semibold px-3 py-2 rounded-xl transition"
        >
          History Log
        </button>
        
        {task.status !== 'done' && (
          <button 
            onClick={() => onTriggerStatusUpdate(task._id, task.status)}
            className="flex items-center gap-1 text-xs text-white bg-emerald-600 hover:bg-emerald-700 font-semibold px-3 py-2 rounded-xl transition shadow-xs"
          >
            Next Status <ArrowRight className="w-3.5 h-3.5" />
          </button>
        )}

        <button 
          onClick={() => onDeleteTask(task._id)}
          className="text-slate-400 hover:text-red-600 p-2 rounded-xl hover:bg-red-50 transition"
          title="Hapus Task"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};