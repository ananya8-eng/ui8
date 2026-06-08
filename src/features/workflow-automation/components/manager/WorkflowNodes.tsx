import React from 'react';
import { Zap, GitBranch, CheckSquare, CheckCircle, RefreshCcw, Flag, Trash2, Plus, ChevronDown, Mail, UserPlus, MessageSquare, CalendarDays } from 'lucide-react';
import { WorkflowNode } from '../../types';

export const DownArrow = () => (
  <div className="flex justify-center my-2">
    <div className="h-6 border-l-2 border-slate-300 relative">
      <div className="absolute -bottom-1 -left-[7px] text-slate-400">
        <ChevronDown className="w-4 h-4" />
      </div>
    </div>
  </div>
);

export const TriggerSummaryNode = ({ node, onClick }: { node: WorkflowNode, onClick: () => void }) => (
  <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 flex items-center justify-between cursor-pointer hover:bg-blue-100 transition-colors" onClick={onClick}>
    <div className="flex items-center gap-2 text-blue-700 text-sm font-medium">
      <Zap className="w-4 h-4" />
      <span>Trigger: {node.title}</span>
    </div>
    <button className="bg-blue-100 border border-blue-200 text-blue-700 text-xs px-3 py-1 rounded hover:bg-blue-200">
      Edit
    </button>
  </div>
);

export const TriggerNode = ({ node, onClick }: { node: WorkflowNode; onClick?: () => void }) => (
  <div className="bg-emerald-50 border border-emerald-300 rounded-lg p-4 cursor-pointer hover:shadow-md transition-shadow" onClick={onClick}>
    <div className="flex items-center gap-2 text-emerald-600 font-bold text-xs uppercase tracking-wider mb-2">
      <Zap className="w-4 h-4" /> TRIGGER
    </div>
    <div className="font-medium text-slate-800 mb-2">
      {node.title.includes('•') ? (
        <>{node.title.split('•')[0]} <span className="text-slate-500 font-normal">• {node.title.split('•')[1]}</span></>
      ) : (
        <>{node.title}</>
      )}
    </div>
    <div className="flex items-center gap-3">
      <span className="text-emerald-600 font-medium text-sm">{node.subtitle}</span>
      {node.config?.filterActive && (
        <span className="bg-slate-200 text-slate-600 text-xs px-2 py-0.5 rounded border border-slate-300">
          Filter active
        </span>
      )}
    </div>
  </div>
);

export const BranchNode = ({ node, onClick }: { node: WorkflowNode; onClick?: () => void }) => (
  <div className="bg-purple-50 border border-purple-300 rounded-lg p-5 cursor-pointer hover:shadow-md transition-shadow" onClick={onClick}>
    <div className="flex items-center gap-2 text-purple-600 font-bold text-xs uppercase tracking-wider mb-4">
      <GitBranch className="w-4 h-4" /> BRANCH NODE <span className="text-purple-400 font-normal normal-case ml-2">{node.subtitle}</span>
    </div>
    <div className="font-medium text-slate-800 mb-4">{node.title}</div>
    
    {node.config?.branches?.map((branch: any) => (
      <div key={branch.id} className="flex flex-col gap-3 ml-4 mb-4">
        {branch.conditions.map((cond: any, idx: number) => (
          <div key={idx} className="flex items-center gap-2">
            {cond.logical ? (
              <span className="bg-purple-100 text-purple-700 text-xs font-semibold px-2 py-1 rounded">{cond.logical}</span>
            ) : (
              <span className="text-purple-600 font-medium text-sm w-16">{branch.name}:</span>
            )}
            <select className="bg-white border border-slate-200 rounded px-2 py-1.5 text-sm" defaultValue={cond.field}>
              <option>{cond.field}</option>
            </select>
            <select className="bg-white border border-slate-200 rounded px-2 py-1.5 text-sm" defaultValue={cond.operator}>
              <option>{cond.operator}</option>
            </select>
            <input type="text" className="bg-white border border-slate-200 rounded px-2 py-1.5 text-sm w-24" defaultValue={cond.value} />
            <button className="text-red-400 hover:text-red-600 p-1 bg-white border border-slate-200 rounded">
              <Trash2 className="w-4 h-4" />
            </button>
            {idx === 0 && (
              <div className="ml-4 flex items-center gap-2">
                <span className="text-purple-600 font-medium text-sm">Assign:</span>
                <select className="bg-white border border-slate-200 rounded px-2 py-1.5 text-sm font-medium" defaultValue={branch.assignTo}>
                  <option>{branch.assignTo}</option>
                </select>
              </div>
            )}
          </div>
        ))}
        <button className="flex items-center gap-1 text-purple-600 font-medium text-sm bg-white border border-purple-200 rounded px-3 py-1.5 w-fit hover:bg-purple-100 transition-colors">
          <Plus className="w-4 h-4" /> Add Condition
        </button>
      </div>
    ))}

    <div className="mt-4 pt-4 border-t border-purple-200 flex items-center gap-2">
      <span className="text-purple-600 font-medium text-sm">Fallback:</span>
      <span className="text-slate-500 text-sm">{node.config?.fallback}</span>
    </div>
  </div>
);

export const TaskNode = ({ node, onClick }: { node: WorkflowNode; onClick?: () => void }) => {
  let Icon = CheckSquare;
  let bgClass = "bg-blue-50";
  let borderClass = "border-blue-300";
  let textClass = "text-blue-700";
  let badgeText = node.config?.badge;
  
  const typeStr = (node as any).stepType || node.type;

  if (typeStr === 'email_compose') {
    Icon = Mail;
    bgClass = "bg-blue-50";
    borderClass = "border-blue-300";
    textClass = "text-blue-700";
    badgeText = "⚡ Auto";
  } else if (typeStr === 'whatsapp_message') {
    Icon = MessageSquare;
    bgClass = "bg-emerald-50";
    borderClass = "border-emerald-300";
    textClass = "text-emerald-700";
  } else if (typeStr === 'schedule_meeting') {
    Icon = CalendarDays;
    bgClass = "bg-purple-50";
    borderClass = "border-purple-300";
    textClass = "text-purple-700";
  } else if (typeStr === 'create_todo' || typeStr === 'create_task') {
    Icon = CheckSquare;
    bgClass = "bg-amber-50";
    borderClass = "border-amber-300";
    textClass = "text-amber-700";
  }

  return (
    <div className={`${bgClass} border ${borderClass} rounded-lg p-3 flex items-center justify-between cursor-pointer hover:shadow-md transition-shadow`} onClick={onClick}>
      <div className={`flex items-center gap-2 ${textClass} font-medium text-sm`}>
        <Icon className="w-4 h-4" />
        <span>{node.title}</span>
      </div>
      <div className="flex gap-2">
        {node.config?.priority === 'High' && (
          <span className="bg-red-100 text-red-600 border border-red-200 text-xs px-2 py-0.5 rounded font-medium">High</span>
        )}
        {badgeText && node.config?.priority !== 'High' && (
          <span className={`bg-white text-slate-600 border ${borderClass} text-xs px-2 py-0.5 rounded font-bold`}>{badgeText}</span>
        )}
      </div>
    </div>
  );
};

export const ApprovalNode = ({ node, onClick }: { node: WorkflowNode; onClick?: () => void }) => (
  <div className="bg-amber-50 border border-amber-300 rounded-lg p-3 flex items-center justify-between cursor-pointer hover:shadow-md transition-shadow" onClick={onClick}>
    <div className="flex items-center gap-2 text-amber-600 font-medium text-sm">
      <CheckCircle className="w-4 h-4" />
      <span>{node.title}</span>
    </div>
    <span className="bg-amber-100 text-amber-700 border border-amber-200 text-xs px-2 py-0.5 rounded font-medium">
      {node.config?.badge}
    </span>
  </div>
);

export const CrmUpdateNode = ({ node, onClick }: { node: WorkflowNode; onClick?: () => void }) => (
  <div className="bg-emerald-50 border border-emerald-300 rounded-lg p-3 flex items-center justify-between cursor-pointer hover:shadow-md transition-shadow" onClick={onClick}>
    <div className="flex items-center gap-2 text-emerald-600 font-medium text-sm">
      <RefreshCcw className="w-4 h-4" />
      <span>{node.title}</span>
    </div>
    <span className="bg-emerald-100 text-emerald-700 border border-emerald-200 text-xs px-2 py-0.5 rounded font-medium">
      {node.config?.badge}
    </span>
  </div>
);

export const EndNode = ({ node, onClick }: { node: WorkflowNode; onClick?: () => void }) => (
  <div className="bg-slate-100 border border-slate-300 rounded-lg p-3 flex items-center justify-between text-slate-500 cursor-pointer hover:shadow-md transition-shadow" onClick={onClick}>
    <div className="flex items-center gap-2 font-medium text-sm">
      <Flag className="w-4 h-4" />
      <span>{node.title}</span>
    </div>
    <span className="bg-slate-200 text-slate-600 border border-slate-300 text-xs px-2 py-0.5 rounded">
      {node.config?.badge}
    </span>
  </div>
);
