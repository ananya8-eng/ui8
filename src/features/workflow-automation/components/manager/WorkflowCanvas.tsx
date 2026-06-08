'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Filter, BarChart3, History, Zap, Mail, MessageSquare, UserPlus, CalendarDays, CheckSquare, Plus, GitBranch, RefreshCcw, MessageCircle } from 'lucide-react';
import { WorkflowDetails } from '../../types';
import { 
  TriggerSummaryNode, 
  TriggerNode, 
  BranchNode, 
  TaskNode, 
  ApprovalNode, 
  CrmUpdateNode, 
  EndNode,
  DownArrow
} from './WorkflowNodes';
import { TriggerConfigModal } from './TriggerConfigModal';
import { ActionConfigModal } from './ActionConfigModal';

export function WorkflowCanvas({ workflow, onChange }: { workflow: WorkflowDetails | null, onChange?: (wf: WorkflowDetails) => void }) {
  const [isTriggerModalOpen, setIsTriggerModalOpen] = useState(false);
  const [isActionMenuOpen, setIsActionMenuOpen] = useState(false);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);

  if (!workflow) {
    return (
      <div className="flex-1 flex items-center justify-center text-slate-400">
        Select a workflow to view its canvas
      </div>
    );
  }

  const renderNode = (node: any, index: number) => {
    let NodeComponent;
    
    switch (node.type) {
      case 'trigger':
        // The first node is typically the summary box, the second is the detailed trigger box.
        // Based on the mockup, we render the summary box first, then a regular trigger node.
        // Actually, the mockup shows a blue Trigger summary node, then a Green trigger node.
        // Let's assume the mock data `node-1` represents the green one, and we manually render the summary above it for now.
        NodeComponent = <TriggerNode node={node} onClick={() => setIsTriggerModalOpen(true)} />;
        break;
      case 'branch':
        NodeComponent = <BranchNode node={node} onClick={() => setSelectedNodeId(node.id)} />;
        break;
      case 'task':
      case 'create_task':
      case 'create_todo':
      case 'email_compose':
      case 'whatsapp_message':
      case 'linkedin_request':
      case 'linkedin_message':
      case 'schedule_meeting':
        NodeComponent = <TaskNode node={node} onClick={() => setSelectedNodeId(node.id)} />;
        break;
      case 'approval':
        NodeComponent = <ApprovalNode node={node} onClick={() => setSelectedNodeId(node.id)} />;
        break;
      case 'crm-update':
        NodeComponent = <CrmUpdateNode node={node} onClick={() => setSelectedNodeId(node.id)} />;
        break;
      case 'end':
        NodeComponent = <EndNode node={node} onClick={() => setSelectedNodeId(node.id)} />;
        break;
      default:
        return null;
    }

    return (
      <React.Fragment key={node.id}>
              <div className="w-full flex justify-center">
                <div className="w-full max-w-md relative group">
                  {NodeComponent}
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-full pl-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button 
                      onClick={() => {
                        if (onChange && workflow) {
                          const newNodes = [...workflow.nodes];
                          newNodes.splice(index, 1);
                          onChange({ ...workflow, nodes: newNodes });
                        }
                      }}
                      className="p-1.5 bg-rose-50 text-rose-500 rounded hover:bg-rose-100 hover:text-rose-700"
                      title="Remove Step"
                    >
                      <Zap className="w-4 h-4 hidden" />
                      <span className="font-bold text-xs">X</span>
                    </button>
                  </div>
                </div>
              </div>
        {index < workflow.nodes.length - 1 && <DownArrow />}
      </React.Fragment>
    );
  };

  return (
    <div className="flex-1 bg-white p-6 rounded-xl shadow-sm border border-slate-200 overflow-y-auto">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-bold text-slate-900 font-serif">Workflow Canvas - {workflow.name}</h2>
        <div className="flex items-center gap-2">
          <Link href={`/workflow-automation/history?workflowId=${workflow.id}`} className="flex items-center gap-1 text-xs font-medium text-slate-600 bg-slate-100 border border-slate-200 px-3 py-1.5 rounded hover:bg-slate-200 transition-colors">
            <History className="w-3 h-3" /> History
          </Link>
        </div>
      </div>

      <div className="max-w-3xl mx-auto flex flex-col items-center">
        {workflow.nodes.length === 0 ? (
          <div className="mt-12 flex flex-col items-center justify-center text-slate-500 border-2 border-dashed border-slate-300 rounded-xl p-12 w-full bg-slate-50">
            <div className="bg-blue-100 p-3 rounded-full mb-4">
              <Zap className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">Start your workflow</h3>
            <p className="text-sm text-center mb-6 max-w-md">Every workflow begins with a trigger. Choose what event should set this automation in motion.</p>
            <button 
              onClick={() => setIsTriggerModalOpen(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-medium transition-colors"
            >
              Add Initial Trigger
            </button>
          </div>
        ) : (
          <>
            {/* Render the top summary trigger node explicitly to match design */}
            {workflow.nodes.length > 0 && workflow.nodes[0].type === 'trigger' && (
              <>
                <TriggerSummaryNode 
                  node={{ 
                    ...workflow.nodes[0], 
                    title: workflow.nodes[0].title.includes('•') 
                      ? `${workflow.nodes[0].title.split('•')[0]} • ${workflow.nodes[0].title.split('•')[1]}`
                      : workflow.nodes[0].title
                  }} 
                  onClick={() => setIsTriggerModalOpen(true)} 
                />
                <DownArrow />
              </>
            )}
            
            {workflow.nodes.map((node, index) => renderNode(node, index))}

            {workflow.nodes.length > 0 && workflow.nodes[workflow.nodes.length - 1].type !== 'end' && (
              <div className="mt-6 relative flex flex-col items-center">
                {!isActionMenuOpen ? (
                  <button 
                    onClick={() => setIsActionMenuOpen(true)}
                    className="bg-white border-2 border-dashed border-slate-300 text-slate-600 hover:text-blue-600 hover:border-blue-400 px-6 py-3 rounded-xl font-medium transition-colors flex items-center gap-2 shadow-sm"
                  >
                    <Plus className="w-4 h-4" /> Add Action
                  </button>
                ) : (
                  <div className="bg-white border border-slate-200 shadow-xl rounded-xl p-4 w-72 flex flex-col gap-2 relative z-10">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-bold text-slate-800 text-sm">Select Action Type</span>
                      <button onClick={() => setIsActionMenuOpen(false)} className="text-slate-400 hover:text-slate-600">
                        <span className="text-xs font-bold font-sans p-1">X</span>
                      </button>
                    </div>
                    
                    {[
                      { type: 'email_compose', icon: Mail, label: 'Send Email (SMTP)', color: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-200' },
                      { type: 'linkedin_message', icon: MessageCircle, label: 'LinkedIn Message', color: 'text-sky-600', bg: 'bg-sky-50', border: 'border-sky-200' },
                      { type: 'whatsapp_message', icon: MessageSquare, label: 'WhatsApp Message', color: 'text-emerald-600', bg: 'bg-emerald-50', border: 'border-emerald-200' },
                      { type: 'create_task', icon: CheckSquare, label: 'Create Task', color: 'text-amber-600', bg: 'bg-amber-50', border: 'border-amber-200' },
                      { type: 'schedule_meeting', icon: CalendarDays, label: 'Schedule Meeting', color: 'text-purple-600', bg: 'bg-purple-50', border: 'border-purple-200' },
                      { type: 'crm-update', icon: RefreshCcw, label: 'CRM Update', color: 'text-rose-600', bg: 'bg-rose-50', border: 'border-rose-200' },
                      { type: 'branch', icon: GitBranch, label: 'Conditional Split', color: 'text-indigo-600', bg: 'bg-indigo-50', border: 'border-indigo-200' },
                      { type: 'end', icon: Zap, label: 'End Workflow', color: 'text-slate-600', bg: 'bg-slate-100', border: 'border-slate-300' }
                    ].map(action => (
                      <button
                        key={action.type}
                        onClick={() => {
                          if (onChange && workflow) {
                            const newNodes = [...workflow.nodes, { 
                              id: `node-${Date.now()}`, 
                              type: action.type, 
                              title: action.type === 'end' ? 'END' : `Action: ${action.label}` 
                            }];
                            onChange({ ...workflow, nodes: newNodes });
                            setIsActionMenuOpen(false);
                          }
                        }}
                        className={`flex items-center gap-3 p-3 rounded-lg border hover:shadow-sm transition-all text-left ${action.bg} ${action.border} hover:opacity-90`}
                      >
                        <action.icon className={`w-5 h-5 ${action.color}`} />
                        <span className={`font-medium text-sm ${action.color}`}>{action.label}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </>
        )}
      </div>

      <TriggerConfigModal 
        isOpen={isTriggerModalOpen} 
        onClose={() => setIsTriggerModalOpen(false)}
        onSave={(label) => {
          if (onChange && workflow) {
            onChange({
              ...workflow,
              nodes: [
                {
                  id: `trigger-${Date.now()}`,
                  type: 'trigger',
                  title: 'Trigger',
                  subtitle: label,
                  config: { filterActive: true }
                }
              ]
            });
          }
          setIsTriggerModalOpen(false);
        }}
        workflowName={workflow.name}
      />

      <ActionConfigModal
        isOpen={selectedNodeId !== null}
        node={workflow?.nodes.find(n => n.id === selectedNodeId) || null}
        onClose={() => setSelectedNodeId(null)}
        onSave={(id, updates) => {
          if (onChange && workflow) {
            onChange({
              ...workflow,
              nodes: workflow.nodes.map(n => n.id === id ? { ...n, ...updates } : n)
            });
          }
        }}
      />
    </div>
  );
}
