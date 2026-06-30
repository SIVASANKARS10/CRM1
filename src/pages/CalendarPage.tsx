import { useState } from 'react';
import {
  ChevronLeft, ChevronRight, Plus, Phone, Mail, Users, Clock,
  Calendar, CheckCircle2, Circle, Trash2, AlertCircle, X, Edit2, MapPin
} from 'lucide-react';
import { TopBar } from '../components/layout/TopBar';
import { Avatar } from '../components/ui/Avatar';
import { Modal } from '../components/ui/Modal';
import { cn, formatDate } from '../lib/utils';
import { mockTasks } from '../data/mockData';
import { useApp } from '../contexts/AppContext';
import type { Task, LeadPriority } from '../types';

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];

const calEvents = [
  { id: 'e1', date: 20, title: 'Team standup', type: 'meeting', time: '9:00 AM', duration: '30m', attendees: ['Alex Morgan','Sarah Chen'], color: 'bg-purple-400/10 border-purple-400/20 text-purple-300' },
  { id: 'e2', date: 20, title: 'Follow-up: Elena Vasquez', type: 'call', time: '2:00 PM', duration: '45m', attendees: ['Sarah Chen'], color: 'bg-green-400/10 border-green-400/20 text-green-300' },
  { id: 'e3', date: 21, title: 'Contract review: Global Retail', type: 'meeting', time: '10:30 AM', duration: '1h', attendees: ['Alex Morgan','Sarah Chen','Jordan Lee'], color: 'bg-purple-400/10 border-purple-400/20 text-purple-300' },
  { id: 'e4', date: 22, title: 'Discovery call: Nexus Tech', type: 'call', time: '11:00 AM', duration: '1h', attendees: ['Jordan Lee'], color: 'bg-green-400/10 border-green-400/20 text-green-300' },
  { id: 'e5', date: 22, title: 'Proposal: FinTech Partners', type: 'meeting', time: '3:00 PM', duration: '2h', attendees: ['Alex Morgan'], color: 'bg-purple-400/10 border-purple-400/20 text-purple-300' },
  { id: 'e6', date: 23, title: 'Call: Raj Patel', type: 'call', time: '10:00 AM', duration: '30m', attendees: ['Priya Sharma'], color: 'bg-green-400/10 border-green-400/20 text-green-300' },
  { id: 'e7', date: 24, title: 'Proposal send: GreenEnergy', type: 'email', time: '9:00 AM', duration: '—', attendees: ['Alex Morgan'], color: 'bg-blue-400/10 border-blue-400/20 text-blue-300' },
  { id: 'e8', date: 25, title: 'Compliance docs: Isabella Rossi', type: 'email', time: '11:00 AM', duration: '—', attendees: ['Alex Morgan'], color: 'bg-blue-400/10 border-blue-400/20 text-blue-300' },
  { id: 'e9', date: 27, title: 'Q4 pipeline review', type: 'meeting', time: '2:00 PM', duration: '1.5h', attendees: ['Alex Morgan','Sarah Chen','Jordan Lee','Priya Sharma'], color: 'bg-amber-400/10 border-amber-400/20 text-amber-300' },
  { id: 'e10', date: 30, title: 'Year-end strategy planning', type: 'meeting', time: '10:00 AM', duration: '3h', attendees: ['Alex Morgan','Sarah Chen'], color: 'bg-amber-400/10 border-amber-400/20 text-amber-300' },
];

const typeIcon: Record<string, React.ElementType> = { call: Phone, email: Mail, meeting: Users };

export function CalendarPage() {
  const { addToast } = useApp();
  const [currentDate, setCurrentDate] = useState(new Date(2024, 11, 1));
  const [selectedDay, setSelectedDay] = useState(20);
  const [tasks, setTasks] = useState<Task[]>(mockTasks);
  const [showAddEvent, setShowAddEvent] = useState(false);
  const [showAddTask, setShowAddTask] = useState(false);
  const [newTask, setNewTask] = useState({ title: '', description: '', priority: 'medium' as LeadPriority, dueDate: '2024-12-22', assignedTo: 'u1' });
  const [view, setView] = useState<'month' | 'week'>('month');

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const today = 20; // pinned for demo

  const prevMonth = () => setCurrentDate(new Date(year, month - 1, 1));
  const nextMonth = () => setCurrentDate(new Date(year, month + 1, 1));

  const selectedEvents = calEvents.filter(e => e.date === selectedDay);
  const pendingTasks = tasks.filter(t => t.status !== 'completed');
  const completedTasks = tasks.filter(t => t.status === 'completed');

  const toggleTask = (id: string) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, status: t.status === 'completed' ? 'pending' : 'completed', completedAt: t.status !== 'completed' ? new Date().toISOString() : undefined } as Task : t));
  };

  const handleAddTask = () => {
    if (!newTask.title) { addToast({ type: 'error', title: 'Required', message: 'Task title is required' }); return; }
    const task: Task = { id: `t${Date.now()}`, ...newTask, assignedToName: 'Alex Morgan', status: 'pending', createdAt: new Date().toISOString() };
    setTasks(prev => [task, ...prev]);
    setShowAddTask(false);
    setNewTask({ title: '', description: '', priority: 'medium', dueDate: '2024-12-22', assignedTo: 'u1' });
    addToast({ type: 'success', title: 'Task Created', message: newTask.title });
  };

  const upcomingEvents = calEvents.filter(e => e.date >= today).sort((a, b) => a.date - b.date).slice(0, 5);

  return (
    <div>
      <TopBar
        breadcrumbs={[{ label: 'Pulse CRM' }, { label: 'Calendar' }]}
        actions={
          <div className="flex items-center gap-2">
            <div className="flex gap-1 bg-brand-card border border-brand-border rounded-[8px] p-1">
              {(['month', 'week'] as const).map(v => (
                <button key={v} onClick={() => setView(v)} className={cn('px-3 py-1 rounded-[6px] text-xs font-medium capitalize transition-colors', view === v ? 'bg-brand-surface text-slate-200 shadow-sm' : 'text-slate-500 hover:text-slate-300')}>{v}</button>
              ))}
            </div>
            <button onClick={() => setShowAddTask(true)} className="btn-secondary flex items-center gap-1.5 text-xs py-1.5"><Plus size={13} />Task</button>
            <button onClick={() => setShowAddEvent(true)} className="btn-primary flex items-center gap-1.5"><Plus size={14} />Event</button>
          </div>
        }
      />

      <div className="pt-16 p-6 animate-fade-in">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Calendar Grid */}
          <div className="lg:col-span-2 space-y-4">
            <div className="card p-5">
              {/* Month nav */}
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-base font-display font-bold text-slate-100">{MONTHS[month]} {year}</h2>
                <div className="flex items-center gap-2">
                  <button onClick={prevMonth} className="btn-ghost p-1.5 rounded-[8px]"><ChevronLeft size={16} /></button>
                  <button onClick={() => { setCurrentDate(new Date(2024, 11, 1)); setSelectedDay(20); }} className="btn-secondary text-xs py-1 px-3">Today</button>
                  <button onClick={nextMonth} className="btn-ghost p-1.5 rounded-[8px]"><ChevronRight size={16} /></button>
                </div>
              </div>

              {/* Day headers */}
              <div className="grid grid-cols-7 mb-1">
                {DAYS.map(d => (
                  <div key={d} className="text-center text-[10px] font-semibold text-slate-600 uppercase tracking-wider py-2">{d}</div>
                ))}
              </div>

              {/* Days */}
              <div className="grid grid-cols-7 gap-0.5">
                {Array.from({ length: firstDay }).map((_, i) => <div key={`e${i}`} className="min-h-[72px]" />)}
                {Array.from({ length: daysInMonth }, (_, i) => i + 1).map(day => {
                  const dayEvents = calEvents.filter(e => e.date === day);
                  const isToday = day === today;
                  const isSelected = day === selectedDay;
                  const isWeekend = new Date(year, month, day).getDay() === 0 || new Date(year, month, day).getDay() === 6;
                  return (
                    <div
                      key={day}
                      onClick={() => setSelectedDay(day)}
                      className={cn(
                        'min-h-[72px] p-1.5 rounded-[8px] cursor-pointer transition-all border',
                        isSelected ? 'border-brand-primary/40 bg-brand-primary/5' : 'border-transparent hover:bg-white/3',
                        isToday && !isSelected && 'border-brand-primary/20',
                        isWeekend && !isSelected && 'bg-brand-bg/30'
                      )}
                    >
                      <div className={cn('w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold mb-1 mx-auto', isToday ? 'bg-brand-primary text-brand-bg' : isSelected ? 'text-brand-primary font-bold' : isWeekend ? 'text-slate-600' : 'text-slate-400')}>
                        {day}
                      </div>
                      <div className="space-y-0.5">
                        {dayEvents.slice(0, 2).map(e => {
                          const Icon = typeIcon[e.type] || Calendar;
                          return (
                            <div key={e.id} className={cn('text-[9px] px-1.5 py-0.5 rounded-[4px] border font-medium flex items-center gap-1 truncate', e.color)}>
                              <Icon size={8} className="flex-shrink-0" />
                              <span className="truncate">{e.title}</span>
                            </div>
                          );
                        })}
                        {dayEvents.length > 2 && <div className="text-[9px] text-slate-600 px-1 font-medium">+{dayEvents.length - 2} more</div>}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Upcoming Events list */}
            <div className="card p-5">
              <h3 className="text-sm font-semibold text-slate-200 mb-4">Upcoming Events</h3>
              <div className="space-y-3">
                {upcomingEvents.map(event => {
                  const Icon = typeIcon[event.type] || Calendar;
                  return (
                    <div key={event.id} className="flex items-start gap-3 p-3 bg-brand-bg rounded-[10px] hover:bg-white/3 transition-colors cursor-pointer group">
                      <div className={cn('w-8 h-8 rounded-[8px] flex items-center justify-center flex-shrink-0 border', event.color)}>
                        <Icon size={14} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-semibold text-slate-200 group-hover:text-white">{event.title}</p>
                        <div className="flex items-center gap-3 mt-1">
                          <div className="flex items-center gap-1 text-[10px] text-slate-500"><Calendar size={10} />Dec {event.date}</div>
                          <div className="flex items-center gap-1 text-[10px] text-slate-500"><Clock size={10} />{event.time}</div>
                          <div className="flex items-center gap-1 text-[10px] text-slate-500"><Users size={10} />{event.attendees.length} attendee{event.attendees.length !== 1 ? 's' : ''}</div>
                        </div>
                      </div>
                      <span className={cn('text-[10px] px-2 py-0.5 rounded-full border font-medium capitalize', event.color)}>{event.type}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            {/* Selected day events */}
            <div className="card p-4">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Calendar size={15} className="text-brand-primary" />
                  <h3 className="text-sm font-semibold text-slate-200">Dec {selectedDay}, 2024</h3>
                </div>
                <span className="text-[10px] text-slate-500">{selectedEvents.length} event{selectedEvents.length !== 1 ? 's' : ''}</span>
              </div>
              {selectedEvents.length > 0 ? (
                <div className="space-y-2.5">
                  {selectedEvents.map(event => {
                    const Icon = typeIcon[event.type] || Calendar;
                    return (
                      <div key={event.id} className="p-3 bg-brand-bg rounded-[10px] hover:bg-white/3 transition-colors cursor-pointer group">
                        <div className="flex items-start gap-2.5">
                          <div className={cn('w-7 h-7 rounded-[8px] flex items-center justify-center flex-shrink-0 border mt-0.5', event.color)}>
                            <Icon size={12} />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-xs font-semibold text-slate-200 group-hover:text-white leading-snug">{event.title}</p>
                            <div className="flex items-center gap-2 mt-1.5">
                              <div className="flex items-center gap-1 text-[10px] text-slate-500"><Clock size={9} />{event.time}</div>
                              {event.duration !== '—' && <div className="text-[10px] text-slate-600">· {event.duration}</div>}
                            </div>
                            <div className="flex items-center gap-1 mt-1.5">
                              {event.attendees.slice(0, 3).map(a => (
                                <div key={a} className="w-4 h-4 rounded-full bg-brand-primary/20 border border-brand-primary/30 flex items-center justify-center text-[8px] text-brand-primary font-bold" title={a}>{a[0]}</div>
                              ))}
                              {event.attendees.length > 3 && <span className="text-[9px] text-slate-600">+{event.attendees.length - 3}</span>}
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-8">
                  <Calendar size={28} className="text-slate-700 mx-auto mb-2" />
                  <p className="text-xs text-slate-600">No events on this day</p>
                  <button onClick={() => setShowAddEvent(true)} className="text-xs text-brand-primary hover:underline mt-2">Add an event</button>
                </div>
              )}
            </div>

            {/* Tasks */}
            <div className="card p-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-slate-200">Tasks</h3>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] text-slate-500">{pendingTasks.length} pending</span>
                  <button onClick={() => setShowAddTask(true)} className="btn-ghost p-1 rounded-[6px]"><Plus size={13} /></button>
                </div>
              </div>
              <div className="space-y-2">
                {pendingTasks.map(task => (
                  <div key={task.id} className="flex items-start gap-2.5 p-2.5 rounded-[8px] hover:bg-brand-bg transition-colors group">
                    <button onClick={() => toggleTask(task.id)} className="mt-0.5 flex-shrink-0">
                      <Circle size={15} className="text-slate-600 group-hover:text-brand-primary transition-colors" />
                    </button>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-slate-300 leading-snug">{task.title}</p>
                      {task.leadName && <p className="text-[10px] text-slate-600 mt-0.5">{task.leadName}</p>}
                      <div className="flex items-center gap-2 mt-1">
                        <span className={cn('text-[10px] font-semibold', task.priority === 'urgent' ? 'text-red-400' : task.priority === 'high' ? 'text-amber-400' : 'text-slate-500')}>{task.priority}</span>
                        <div className="flex items-center gap-1 text-[10px] text-slate-600"><Clock size={9} />Due {task.dueDate}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {completedTasks.length > 0 && (
                <div className="mt-3 pt-3 border-t border-brand-border">
                  <p className="text-[10px] text-slate-600 uppercase tracking-wider font-semibold mb-2">Completed ({completedTasks.length})</p>
                  <div className="space-y-2">
                    {completedTasks.map(task => (
                      <div key={task.id} className="flex items-center gap-2.5 p-2 opacity-50">
                        <button onClick={() => toggleTask(task.id)}>
                          <CheckCircle2 size={15} className="text-green-400 flex-shrink-0" />
                        </button>
                        <span className="text-xs text-slate-500 line-through flex-1 truncate">{task.title}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Quick stats */}
            <div className="card p-4">
              <h3 className="text-sm font-semibold text-slate-200 mb-3">This Month</h3>
              <div className="space-y-3">
                {[
                  { label: 'Follow-ups', value: '12', icon: Phone, color: 'text-green-400', bg: 'bg-green-400/10' },
                  { label: 'Meetings', value: '8', icon: Users, color: 'text-purple-400', bg: 'bg-purple-400/10' },
                  { label: 'Emails Sent', value: '47', icon: Mail, color: 'text-blue-400', bg: 'bg-blue-400/10' },
                  { label: 'Tasks Done', value: String(completedTasks.length), icon: CheckCircle2, color: 'text-brand-primary', bg: 'bg-brand-primary/10' },
                ].map(s => {
                  const Icon = s.icon;
                  return (
                    <div key={s.label} className="flex items-center gap-3">
                      <div className={cn('w-7 h-7 rounded-[8px] flex items-center justify-center flex-shrink-0', s.bg)}>
                        <Icon size={13} className={s.color} />
                      </div>
                      <span className="text-xs text-slate-400 flex-1">{s.label}</span>
                      <span className="text-sm font-bold text-slate-200">{s.value}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Add Task Modal */}
      <Modal isOpen={showAddTask} onClose={() => setShowAddTask(false)} title="Create Task">
        <div className="space-y-4">
          <div>
            <label className="text-xs font-medium text-slate-400 mb-1.5 block">Task Title *</label>
            <input className="input" placeholder="e.g. Follow up with Elena Vasquez" value={newTask.title} onChange={e => setNewTask(p => ({...p, title: e.target.value}))} autoFocus />
          </div>
          <div>
            <label className="text-xs font-medium text-slate-400 mb-1.5 block">Description</label>
            <textarea className="input resize-none" rows={2} placeholder="Additional details…" value={newTask.description} onChange={e => setNewTask(p => ({...p, description: e.target.value}))} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-medium text-slate-400 mb-1.5 block">Priority</label>
              <select className="input" value={newTask.priority} onChange={e => setNewTask(p => ({...p, priority: e.target.value as LeadPriority}))}>
                {['low','medium','high','urgent'].map(v => <option key={v} value={v} className="capitalize">{v}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs font-medium text-slate-400 mb-1.5 block">Due Date</label>
              <input type="date" className="input" value={newTask.dueDate} onChange={e => setNewTask(p => ({...p, dueDate: e.target.value}))} />
            </div>
          </div>
        </div>
        <div className="flex justify-end gap-3 mt-5 pt-4 border-t border-brand-border">
          <button onClick={() => setShowAddTask(false)} className="btn-secondary">Cancel</button>
          <button onClick={handleAddTask} className="btn-primary flex items-center gap-1.5"><Plus size={13} />Create Task</button>
        </div>
      </Modal>

      {/* Add Event Modal */}
      <Modal isOpen={showAddEvent} onClose={() => setShowAddEvent(false)} title="Schedule Event">
        <div className="space-y-4">
          <div>
            <label className="text-xs font-medium text-slate-400 mb-1.5 block">Event Title *</label>
            <input className="input" placeholder="e.g. Discovery call with Nexus Tech" autoFocus />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-medium text-slate-400 mb-1.5 block">Date</label>
              <input type="date" className="input" defaultValue="2024-12-22" />
            </div>
            <div>
              <label className="text-xs font-medium text-slate-400 mb-1.5 block">Time</label>
              <input type="time" className="input" defaultValue="10:00" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-medium text-slate-400 mb-1.5 block">Type</label>
              <select className="input">
                <option>Call</option>
                <option>Meeting</option>
                <option>Email</option>
                <option>Demo</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-medium text-slate-400 mb-1.5 block">Duration</label>
              <select className="input">
                <option>30 minutes</option>
                <option>45 minutes</option>
                <option>1 hour</option>
                <option>1.5 hours</option>
                <option>2 hours</option>
              </select>
            </div>
          </div>
          <div>
            <label className="text-xs font-medium text-slate-400 mb-1.5 block">Notes</label>
            <textarea className="input resize-none" rows={2} placeholder="Meeting agenda or notes…" />
          </div>
        </div>
        <div className="flex justify-end gap-3 mt-5 pt-4 border-t border-brand-border">
          <button onClick={() => setShowAddEvent(false)} className="btn-secondary">Cancel</button>
          <button onClick={() => { setShowAddEvent(false); addToast({ type: 'success', title: 'Event Scheduled', message: 'Event added to your calendar' }); }} className="btn-primary flex items-center gap-1.5"><Calendar size={13} />Schedule</button>
        </div>
      </Modal>
    </div>
  );
}
