'use client';

import React, { useState, useEffect } from 'react';
import { ArrowLeft, Plus, Ban, Pause, Loader2, Save, CheckCircle2, Edit2, Trash2 } from 'lucide-react';
import { workflowApi } from '../../services/api';
import { WorkflowSummary, WorkflowDetails } from '../../types';
import { WorkflowCanvas } from './WorkflowCanvas';

export function WorkflowBuilderView() {
  const [workflows, setWorkflows] = useState<WorkflowSummary[]>([]);
  const [activeWorkflowId, setActiveWorkflowId] = useState<string | null>(null);
  const [activeWorkflow, setActiveWorkflow] = useState<WorkflowDetails | null>(null);
  const [loadingList, setLoadingList] = useState(true);
  const [loadingDetails, setLoadingDetails] = useState(false);

  useEffect(() => {
    const loadWorkflows = async () => {
      try {
        const data = await workflowApi.getWorkflows();
        setWorkflows(data);
        if (data.length > 0) {
          setActiveWorkflowId(data[0].id);
        }
      } catch (err) {
        console.error('Failed to load workflows', err);
      } finally {
        setLoadingList(false);
      }
    };
    loadWorkflows();
  }, []);

  useEffect(() => {
    if (!activeWorkflowId) return;
    
    // Check if it's a new unsaved workflow
    if (activeWorkflowId.startsWith('wf-new-')) {
      const newWf = workflows.find(w => w.id === activeWorkflowId);
      if (newWf) {
        setActiveWorkflow({ ...newWf, nodes: [] });
      }
      return;
    }

    const loadDetails = async () => {
      setLoadingDetails(true);
      try {
        const details = await workflowApi.getWorkflowById(activeWorkflowId);
        setActiveWorkflow(details);
      } catch (err) {
        console.error('Failed to load workflow details', err);
      } finally {
        setLoadingDetails(false);
      }
    };
    loadDetails();
  }, [activeWorkflowId]);

  const handleNewWorkflow = async () => {
    try {
      const created = await workflowApi.createWorkflow({
        name: 'Untitled Workflow',
        triggerType: 'manual',
        isActive: false
      });
      setWorkflows([created, ...workflows]);
      setActiveWorkflowId(created.id);
    } catch (err) {
      console.error('Failed to create workflow', err);
    }
  };

  const handleStatusChange = async (newStatus: 'ACTIVE' | 'PAUSED' | 'DRAFT') => {
    if (!activeWorkflowId || activeWorkflowId.startsWith('wf-new-')) return;
    try {
      const updated = await workflowApi.updateWorkflow(activeWorkflowId, { status: newStatus.toLowerCase() });
      setActiveWorkflow({ ...activeWorkflow!, status: updated.status as any });
      setWorkflows(workflows.map(w => w.id === activeWorkflowId ? { ...w, status: updated.status as any } : w));
    } catch (err) {
      console.error('Failed to update workflow status', err);
    }
  };

  const handleSaveWorkflow = async () => {
    if (!activeWorkflow) return;
    try {
      // Map the UI friendly trigger label to the internal backend identifier
      let resolvedTriggerType = activeWorkflow.triggerType || 'manual';
      
      const triggerNode = activeWorkflow.nodes.find(n => n.type === 'trigger');
      const label = activeWorkflow.triggerSummaryLabel || triggerNode?.subtitle || '';
      
      if (label.includes('Deal Stage Changed')) resolvedTriggerType = 'deal_stage_changed';
      else if (label.includes('New Deal Created')) resolvedTriggerType = 'new_deal_created';
      else if (label.includes('Deal Amount > $10K')) resolvedTriggerType = 'deal_amount_above_10k';
      else if (label.includes('Deal Amount > $50K')) resolvedTriggerType = 'deal_amount_above_50k';

      const isNew = !workflows.find(w => w.id === activeWorkflow.id);
      
      const payload = {
        name: activeWorkflow.name,
        triggerType: resolvedTriggerType,
        status: activeWorkflow.status === 'ACTIVE' ? 'active' : 'paused',
        triggerConditions: { label },
        definition: { steps: activeWorkflow.nodes } 
      };

      let updated;
      if (isNew) {
        updated = await workflowApi.createWorkflow(payload);
        setWorkflows([...workflows, { ...updated, status: updated.status as any, subtitle: label }]);
        setActiveWorkflow({ ...activeWorkflow, id: updated.id, status: updated.status as any, triggerSummaryLabel: label });
      } else {
        updated = await workflowApi.updateWorkflow(activeWorkflow.id, payload);
        setActiveWorkflow({ ...activeWorkflow, status: updated.status as any, triggerSummaryLabel: label });
        setWorkflows(workflows.map(w => w.id === activeWorkflow.id ? { ...w, status: updated.status as any, subtitle: label } : w));
      }

      alert('Workflow saved successfully!');
    } catch (err) {
      console.error('Failed to save workflow', err);
      alert('Failed to save workflow');
    }
  };

  const handleDeleteWorkflow = async (e: React.MouseEvent, wfId: string) => {
    e.stopPropagation();
    if (!window.confirm('Are you sure you want to delete this workflow?')) return;
    try {
      if (!wfId.startsWith('wf-new-')) {
        await workflowApi.deleteWorkflow(wfId);
      }
      setWorkflows(workflows.filter(w => w.id !== wfId));
      if (activeWorkflowId === wfId) {
        setActiveWorkflowId(workflows.find(w => w.id !== wfId)?.id || null);
        if (!workflows.find(w => w.id !== wfId)) {
           setActiveWorkflow(null);
        }
      }
    } catch (err) {
      console.error('Failed to delete workflow', err);
      alert('Failed to delete workflow');
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-4rem)] bg-slate-50">
      {/* Top Header */}
      <div className="px-6 py-4 bg-white border-b border-slate-200 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button onClick={() => window.history.back()} className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
            <ArrowLeft className="w-5 h-5 text-slate-600" />
          </button>
          <div>
            <div className="text-sm text-slate-500 mb-1">
              Dashboard / <span className="text-slate-900">Workflow Builder</span>
            </div>
            <h1 className="text-2xl font-bold text-slate-900 font-serif mb-1">Workflow Builder</h1>
          <div className="text-sm text-slate-500 flex items-center gap-2">
            {activeWorkflow ? (
              <div className="flex items-center group bg-slate-100 px-2 py-1 rounded border border-transparent hover:border-slate-300 transition-colors">
                <input 
                  type="text"
                  value={activeWorkflow.name}
                  onChange={(e) => {
                    const updated = { ...activeWorkflow, name: e.target.value };
                    setActiveWorkflow(updated);
                    setWorkflows(workflows.map(w => w.id === updated.id ? { ...w, name: updated.name } : w));
                  }}
                  className="bg-transparent border-none focus:outline-none text-slate-800 font-bold px-1 transition-colors w-48"
                  placeholder="Workflow Name"
                />
                <Edit2 className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-500 transition-colors" />
              </div>
            ) : (
              <span>Loading...</span>
            )}
            <span>•</span>
            <span>Status:</span>
            <span className={`px-2 py-0.5 rounded text-xs font-medium uppercase tracking-wider ${
              activeWorkflow?.status === 'ACTIVE' ? 'bg-emerald-100 text-emerald-700' : 
              activeWorkflow?.status === 'PAUSED' ? 'bg-amber-100 text-amber-700' : 
              'bg-slate-200 text-slate-600'
            }`}>
              {activeWorkflow?.status || 'N/A'}
            </span>
            <span>•</span>
            <span>Last edited: {activeWorkflow?.lastEdited || 'N/A'}</span>
          </div>
        </div>
        </div>
        
        <div className="flex items-center gap-3">
          <button 
            onClick={handleSaveWorkflow}
            disabled={!activeWorkflow}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white hover:bg-blue-700 rounded-lg text-sm font-medium transition-colors disabled:opacity-50"
          >
            <Save className="w-4 h-4" /> Save Workflow
          </button>
          <button 
            onClick={() => handleStatusChange('ACTIVE')}
            disabled={!activeWorkflow || activeWorkflow.status === 'ACTIVE'}
            className="flex items-center gap-2 px-4 py-2 bg-emerald-50 text-emerald-600 border border-emerald-200 hover:bg-emerald-100 rounded-lg text-sm font-medium transition-colors disabled:opacity-50"
          >
            <CheckCircle2 className="w-4 h-4" /> Activate
          </button>
          {/* Pause button hidden as per request */}
          <button 
            onClick={() => handleStatusChange('DRAFT')}
            disabled={!activeWorkflow || activeWorkflow.status === 'DRAFT'}
            className="flex items-center gap-2 px-4 py-2 bg-rose-50 text-rose-600 border border-rose-200 hover:bg-rose-100 rounded-lg text-sm font-medium transition-colors disabled:opacity-50"
          >
            <Ban className="w-4 h-4" /> Deactivate
          </button>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden p-6 gap-6">
        {/* Left Sidebar - Workflow List */}
        <div className="w-80 bg-white rounded-xl border border-slate-200 shadow-sm flex flex-col">
          <div className="p-4 border-b border-slate-200 flex items-center justify-between">
            <h2 className="font-bold text-slate-900">All Workflows</h2>
            <button onClick={handleNewWorkflow} className="bg-blue-600 hover:bg-blue-700 text-white p-1.5 rounded-lg flex items-center gap-1 text-xs font-medium transition-colors">
              <Plus className="w-3.5 h-3.5" /> New Workflow
            </button>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {loadingList ? (
              <div className="flex justify-center p-4"><Loader2 className="w-6 h-6 animate-spin text-slate-400" /></div>
            ) : workflows.map((wf) => (
              <div 
                key={wf.id}
                onClick={() => setActiveWorkflowId(wf.id)}
                className={`p-4 rounded-lg border cursor-pointer transition-colors ${
                  activeWorkflowId === wf.id 
                    ? 'bg-blue-50 border-blue-200' 
                    : 'bg-white border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="flex justify-between items-start mb-1">
                  <div className="font-medium text-slate-900">{wf.name}</div>
                  <button onClick={(e) => handleDeleteWorkflow(e, wf.id)} className="text-slate-400 hover:text-red-500 transition-colors p-1" title="Delete Workflow">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <span>{wf.subtitle || 'No trigger'}</span>
                  <span>•</span>
                  <span className={`px-2 py-0.5 rounded font-medium uppercase tracking-wider ${
                    wf.status === 'ACTIVE' ? 'bg-emerald-100 text-emerald-700' : 
                    wf.status === 'PAUSED' ? 'bg-amber-100 text-amber-700' : 
                    'bg-slate-200 text-slate-600'
                  }`}>
                    {wf.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Canvas */}
        {loadingDetails ? (
          <div className="flex-1 flex justify-center items-center bg-white rounded-xl border border-slate-200">
            <Loader2 className="w-8 h-8 animate-spin text-slate-400" />
          </div>
        ) : activeWorkflow ? (
          <WorkflowCanvas 
            workflow={activeWorkflow} 
            onChange={(updatedWf) => setActiveWorkflow(updatedWf)}
          />
        ) : (
          <div className="flex-1 flex justify-center items-center bg-white rounded-xl border border-slate-200 text-slate-500">
            Select a workflow
          </div>
        )}
      </div>
    </div>
  );
}
