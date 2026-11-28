import React, { useState, useEffect } from 'react';
import { Calendar, CheckSquare, Square, Plus, Trash2, CheckCircle2 } from 'lucide-react';

interface Reminder {
  id: string;
  task: string;
  dueDate: string;
  category: string;
  completed: boolean;
  isPredefined?: boolean;
}

const DEFAULT_REMINDERS: Reminder[] = [
  { id: 'rem-1', task: 'Check soil moisture sensors in Northern Paddy Plot', dueDate: 'Today', category: 'Sensor Check', completed: false, isPredefined: true },
  { id: 'rem-2', task: 'Apply organic compost split (Basal Dressing) to Green Chilli', dueDate: 'Today', category: 'Fertilizer', completed: false, isPredefined: true },
  { id: 'rem-3', task: 'Spray herbal neem water to protect onions against Thrips', dueDate: 'Tomorrow', category: 'Pest Control', completed: false, isPredefined: true },
  { id: 'rem-4', task: 'Clear drainage channels in Southern coconut palm trenches', dueDate: 'In 3 Days', category: 'Water', completed: true, isPredefined: true },
];

export default function DailyReminders() {
  const [reminders, setReminders] = useState<Reminder[]>(() => {
    try {
      const saved = localStorage.getItem('sarunena_reminders');
      return saved ? JSON.parse(saved) : DEFAULT_REMINDERS;
    } catch {
      return DEFAULT_REMINDERS;
    }
  });

  const [newTask, setNewTask] = useState('');
  const [newCategory, setNewCategory] = useState('General');
  const [newDueDate, setNewDueDate] = useState('Today');

  useEffect(() => {
    try {
      localStorage.setItem('sarunena_reminders', JSON.stringify(reminders));
    } catch (e) {
      // Silent localStorage failure
    }
  }, [reminders]);

  const handleToggle = (id: string) => {
    setReminders(prev => prev.map(rem => 
      rem.id === id ? { ...rem, completed: !rem.completed } : rem
    ));
  };

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTask.trim()) return;

    const newRem: Reminder = {
      id: `rem-custom-${Date.now()}`,
      task: newTask.trim(),
      dueDate: newDueDate,
      category: newCategory,
      completed: false
    };

    setReminders(prev => [newRem, ...prev]);
    setNewTask('');
  };

  const handleDelete = (id: string) => {
    setReminders(prev => prev.filter(rem => rem.id !== id));
  };

  const completedCount = reminders.filter(r => r.completed).length;

  return (
    <div className="ds-card p-5 space-y-4" id="daily-reminders-widget">
      
      {/* Header */}
      <div className="flex justify-between items-center border-b border-white/5 pb-3">
        <div className="flex items-center space-x-2">
          <Calendar className="h-5 w-5 text-[var(--primary-color)]" />
          <h4 className="text-sm font-bold text-[#FAF7F2]">සරුනැණ Daily Tasks & Work Reminders</h4>
        </div>
        <div className="bg-[var(--primary-color)]/10 text-[var(--primary-color)] border border-[var(--primary-color)]/20 px-2.5 py-1 rounded-xl text-[10px] font-black flex items-center gap-1">
          <CheckCircle2 className="h-3.5 w-3.5" />
          <span>{completedCount} / {reminders.length} Done</span>
        </div>
      </div>

      {/* Quick Add Form */}
      <form onSubmit={handleAdd} className="grid grid-cols-1 sm:grid-cols-12 gap-2 bg-slate-950/40 p-3 rounded-2xl border border-white/5">
        <div className="sm:col-span-6">
          <label htmlFor="reminder-task-input" className="sr-only">New farming chore description</label>
          <input
            id="reminder-task-input"
            type="text"
            required
            placeholder="Add a new farming chore (e.g., Water paddy)..."
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            className="w-full px-3 py-2 rounded-xl border border-slate-800 bg-slate-900/60 text-slate-100 text-xs focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)]"
          />
        </div>
        
        <div className="sm:col-span-3">
          <label htmlFor="reminder-due-select" className="sr-only">Task due date</label>
          <select
            id="reminder-due-select"
            value={newDueDate}
            onChange={(e) => setNewDueDate(e.target.value)}
            className="w-full px-2 py-2 rounded-xl border border-slate-800 bg-slate-900/60 text-slate-300 text-xs focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)] cursor-pointer"
          >
            <option value="Today" className="bg-slate-900">Today</option>
            <option value="Tomorrow" className="bg-slate-900">Tomorrow</option>
            <option value="This Week" className="bg-slate-900">This Week</option>
          </select>
        </div>

        <div className="sm:col-span-3">
          <button
            type="submit"
            aria-label="Add new farming chore"
            className="w-full py-2 bg-[var(--primary-color)] hover:bg-[var(--primary-hover-color)] text-white text-xs font-bold rounded-xl flex items-center justify-center gap-1 shadow-sm transition-colors cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            <span>Add</span>
          </button>
        </div>
      </form>

      {/* Task List */}
      <div className="space-y-2 max-h-[280px] overflow-y-auto pr-1">
        {reminders.map((rem) => (
          <div
            key={rem.id}
            className={`flex items-center justify-between p-3 rounded-2xl border transition-all ${
              rem.completed
                ? 'bg-slate-950/20 border-white/5 opacity-50'
                : 'bg-slate-900/40 border-white/5 hover:border-slate-800 shadow-sm'
            }`}
          >
            <div className="flex items-start space-x-3 max-w-[85%]">
              <button
                type="button"
                onClick={() => handleToggle(rem.id)}
                aria-label={rem.completed ? "Mark task as incomplete" : "Mark task as completed"}
                className="mt-0.5 text-slate-400 hover:text-[var(--primary-color)] transition-colors cursor-pointer shrink-0"
              >
                {rem.completed ? (
                  <CheckSquare className="h-4 w-4 text-[var(--primary-color)]" />
                ) : (
                  <Square className="h-4 w-4" />
                )}
              </button>
              <div>
                <p className={`text-xs font-semibold leading-relaxed text-slate-200 ${rem.completed ? 'line-through text-slate-500' : ''}`}>
                  {rem.task}
                </p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-[9px] font-black uppercase tracking-wider bg-slate-850 text-slate-400 px-1.5 py-0.5 rounded border border-white/5">
                    {rem.category}
                  </span>
                  <span className="text-[9px] font-medium text-slate-500">
                    Due: <strong className="text-slate-450">{rem.dueDate}</strong>
                  </span>
                </div>
              </div>
            </div>

            <button
              onClick={() => handleDelete(rem.id)}
              className="text-slate-500 hover:text-rose-400 p-1 rounded-lg transition-colors shrink-0 cursor-pointer"
              title="Delete task"
              aria-label="Delete task"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>
        ))}

        {reminders.length === 0 && (
          <div className="text-center py-8 text-slate-500 text-xs">
            🎉 All farming tasks are complete! Add a new chore above to get started.
          </div>
        )}
      </div>

    </div>
  );
}
