import React, { useState, useEffect } from 'react';
import { X, Sparkles, Send, Loader2 } from 'lucide-react';
import { workflowApi } from '../../services/api';

interface AiEmailComposerModalProps {
  taskId: string;
  leadName: string;
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export function AiEmailComposerModal({ taskId, leadName, isOpen, onClose, onSuccess }: AiEmailComposerModalProps) {
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');

  useEffect(() => {
    if (isOpen && taskId) {
      setLoading(true);
      workflowApi.draftTaskEmail(taskId)
        .then((draft: any) => {
          setSubject(draft.subject);
          setBody(draft.body);
        })
        .catch(err => {
          console.error('Failed to draft email', err);
        })
        .finally(() => {
          setLoading(false);
        });
    }
  }, [isOpen, taskId]);

  if (!isOpen) return null;

  const handleSend = async () => {
    setSending(true);
    try {
      await workflowApi.sendTaskEmail(taskId, { subject, body });
      onSuccess();
      onClose();
    } catch (err) {
      console.error('Failed to send email', err);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl w-full max-w-2xl shadow-2xl overflow-hidden flex flex-col">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-200 flex justify-between items-center bg-slate-50">
          <div className="flex items-center gap-2">
            <div className="bg-blue-100 p-1.5 rounded-md text-blue-600">
              <Sparkles className="w-5 h-5" />
            </div>
            <h2 className="text-lg font-bold text-slate-900 font-serif">AI Email Drafter</h2>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 flex-1 overflow-y-auto">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-12 text-slate-500">
              <Loader2 className="w-8 h-8 animate-spin text-blue-500 mb-4" />
              <p>Analyzing call transcript and drafting email for {leadName}...</p>
            </div>
          ) : (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Subject</label>
                <input 
                  type="text" 
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-slate-900 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Message Body</label>
                <textarea 
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-lg px-3 py-3 text-slate-900 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 min-h-[250px] resize-y"
                />
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-slate-200 bg-slate-50 flex justify-end gap-3">
          <button 
            onClick={onClose}
            className="px-4 py-2 text-slate-600 hover:bg-slate-200 rounded-lg text-sm font-medium transition-colors"
          >
            Cancel
          </button>
          <button 
            onClick={handleSend}
            disabled={loading || sending}
            className="flex items-center gap-2 px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors disabled:opacity-50"
          >
            {sending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
            {sending ? 'Sending...' : 'Send Email'}
          </button>
        </div>
      </div>
    </div>
  );
}
