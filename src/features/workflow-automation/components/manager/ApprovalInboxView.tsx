'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Download, Eye, Check, X, FileSignature, Loader2 } from 'lucide-react';
import { workflowApi } from '../../services/api';
import { ApprovalRequest } from '../../types';

export function ApprovalInboxView() {
  const [approvals, setApprovals] = useState<ApprovalRequest[]>([]);
  const [activeApprovalId, setActiveApprovalId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    loadApprovals();
  }, []);

  const loadApprovals = async () => {
    try {
      const data = await workflowApi.getApprovals('pending');
      setApprovals(data);
      if (data.length > 0 && !activeApprovalId) {
        setActiveApprovalId(data[0].id);
      }
    } catch (err) {
      console.error('Failed to load approvals:', err);
    } finally {
      setLoading(false);
    }
  };

  const activeApproval = approvals.find(a => a.id === activeApprovalId);

  const handleSubmit = async (decision: 'approved' | 'rejected') => {
    if (!activeApprovalId) return;
    setSubmitting(true);
    try {
      await workflowApi.submitApproval(activeApprovalId, { status: decision, notes });
      setNotes('');
      // Optimistic update
      const updatedList = approvals.filter(a => a.id !== activeApprovalId);
      setApprovals(updatedList);
      if (updatedList.length > 0) {
        setActiveApprovalId(updatedList[0].id);
      } else {
        setActiveApprovalId(null);
      }
    } catch (err) {
      console.error('Failed to submit approval:', err);
    } finally {
      setSubmitting(false);
    }
  };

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
          <h1 className="text-3xl font-bold text-slate-900 font-serif mb-2">Approval Inbox</h1>
          <div className="flex items-center gap-2 text-sm font-medium text-slate-500">
            {approvals.length > 0 && (
              <span className="bg-red-100 text-red-600 border border-red-200 px-2 py-0.5 rounded text-xs font-bold">{approvals.length} pending decisions</span>
            )}
            <span>Avg SLA: 2 business hours • Total $ at risk: $145,000</span>
          </div>
        </div>
      </div>

      {/* Approvals List */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 mb-6 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr className="border-b border-slate-200 bg-white">
                <th className="py-4 px-6 text-xs font-semibold text-slate-400 uppercase tracking-wider">Deal / Customer</th>
                <th className="py-4 px-6 text-xs font-semibold text-slate-400 uppercase tracking-wider">Segment</th>
                <th className="py-4 px-6 text-xs font-semibold text-slate-400 uppercase tracking-wider">Rep</th>
                <th className="py-4 px-6 text-xs font-semibold text-slate-400 uppercase tracking-wider">Value</th>
                <th className="py-4 px-6 text-xs font-semibold text-slate-400 uppercase tracking-wider">Discount</th>
                <th className="py-4 px-6 text-xs font-semibold text-slate-400 uppercase tracking-wider">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-slate-400">
                    <Loader2 className="w-8 h-8 animate-spin mx-auto" />
                  </td>
                </tr>
              ) : approvals.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-slate-500">No pending approvals.</td>
                </tr>
              ) : approvals.map((approval) => (
                <tr 
                  key={approval.id} 
                  onClick={() => setActiveApprovalId(approval.id)}
                  className={`cursor-pointer transition-colors ${
                    activeApprovalId === approval.id ? 'bg-blue-50/50' : 'hover:bg-slate-50/50'
                  }`}
                >
                  <td className="py-4 px-6">
                    <div className="text-sm font-medium text-blue-600">{approval.customerName}</div>
                    <div className="text-xs text-slate-500">{approval.companyName}</div>
                  </td>
                  <td className="py-4 px-6">
                    <span className={`inline-block px-2 py-0.5 rounded text-xs font-medium ${
                      approval.segment.color === 'blue' ? 'bg-blue-100 text-blue-600 border border-blue-200' :
                      approval.segment.color === 'purple' ? 'bg-purple-100 text-purple-600 border border-purple-200' :
                      'bg-orange-100 text-orange-600 border border-orange-200'
                    }`}>
                      {approval.segment.text}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <div className="w-6 h-6 rounded-full bg-slate-200 text-slate-600 flex items-center justify-center text-xs font-bold">
                        {approval.repInitials}
                      </div>
                      <span className="text-sm text-slate-700">{approval.repName}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-sm font-medium text-blue-600">{approval.value}</td>
                  <td className={`py-4 px-6 text-sm font-medium ${approval.discountIsHigh ? 'text-red-500' : 'text-slate-700'}`}>
                    {approval.discount}
                  </td>
                  <td className="py-4 px-6">
                    <button className={`flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                      activeApprovalId === approval.id 
                        ? 'bg-blue-600 text-white' 
                        : 'bg-blue-50 text-blue-600 border border-blue-200 hover:bg-blue-100'
                    }`}>
                      <Eye className="w-4 h-4" /> Review
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Approval Panel */}
      {activeApproval && (
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8">
          <h2 className="text-lg font-bold text-slate-800 mb-6">Approval Panel - {activeApproval.customerName} • {activeApproval.companyName}</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Left Column - Summary */}
            <div>
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Deal Summary</h3>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between py-2 border-b border-slate-100">
                  <span className="text-sm text-slate-500">Deal Value</span>
                  <span className="text-sm font-medium text-blue-600">{activeApproval.value}</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-slate-100">
                  <span className="text-sm text-slate-500">Product</span>
                  <span className="text-sm font-medium text-slate-800">CRM Suite Pro</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-slate-100">
                  <span className="text-sm text-slate-500">Rep</span>
                  <span className="text-sm font-medium text-slate-800">{activeApproval.repName}</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-slate-100">
                  <span className="text-sm text-slate-500">Branch</span>
                  <span className="text-sm font-medium text-slate-800">Enterprise &gt;$50K</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-slate-100">
                  <span className="text-sm text-slate-500">Discount</span>
                  <span className="text-sm font-medium text-slate-800">{activeApproval.discount}</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-slate-100">
                  <span className="text-sm text-slate-500">Contract</span>
                  <span className="flex items-center gap-1 bg-blue-50 text-blue-600 border border-blue-200 px-2 py-0.5 rounded text-xs font-medium">
                    <FileSignature className="w-3 h-3" /> Signed
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3 mt-8">
                <button 
                  onClick={() => handleSubmit('approved')}
                  disabled={submitting}
                  className="flex items-center gap-2 px-4 py-2 bg-emerald-50 text-emerald-600 border border-emerald-200 hover:bg-emerald-100 rounded-lg text-sm font-medium transition-colors disabled:opacity-50"
                >
                  <Check className="w-4 h-4" /> Approve Deal
                </button>
                <button 
                  onClick={() => handleSubmit('rejected')}
                  disabled={submitting}
                  className="flex items-center gap-2 px-4 py-2 bg-rose-50 text-rose-600 border border-rose-200 hover:bg-rose-100 rounded-lg text-sm font-medium transition-colors disabled:opacity-50"
                >
                  <X className="w-4 h-4" /> Reject Deal
                </button>
              </div>
            </div>

            {/* Right Column - Criteria & Notes */}
            <div>
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Qualifying Criteria</h3>
              
              <div className="space-y-3 mb-8">
                <div className="flex items-center gap-2 text-sm text-slate-800">
                  <Check className="w-4 h-4 text-slate-800" /> Budget &gt; $50,000
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-800">
                  <Check className="w-4 h-4 text-slate-800" /> Product = CRM Suite
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-800">
                  <Check className="w-4 h-4 text-slate-800" /> Contract Signed
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-800">
                  <Check className="w-4 h-4 text-slate-800" /> Territory = Enterprise
                </div>
              </div>

              <h3 className="text-xs font-bold text-slate-400 mb-2">Notes for Rep (optional)</h3>
              <textarea 
                className="w-full h-32 bg-slate-50 border-none rounded-lg p-4 text-sm text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-slate-300 resize-none"
                placeholder="Add notes ..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
