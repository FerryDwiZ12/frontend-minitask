import React from 'react';
import type { AuditLog } from '../types';

interface LogModalProps {
  taskTitle: string;
  logs: AuditLog[];
  onClose: () => void;
}

export const LogModal: React.FC<LogModalProps> = ({ taskTitle, logs, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full max-h-[80vh] flex flex-col">
        <div className="p-5 border-b border-slate-200 flex justify-between items-center">
          <div>
            <h3 className="font-bold text-slate-900 text-lg">Audit Log Riwayat Status</h3>
            <p className="text-xs text-blue-600 font-semibold mt-0.5">Task: {taskTitle}</p>
          </div>
          <button 
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 text-sm font-bold bg-slate-100 px-2.5 py-1 rounded-lg"
          >
            ✕
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-4 flex-1 bg-slate-50">
          {logs.length === 0 ? (
            <div className="text-center text-slate-400 text-sm py-6">
              Belum ada riwayat perubahan status pada task ini.
            </div>
          ) : (
            logs.map((log, index) => (
              <div key={log._id} className="flex gap-3 items-start">
                <div className="flex flex-col items-center mt-1">
                  <div className="w-3 h-3 rounded-full bg-blue-500 ring-4 ring-blue-100" />
                  {index !== logs.length - 1 && <div className="w-0.5 h-12 bg-slate-300 my-1" />}
                </div>
                <div className="bg-white p-3 rounded-xl border border-slate-200 flex-1 shadow-2xs">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs font-bold text-slate-800 flex items-center gap-1">
                      👤 {log.actor}
                    </span>
                    <span className="text-[10px] text-slate-400">
                      {new Date(log.timestamp).toLocaleString('id-ID')}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600">
                    Mengubah status dari <span className="font-semibold text-slate-700">"{log.fromStatus}"</span> ke <span className="font-semibold text-emerald-600">"{log.toStatus}"</span>
                  </p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};