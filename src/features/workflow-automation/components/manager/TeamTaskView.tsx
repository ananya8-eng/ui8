'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Download, User, CheckCircle2, Check, FileText, ClipboardList, Loader2, Phone } from 'lucide-react';
import { workflowApi } from '../../services/api';
import { TeamTask } from '../../types';
import { AiEmailComposerModal } from './AiEmailComposerModal';

export function TeamTaskView() {
  const [tasks, setTasks] = useState<TeamTask[]>([]);
  const [workflows, setWorkflows] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedRep, setSelectedRep] = useState('All');
  const [selectedType, setSelectedType] = useState('Task Type');
  
  const [draftTask, setDraftTask] = useState<TeamTask | null>(null);

  useEffect(() => {
    const loadTasks = async () => {
      setLoading(true);
      try {
        const filters: any = {};
        // If we had rep IDs we would pass them, but here we can just fetch all and filter in frontend for simplicity
        // since the API expects userId
        const [taskData, wfData] = await Promise.all([
          workflowApi.getTasks(filters),
          workflowApi.getWorkflows()
        ]);
        setWorkflows(wfData);
        setTasks(taskData);
      } catch (err) {
        console.error('Failed to load team tasks', err);
      } finally {
        setLoading(false);
      }
    };
    loadTasks();
  }, []);

  const handleTaskSuccess = () => {
    // Reload tasks on completion
    setLoading(true);
    workflowApi.getTasks({}).then(setTasks).catch(console.error).finally(() => setLoading(false));
  };

  const getTaskIcon = (type: string) => {
    switch (type.toLowerCase()) {
      case 'call': return <Phone className="w-4 h-4" />;
      case 'quote': return <FileText className="w-4 h-4" />;
      case 'approval': return <ClipboardList className="w-4 h-4" />;
      default: return <Check className="w-4 h-4" />;
    }
  };

  const filteredTasks = tasks.filter(task => {
    if (selectedRep !== 'All' && task.repName !== selectedRep) return false;
    if (selectedType !== 'Task Type' && task.taskType !== selectedType) return false;
    return true;
  });

  const reps = Array.from(new Set(tasks.map(t => t.repName)));
  const types = Array.from(new Set(tasks.map(t => t.taskType)));

  return (
    <div className="p-6 max-w-7xl mx-auto min-h-screen">
      {/* Header */}
      <div className="flex items-start justify-between mb-8">
        <div>
          <div className="flex items-center gap-2 text-sm text-slate-500 mb-2">
            <span>Dashboard</span>
            <span>/</span>
            <Link href="/workflow-automation" className="hover:text-slate-900 transition-colors">
              Workflow Builder
            </Link>
          </div>
          <h1 className="text-3xl font-bold text-slate-900 font-serif mb-1">Team Task</h1>
          <p className="text-slate-500 font-medium">All active tasks across your team • Real-time view</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-4 mb-6">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <User className="h-4 w-4 text-slate-400" />
          </div>
          <select 
            value={selectedRep}
            onChange={e => setSelectedRep(e.target.value)}
            className="block w-48 pl-10 pr-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-700 focus:outline-none focus:ring-1 focus:ring-blue-500 appearance-none bg-white font-medium"
          >
            <option>All</option>
            {reps.map(rep => <option key={rep}>{rep}</option>)}
          </select>
        </div>

        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <CheckCircle2 className="h-4 w-4 text-slate-400" />
          </div>
          <select 
            value={selectedType}
            onChange={e => setSelectedType(e.target.value)}
            className="block w-48 pl-10 pr-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-700 focus:outline-none focus:ring-1 focus:ring-blue-500 appearance-none bg-white font-medium"
          >
            <option>Task Type</option>
            {types.map(type => <option key={type}>{type}</option>)}
          </select>
        </div>
      </div>

      {/* Task Table */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[900px]">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/50">
                <th className="py-4 px-6 text-xs font-semibold text-slate-400 uppercase tracking-wider">Rep</th>
                <th className="py-4 px-6 text-xs font-semibold text-slate-400 uppercase tracking-wider">Lead / Deal</th>
                <th className="py-4 px-6 text-xs font-semibold text-slate-400 uppercase tracking-wider">Task Type</th>
                <th className="py-4 px-6 text-xs font-semibold text-slate-400 uppercase tracking-wider">Due</th>
                <th className="py-4 px-6 text-xs font-semibold text-slate-400 uppercase tracking-wider">Status</th>
                <th className="py-4 px-6 text-xs font-semibold text-slate-400 uppercase tracking-wider">Priority</th>
                <th className="py-4 px-6 text-xs font-semibold text-slate-400 uppercase tracking-wider text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-slate-400">
                    <Loader2 className="w-8 h-8 animate-spin mx-auto" />
                  </td>
                </tr>
              ) : filteredTasks.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-slate-500">No tasks match criteria.</td>
                </tr>
              ) : filteredTasks.map((task) => (
                <tr key={task.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-slate-100 text-blue-600 border border-slate-200 flex items-center justify-center text-xs font-bold">
                        {task.repInitials}
                      </div>
                      <span className="text-sm font-medium text-slate-700">{task.repName}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <div className="text-sm font-medium text-blue-500 hover:underline cursor-pointer">{task.leadName}</div>
                    <div className="text-xs text-slate-500 mt-0.5">{task.companyName}</div>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-2 text-sm text-slate-700 font-medium">
                      {getTaskIcon(task.taskType)} {task.taskType}
                    </div>
                    <div className="text-xs text-slate-400 mt-0.5 pl-6">
                      {workflows.find(w => w.id === (task as any).sourceId)?.name ? `Workflow: ${workflows.find(w => w.id === (task as any).sourceId)?.name}` : 'Manual Task'}
                    </div>
                  </td>
                  <td className="py-4 px-6 text-sm text-slate-700 font-medium">{task.dueDate}</td>
                  <td className="py-4 px-6">
                    <span className={`inline-block px-2.5 py-1 rounded text-xs font-bold uppercase tracking-wider ${
                      task.status.color === 'green' ? 'bg-emerald-100 text-emerald-600 border border-emerald-200' :
                      task.status.color === 'blue' ? 'bg-blue-100 text-blue-500 border border-blue-200' :
                      'bg-red-100 text-red-500 border border-red-200'
                    }`}>
                      {task.status.text}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <span className={`text-xs font-bold uppercase tracking-wider ${
                      task.priority.color === 'gray' ? 'text-slate-400' :
                      task.priority.color === 'orange' ? 'text-amber-500' :
                      'text-red-500'
                    }`}>
                      {task.priority.text}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-center">
                    {task.action.color === 'none' ? (
                      <span className="text-slate-300">-</span>
                    ) : (
                      <button 
                        onClick={() => {
                          if (task.action.text.includes('Draft Email')) {
                            setDraftTask(task);
                          } else if (task.action.text.includes('LinkedIn')) {
                            window.open('https://www.linkedin.com', '_blank');
                            workflowApi.updateTask(task.id, { status: 'completed' }).then(() => {
                              workflowApi.getTasks().then(setTasks);
                            }).catch(err => console.error('Failed to complete LinkedIn task', err));
                          } else if (task.taskType === 'WhatsApp' || task.action.text.includes('WhatsApp')) {
                            const taskTitle = (task as any).taskTitle || '';
                            const urlMatch = taskTitle.match(/https:\/\/wa\.me[^\s"']+/);
                            const url = urlMatch ? urlMatch[0] : 'https://web.whatsapp.com/';
                            window.open(url, '_blank');
                            workflowApi.updateTask(task.id, { status: 'completed' }).then(() => {
                              workflowApi.getTasks().then(setTasks);
                            }).catch(err => console.error('Failed to complete WhatsApp task', err));
                          }
                        }}
                        className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                        task.action.color === 'blue' 
                          ? 'bg-blue-100 text-blue-600 hover:bg-blue-200 border border-blue-200'
                          : 'bg-red-100 text-red-600 hover:bg-red-200 border border-red-200'
                      }`}>
                        {task.taskType === 'WhatsApp' ? 'Open WhatsApp' : task.action.text}
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <AiEmailComposerModal 
        isOpen={!!draftTask}
        taskId={draftTask?.id || ''}
        leadName={draftTask?.leadName || 'Contact'}
        onClose={() => setDraftTask(null)}
        onSuccess={handleTaskSuccess}
      />
    </div>
  );
}
