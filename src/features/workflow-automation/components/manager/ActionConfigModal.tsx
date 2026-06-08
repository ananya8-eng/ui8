import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { WorkflowNode } from '../../types';

interface ActionConfigModalProps {
  node: WorkflowNode | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (nodeId: string, updates: any) => void;
}

export function ActionConfigModal({ node, isOpen, onClose, onSave }: ActionConfigModalProps) {
  const [formData, setFormData] = useState<any>({});

  useEffect(() => {
    if (node) {
      setFormData({
        title: node.title,
        subtitle: node.subtitle || '',
        config: node.config || {}
      });
    }
  }, [node]);

  if (!isOpen || !node) return null;

  const handleSave = () => {
    onSave(node.id, formData);
    onClose();
  };

  const typeStr = (node as any).stepType || node.type;

  const isBranch = typeStr === 'branch';
  const isCrmUpdate = typeStr === 'crm-update';
  const isEmail = typeStr === 'email_compose';
  const isWhatsApp = typeStr === 'whatsapp_message';
  const isTask = !isBranch && !isCrmUpdate && !isEmail && !isWhatsApp && typeStr !== 'trigger' && typeStr !== 'end';

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-[#0f111a] rounded-xl w-full max-w-md border border-slate-800 shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="p-4 border-b border-slate-800 flex justify-between items-center">
          <h2 className="text-lg font-bold text-white">Configure Action</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Action Title</label>
            <input 
              type="text" 
              value={formData.title || ''} 
              onChange={e => setFormData({ ...formData, title: e.target.value })}
              className="w-full bg-[#1a1d27] border border-slate-700 rounded-lg px-3 py-2 text-white outline-none focus:border-blue-500"
            />
          </div>

          {isEmail && (
            <>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">To Email Address</label>
                <input 
                  type="text" 
                  value={formData.config?.toEmail || ''} 
                  onChange={e => setFormData({ ...formData, config: { ...formData.config, toEmail: e.target.value } })}
                  className="w-full bg-[#1a1d27] border border-slate-700 rounded-lg px-3 py-2 text-white outline-none focus:border-blue-500"
                  placeholder="{{contact.email}}"
                />
              </div>
            </>
          )}

          {isWhatsApp && (
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">Message Template</label>
              <textarea 
                value={formData.config?.templateText || ''} 
                onChange={e => setFormData({ ...formData, config: { ...formData.config, templateText: e.target.value } })}
                className="w-full bg-[#1a1d27] border border-slate-700 rounded-lg px-3 py-2 text-white outline-none focus:border-blue-500 h-24 resize-none"
                placeholder="Hi there! Just checking in on our last conversation..."
              />
              <p className="text-xs text-slate-500 mt-1">This will generate a wa.me link for the rep to click.</p>
            </div>
          )}

          {(isTask || isWhatsApp) && (
            <>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Assign To</label>
                <select 
                  value={formData.config?.assignTo || 'Auto'} 
                  onChange={e => setFormData({ ...formData, config: { ...formData.config, assignTo: e.target.value } })}
                  className="w-full bg-[#1a1d27] border border-slate-700 rounded-lg px-3 py-2 text-white outline-none focus:border-blue-500"
                >
                  <option value="Auto">Auto (Record Owner)</option>
                  <option value="Specific Rep">Specific Rep (Carlos M.)</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Priority</label>
                <select 
                  value={formData.config?.priority || 'Normal'} 
                  onChange={e => setFormData({ ...formData, config: { ...formData.config, priority: e.target.value } })}
                  className="w-full bg-[#1a1d27] border border-slate-700 rounded-lg px-3 py-2 text-white outline-none focus:border-blue-500"
                >
                  <option value="Normal">Normal</option>
                  <option value="High">High</option>
                </select>
              </div>
            </>
          )}

          {isBranch && (
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">Condition</label>
              <select 
                value={formData.subtitle || ''} 
                onChange={e => setFormData({ ...formData, subtitle: e.target.value })}
                className="w-full bg-[#1a1d27] border border-slate-700 rounded-lg px-3 py-2 text-white outline-none focus:border-blue-500"
              >
                <option value="">Select Condition</option>
                <option value="Deal Amount > $10k">Deal Amount &gt; $10k</option>
                <option value="Deal Amount > $50k">Deal Amount &gt; $50k</option>
                <option value="Deal Amount > $100k">Deal Amount &gt; $100k</option>
                <option value="Deal Stage is Closed Won">Deal Stage is Closed Won</option>
                <option value="Deal Stage is Negotiation">Deal Stage is Negotiation</option>
                <option value="Region is North America">Region is North America</option>
                <option value="Industry is Technology">Industry is Technology</option>
              </select>
            </div>
          )}

          {isCrmUpdate && (
            <>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Field to Update</label>
                <select 
                  value={formData.config?.field || 'Deal Stage'}
                  onChange={e => setFormData({ ...formData, config: { ...formData.config, field: e.target.value } })}
                  className="w-full bg-[#1a1d27] border border-slate-700 rounded-lg px-3 py-2 text-white outline-none focus:border-blue-500"
                >
                  <option value="Deal Stage">Deal Stage</option>
                  <option value="Deal Amount">Deal Amount</option>
                  <option value="Owner">Owner</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">New Value</label>
                <input 
                  type="text" 
                  value={formData.config?.value || ''} 
                  onChange={e => setFormData({ ...formData, config: { ...formData.config, value: e.target.value } })}
                  className="w-full bg-[#1a1d27] border border-slate-700 rounded-lg px-3 py-2 text-white outline-none focus:border-blue-500"
                />
              </div>
            </>
          )}
        </div>
        
        <div className="p-4 border-t border-slate-800 flex justify-end gap-3">
          <button onClick={onClose} className="px-4 py-2 text-slate-300 hover:text-white font-medium transition-colors">Cancel</button>
          <button onClick={handleSave} className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors">Save</button>
        </div>
      </div>
    </div>
  );
}
