import React, { useState, useEffect } from "react";
import axios from "axios";
import api from "./utils/api";
import type { Task, AuditLog } from "./types";
import type { TaskStatus } from "./types";
import { ClipboardList } from "lucide-react";

// Import Komponen Modular
import { TaskForm } from "./components/TaskForm";
import { TaskItem } from "./components/TaskItem";
import { ActorModal } from "./components/ActorModal";
import { LogModal } from "./components/LogModal";

const App: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);

  // State manajemen Modal Actor
  const [showActorModal, setShowActorModal] = useState(false);
  const [pendingTaskId, setPendingTaskId] = useState<string | null>(null);
  const [pendingNextStatus, setPendingNextStatus] = useState<TaskStatus | null>(null);

  // State manajemen Modal Log
  const [showLogModal, setShowLogModal] = useState(false);
  const [selectedTaskLogs, setSelectedTaskLogs] = useState<AuditLog[]>([]);
  const [activeTaskTitle, setActiveTaskTitle] = useState("");

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const response = await api.get("/tasks");
        setTasks(response.data);
      } catch (error) {
        console.error("API Error:", error);
      }
    };

    fetchTasks();
  }, []);

  const handleCreateTask = async (title: string, description: string) => {
    try {
      const response = await api.post("/tasks", { title, description });
      setTasks([response.data, ...tasks]);
    } catch (error: unknown) {
      // Solusi ESLint: Cek apakah error berasal dari Axios
      if (axios.isAxiosError(error)) {
        const errorMessage = error.response?.data?.error || "Gagal membuat task";
        alert(errorMessage);
      } else {
        alert("Terjadi kesalahan sistem.");
      }
    }
  };

  const handleTriggerStatusUpdate = (id: string, currentStatus: TaskStatus) => {
    let nextStatus: TaskStatus;
    if (currentStatus === "to_do") nextStatus = "pending";
    else if (currentStatus === "pending") nextStatus = "in_progress";
    else if (currentStatus === "in_progress") nextStatus = "done";
    else return;

    setPendingTaskId(id);
    setPendingNextStatus(nextStatus);
    setShowActorModal(true);
  };

  const handleConfirmStatusUpdate = async (actorName: string) => {
    if (!pendingTaskId || !pendingNextStatus) return;

    try {
      const response = await api.put(`/tasks/${pendingTaskId}/status`, {
        status: pendingNextStatus,
        actor: actorName,
      });
      setTasks(tasks.map((t) => (t._id === pendingTaskId ? response.data : t)));
      setShowActorModal(false);
    } catch (error: unknown) {
      // Solusi ESLint: Cek tipe error secara spesifik
      if (axios.isAxiosError(error)) {
        const errorMessage = error.response?.data?.error || "Perubahan status ditolak";
        alert(errorMessage);
      } else {
        alert("Terjadi kesalahan sistem.");
      }
    }
  };

  const handleDeleteTask = async (id: string) => {
    if (!confirm("Apakah kamu yakin ingin menghapus task ini?")) return;
    try {
      await api.delete(`/tasks/${id}`);
      setTasks(tasks.filter((t) => t._id !== id));
    } catch (error: unknown) {
      // Solusi ESLint: Cek tipe error secara spesifik
      if (axios.isAxiosError(error)) {
        const errorMessage = error.response?.data?.error || "Gagal menghapus task";
        alert(errorMessage);
      } else {
        alert("Terjadi kesalahan sistem.");
      }
    }
  };

  const handleViewLogs = async (taskId: string, taskTitle: string) => {
    try {
      const response = await api.get(`/tasks/${taskId}/audit-logs`);
      setSelectedTaskLogs(response.data);
      setActiveTaskTitle(taskTitle);
      setShowLogModal(true);
    } catch (error: unknown) {
      // Mengubah variabel error di sini atau menggunakannya agar tidak terkena aturan unused-vars
      console.error("Gagal mengambil log:", error);
      alert("Gagal memuat audit log");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-8 border-b border-slate-200 pb-5">
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Mini Task Manager</h1>
          <p className="text-slate-500 text-sm mt-1">Kelola tugas Anda dengan validasi State Machine dan Audit Log interaktif.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <TaskForm onCreateTask={handleCreateTask} />

          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2 mb-2">
              <ClipboardList className="text-slate-700 w-5 h-5" /> Daftar Semua Tugas ({tasks.length})
            </h2>

            {tasks.length === 0 ? (
              <div className="text-center py-12 bg-white rounded-2xl border border-dashed border-slate-300 text-slate-400 text-sm">Belum ada tugas terdaftar. Silakan buat tugas baru di panel kiri!</div>
            ) : (
              tasks.map((task) => <TaskItem key={task._id} task={task} onTriggerStatusUpdate={handleTriggerStatusUpdate} onDeleteTask={handleDeleteTask} onViewLogs={handleViewLogs} />)
            )}
          </div>
        </div>

        {/* Render Modals secara Kondisional */}
        {showActorModal && <ActorModal nextStatus={pendingNextStatus} onClose={() => setShowActorModal(false)} onSubmit={handleConfirmStatusUpdate} />}

        {showLogModal && <LogModal taskTitle={activeTaskTitle} logs={selectedTaskLogs} onClose={() => setShowLogModal(false)} />}
      </div>
    </div>
  );
};

export default App;
