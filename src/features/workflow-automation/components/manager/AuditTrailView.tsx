'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Search, Calendar, Download, Loader2 } from 'lucide-react';
import { workflowApi } from '../../services/api';
import { AuditLog } from '../../types';

export function AuditTrailView() {
  const [logs, setLogs] = useState<AuditLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [workflowFilter, setWorkflowFilter] = useState('All Workflows');

  useEffect(() => {
    const loadLogs = async () => {
      setLoading(true);
      try {
        const data = await workflowApi.getAuditLogs();
        setLogs(data);
      } catch (err) {
        console.error('Failed to load audit logs:', err);
      } finally {
        setLoading(false);
      }
    };
    loadLogs();
  }, []);

  const workflows = Array.from(new Set(logs.map(log => log.workflow)));
  
  const filteredLogs = logs.filter(log => {
    if (workflowFilter !== 'All Workflows' && log.workflow !== workflowFilter) return false;
    if (searchTerm) {
      const search = searchTerm.toLowerCase();
      return (
        log.leadDeal?.toLowerCase().includes(search) ||
        log.workflow?.toLowerCase().includes(search) ||
        log.actor?.toLowerCase().includes(search) ||
        log.crmChange?.toLowerCase().includes(search) ||
        log.eventType?.toLowerCase().includes(search)
      );
    }
    return true;
  });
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
          <h1 className="text-3xl font-bold text-slate-900 font-serif mb-1">Audit Trail Explorer</h1>
          <p className="text-slate-500 font-medium">Full workflow execution audit • Role: Manager (team scope) • Retained 12 months</p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="col-span-1 md:col-span-2">
            <label className="block text-sm text-slate-500 mb-1">Search</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-slate-400" />
              </div>
              <input 
                type="text" 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="block w-full pl-10 pr-3 py-2 border border-slate-200 rounded-lg text-sm placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-blue-500" 
                placeholder="Lead name, rep, workflow, CRM field..."
              />
            </div>
          </div>
          
          <div>
            <label className="block text-sm text-slate-500 mb-1">Date Range</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Calendar className="h-4 w-4 text-slate-400" />
              </div>
              <select className="block w-full pl-10 pr-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-700 focus:outline-none focus:ring-1 focus:ring-blue-500 appearance-none bg-white">
                <option>Last 7 Days</option>
                <option>Last 30 Days</option>
                <option>This Month</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm text-slate-500 mb-1">Workflow</label>
            <select 
              value={workflowFilter}
              onChange={(e) => setWorkflowFilter(e.target.value)}
              className="block w-full px-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-700 focus:outline-none focus:ring-1 focus:ring-blue-500 appearance-none bg-white"
            >
              <option>All Workflows</option>
              {workflows.map(wf => <option key={wf}>{wf}</option>)}
            </select>
          </div>
        </div>
      </div>

      {/* Info Alert */}
      <div className="bg-blue-50 border border-blue-200 text-blue-700 rounded-lg px-4 py-3 text-sm font-medium mb-6">
        Audit records are tamper-evident and immutable. No edit capability is available at this layer.
      </div>

      {/* Data Table */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr className="border-b border-slate-200 bg-white">
                <th className="py-4 px-6 text-xs font-semibold text-slate-500 uppercase tracking-wider">Timestamp</th>
                <th className="py-4 px-6 text-xs font-semibold text-slate-500 uppercase tracking-wider">Workflow</th>
                <th className="py-4 px-6 text-xs font-semibold text-slate-500 uppercase tracking-wider">Lead / Deal</th>
                <th className="py-4 px-6 text-xs font-semibold text-slate-500 uppercase tracking-wider">Event Type</th>
                <th className="py-4 px-6 text-xs font-semibold text-slate-500 uppercase tracking-wider">Actor</th>
                <th className="py-4 px-6 text-xs font-semibold text-slate-500 uppercase tracking-wider">Outcome</th>
                <th className="py-4 px-6 text-xs font-semibold text-slate-500 uppercase tracking-wider">CRM Change</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-slate-400">
                    <Loader2 className="w-8 h-8 animate-spin mx-auto" />
                  </td>
                </tr>
              ) : filteredLogs.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-slate-500">No logs found.</td>
                </tr>
              ) : filteredLogs.map((log) => (
                <tr key={log.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="py-4 px-6 text-sm text-slate-700 whitespace-nowrap">
                    {new Date(log.timestamp).toLocaleString(undefined, { 
                      month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' 
                    })}
                  </td>
                  <td className="py-4 px-6 text-sm text-slate-700">{log.workflow}</td>
                  <td className="py-4 px-6 text-sm text-slate-700">{log.leadDeal}</td>
                  <td className="py-4 px-6 text-sm text-slate-700">{log.eventType}</td>
                  <td className="py-4 px-6 text-sm text-slate-700">{log.actor}</td>
                  <td className="py-4 px-6 text-sm">
                    {log.outcome.badge ? (
                      <span className={`inline-block px-2 py-0.5 rounded text-xs font-medium ${
                        log.outcome.badge === 'success' ? 'bg-emerald-100 text-emerald-700 border border-emerald-200' :
                        log.outcome.badge === 'error' ? 'bg-red-100 text-red-700 border border-red-200' :
                        'bg-orange-100 text-orange-700 border border-orange-200'
                      }`}>
                        {log.outcome.text}
                      </span>
                    ) : (
                      <span className="text-slate-700">{log.outcome.text}</span>
                    )}
                  </td>
                  <td className="py-4 px-6 text-sm text-slate-700">{log.crmChange || 'None'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
