import React, { useState } from 'react';
import { Zap, X } from 'lucide-react';

interface TriggerConfigModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave?: (triggerLabel: string) => void;
  workflowName: string;
}

export function TriggerConfigModal({ isOpen, onClose, onSave, workflowName }: TriggerConfigModalProps) {
  const [selectedTriggers, setSelectedTriggers] = useState<string[]>(['Form Submission']);

  if (!isOpen) return null;

  const handleToggle = (val: string) => {
    setSelectedTriggers(prev => 
      prev.includes(val) ? prev.filter(x => x !== val) : [...prev, val]
    );
  };

  const handleSave = () => {
    if (onSave) {
      const label = selectedTriggers.length > 0 ? selectedTriggers.join(' + ') : 'Manual Trigger';
      onSave(label);
    } else {
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-[#0f111a] rounded-xl w-full max-w-2xl border border-slate-800 shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="p-6 border-b border-slate-800 flex justify-between items-start">
          <div>
            <div className="flex items-center gap-2 text-slate-400 text-sm mb-2">
              <span className="text-blue-500 cursor-pointer hover:underline">Admin Console</span>
              <span>&gt;</span>
              <span className="text-blue-500 cursor-pointer hover:underline">Workflow Hub</span>
              <span>&gt;</span>
              <span>Trigger Config</span>
            </div>
            <h2 className="text-2xl font-bold text-white mb-1">Trigger Configuration</h2>
            <p className="text-slate-400">{workflowName} • SWA-01, SWA-02</p>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="bg-[#1a1d27] rounded-xl border border-slate-800 p-6">
            <div className="flex items-center gap-2 text-white font-bold text-lg mb-6">
              <Zap className="w-5 h-5 text-amber-500" />
              Trigger Type (select one)
            </div>

            <div className="space-y-6">
              {/* Option 1 */}
              <label className="flex items-start gap-4 cursor-pointer group">
                <div className="relative flex items-center pt-1">
                  <input type="radio" name="triggerType" className="peer sr-only" checked={selectedTriggers.includes('Deal Amount > $10K')} onChange={() => setSelectedTriggers(['Deal Amount > $10K'])} />
                  <div className="w-5 h-5 rounded-full border-2 border-slate-600 bg-transparent peer-checked:bg-blue-500 peer-checked:border-blue-500 transition-all flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-white opacity-0 peer-checked:opacity-100 transition-opacity"></div>
                  </div>
                </div>
                <div>
                  <div className="text-white font-medium text-base mb-0.5 group-hover:text-blue-400 transition-colors">Deal Amount &gt; $10K</div>
                  <div className="text-slate-400 text-sm">Fires when any deal's amount exceeds $10,000</div>
                </div>
              </label>

              {/* Option 2 */}
              <label className="flex items-start gap-4 cursor-pointer group">
                <div className="relative flex items-center pt-1">
                  <input type="radio" name="triggerType" className="peer sr-only" checked={selectedTriggers.includes('Deal Amount > $50K')} onChange={() => setSelectedTriggers(['Deal Amount > $50K'])} />
                  <div className="w-5 h-5 rounded-full border-2 border-slate-600 bg-transparent peer-checked:bg-blue-500 peer-checked:border-blue-500 transition-all flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-white opacity-0 peer-checked:opacity-100 transition-opacity"></div>
                  </div>
                </div>
                <div>
                  <div className="text-white font-medium text-base mb-0.5 group-hover:text-blue-400 transition-colors">Deal Amount &gt; $50K</div>
                  <div className="text-slate-400 text-sm">Fires when any deal's amount exceeds $50,000</div>
                </div>
              </label>

              {/* Option 3 */}
              <label className="flex items-start gap-4 cursor-pointer group">
                <div className="relative flex items-center pt-1">
                  <input type="radio" name="triggerType" className="peer sr-only" checked={selectedTriggers.includes('Deal Stage Changed')} onChange={() => setSelectedTriggers(['Deal Stage Changed'])} />
                  <div className="w-5 h-5 rounded-full border-2 border-slate-600 bg-transparent peer-checked:bg-blue-500 peer-checked:border-blue-500 transition-all flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-white opacity-0 peer-checked:opacity-100 transition-opacity"></div>
                  </div>
                </div>
                <div>
                  <div className="text-white font-medium text-base mb-0.5 group-hover:text-blue-400 transition-colors">Deal Stage Changed</div>
                  <div className="text-slate-400 text-sm">Fires when a deal moves to a specific pipeline stage</div>
                </div>
              </label>

              {/* Option 4 */}
              <label className="flex items-start gap-4 cursor-pointer group">
                <div className="relative flex items-center pt-1">
                  <input type="radio" name="triggerType" className="peer sr-only" checked={selectedTriggers.includes('New Deal Created')} onChange={() => setSelectedTriggers(['New Deal Created'])} />
                  <div className="w-5 h-5 rounded-full border-2 border-slate-600 bg-transparent peer-checked:bg-blue-500 peer-checked:border-blue-500 transition-all flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-white opacity-0 peer-checked:opacity-100 transition-opacity"></div>
                  </div>
                </div>
                <div>
                  <div className="text-white font-medium text-base mb-0.5 group-hover:text-blue-400 transition-colors">New Deal Created</div>
                  <div className="text-slate-400 text-sm">Fires when a new deal record is created</div>
                </div>
              </label>
            </div>
          </div>
          
          <div className="mt-6 flex justify-end gap-3">
            <button onClick={onClose} className="px-4 py-2 text-slate-300 hover:text-white font-medium transition-colors">Cancel</button>
            <button onClick={handleSave} className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors">Save Configuration</button>
          </div>
        </div>
      </div>
    </div>
  );
}
