'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Loader2, ArrowLeft } from 'lucide-react';
import { workflowApi } from '../../services/api';
import { HistoryEvent, WorkflowSummary } from '../../types';

export function ExecutionHistoryView() {
  const [events, setEvents] = useState<HistoryEvent[]>([]);
  const [workflow, setWorkflow] = useState<WorkflowSummary | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        const wfs = await workflowApi.getWorkflows();
        if (wfs.length > 0) {
          const urlParams = new URLSearchParams(window.location.search);
          const wfId = urlParams.get('workflowId');
          const selectedWf = wfId ? wfs.find(w => w.id === wfId) || wfs[0] : wfs[0];
          setWorkflow(selectedWf);
          const runs = await workflowApi.getWorkflowRuns(selectedWf.id);
          const allEvents = runs.flatMap((run: any) => {
            const events = run.historyEvents || [];
            return events.map((ev: any, idx: number) => ({
              ...ev,
              isPending: run.status?.includes('paused') && idx === events.length - 1
            }));
          });
          setEvents(allEvents);
        }
      } catch (err) {
        console.error('Failed to load execution history', err);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  return (
    <div className="p-6 max-w-5xl mx-auto min-h-screen">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 text-sm text-slate-500 mb-2">
          <span>Dashboard</span>
          <span>/</span>
          <Link href="/workflow-automation/builder" className="hover:text-slate-900 transition-colors">
            Workflow Builder
          </Link>
        </div>
        <div className="flex items-center gap-4">
          <button onClick={() => window.history.back()} className="p-2 hover:bg-slate-100 rounded-lg transition-colors -ml-2">
            <ArrowLeft className="w-6 h-6 text-slate-600" />
          </button>
          <div>
            <h1 className="text-3xl font-bold text-slate-900 font-serif mb-1">Execution History</h1>
            <p className="text-slate-500 font-medium">{workflow?.name || 'Loading...'} • {new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</p>
          </div>
        </div>
      </div>

      {/* Timeline Card */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8">
        <div className="relative border-l-2 border-slate-200 ml-3 space-y-12 pb-4">
          {loading ? (
            <div className="flex justify-center p-8"><Loader2 className="w-8 h-8 animate-spin text-slate-400" /></div>
          ) : events.length === 0 ? (
            <div className="text-slate-500 p-8 pl-8">No execution history found.</div>
          ) : events.map((event, index) => (
            <div key={`${event.id}-${index}`} className="relative pl-8">
              {/* Timeline Dot */}
              <div 
                className={`absolute -left-[11px] top-1 w-5 h-5 rounded-full border-4 border-white ${
                  event.status === 'error' ? 'bg-red-500' :
                  (event.details?.includes('Waiting') || event.title?.includes('Paused') || event.title?.includes('Created')) ? 'bg-amber-400' :
                  'bg-emerald-500'
                }`}
              />
              
              {/* Content */}
              <div>
                <div className="text-sm font-medium text-slate-400 mb-1">{event.time}</div>
                <h3 className="text-lg font-bold text-slate-800 mb-1">{event.title}</h3>
                <p className="text-sm text-slate-400">{event.details}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
