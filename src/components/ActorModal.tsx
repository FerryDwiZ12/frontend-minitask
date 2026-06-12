import React, { useState } from 'react';
import { UserCheck } from 'lucide-react';
import type { TaskStatus } from '../types';

interface ActorModalProps {
  nextStatus: TaskStatus | null;
  onClose: () => void;
  onSubmit: (actorName: string) => void;
}

export const ActorModal: React.FC<ActorModalProps> = ({ nextStatus, onClose, onSubmit }) => {
  const [actorName, setActorName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!actorName.trim()) return;
    onSubmit(actorName.trim());
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 border border-slate-100">
        <div className="flex items-center gap-2 text-emerald-600 mb-3">
          <UserCheck className="w-6 h-6" />
          <h3 className="font-bold text-slate-900 text-lg">Konfirmasi Perubahan Status</h3>
        </div>
        <p className="text-slate-500 text-xs mb-4">
          Anda akan menggeser tugas ini ke tahapan status selanjutnya <span className="font-bold text-slate-700">("{nextStatus?.replace('_', ' ').toUpperCase()}")</span>. Masukkan identitas Anda untuk mencatat riwayat audit log.
        </p>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Nama Operator / Actor *</label>
            <input 
              type="text"
              required
              autoFocus
              value={actorName}
              onChange={(e) => setActorName(e.target.value)}
              placeholder="Masukkan nama Anda (misal: Alex Wibowo)"
              className="w-full text-sm p-2.5 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
          
          <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
            <button 
              type="button"
              onClick={onClose}
              className="text-xs font-semibold text-slate-500 bg-slate-100 hover:bg-slate-200 px-4 py-2.5 rounded-xl transition"
            >
              Batalkan
            </button>
            <button 
              type="submit"
              className="text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-700 px-4 py-2.5 rounded-xl transition shadow-md shadow-emerald-100"
            >
              Konfirmasi & Update
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};