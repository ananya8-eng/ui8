"use client";
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { workflowApi } from '../../services/api';
import { 
  Bell, 
  Zap, 
  Settings, 
  FileText, 
  CheckCircle, 
  BarChart2, 
  AlertTriangle, 
  Check, 
  ArrowRight,
  ArrowUpRight,
  Users,
  Loader2
} from 'lucide-react';

export function WorkflowAutomationManagerView() {
  const [summary, setSummary] = useState<any>(null);
  const [approvalsCount, setApprovalsCount] = useState<number>(0);
  const [taskSummary, setTaskSummary] = useState<any>(null);
  const [pipelineSummary, setPipelineSummary] = useState<any>(null);
  const [stalledRuns, setStalledRuns] = useState<any[]>([]);
  const [deals, setDeals] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [sumRes, appCount, taskSum, pipeSum, stalled, dealsRes] = await Promise.all([
          workflowApi.getDashboardSummary(),
          workflowApi.getApprovalCount('pending'),
          workflowApi.getTaskSummary(),
          workflowApi.getPipelineSummary(),
          workflowApi.getStalledRuns(),
          workflowApi.getDeals()
        ]);
        setSummary(sumRes);
        setApprovalsCount(appCount.count);
        setTaskSummary(taskSum);
        setPipelineSummary(pipeSum);
        setStalledRuns(stalled);
        setDeals(dealsRes);
      } catch (err) {
        console.error('Failed to load dashboard data:', err);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  if (loading) {
    return (
      <div className="p-6 max-w-7xl mx-auto min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-indigo-500 animate-spin" />
      </div>
    );
  }

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6 bg-slate-50 min-h-screen">
      {/* Header Card */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
        <h1 className="text-2xl font-bold text-slate-900 font-serif">Workflow Automation</h1>
        <p className="text-slate-500 mt-1">Automate, route, and track your sales team's activity in one place</p>
      </div>

      {/* Summary Cards Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
          <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Approvals Pending</h2>
          <div className="text-3xl font-bold text-slate-900 mb-1">{approvalsCount}</div>
          <div className="text-sm font-medium text-red-500">Needs Attention</div>
        </div>
        
        <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
          <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Active Workflows</h2>
          <div className="text-3xl font-bold text-slate-900 mb-1">{summary?.activeCount || 0}</div>
          <div className="text-sm text-slate-500">
            {summary?.errorCount || 0} errors • <span className="text-amber-500 font-medium">{summary?.stalledCount || 0} stalled</span>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
          <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Team Tasks</h2>
          <div className="text-3xl font-bold text-slate-900 mb-1">{taskSummary?.total || 0}</div>
          <div className="text-sm text-slate-500">
            <span className="text-red-500 font-medium">{taskSummary?.overdue || 0} overdue</span> • {taskSummary?.dueToday || 0} due today
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
          <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Pipeline Value</h2>
          <div className="text-3xl font-bold text-slate-900 mb-1">
            ${(pipelineSummary?.pipelineValue || 0).toLocaleString()}
          </div>
          <div className="text-sm font-medium text-blue-500">{pipelineSummary?.activeDealCount || 0} active deals</div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Workflow Alerts */}
        <div className="md:col-span-2 bg-white rounded-xl p-6 shadow-sm border border-slate-200">
          <div className="flex items-center gap-2 mb-4">
            <Bell className="w-5 h-5 text-slate-700" />
            <h2 className="text-lg font-bold text-slate-900 font-serif">Workflow Alerts</h2>
            <span className="text-sm text-slate-400 ml-2">{stalledRuns.length} active</span>
          </div>

          <div className="space-y-4">
            {stalledRuns.length > 0 ? stalledRuns.map((run) => (
              <div key={run.runId} className="bg-amber-50 rounded-lg p-4 border border-amber-200">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-amber-600 mt-0.5" />
                  <div>
                    <h3 className="font-medium text-slate-900">
                      Lead stalled - {run.contactName || run.companyName || 'Unknown'}
                    </h3>
                    <p className="text-sm text-slate-600 mt-1">
                      No rep action in {run.stalledHours} hours • Assigned to {run.assignedRepName || 'Unknown'}
                    </p>
                    <div className="flex items-center gap-2 mt-3">
                      <span className="bg-amber-500 text-white text-xs px-2 py-1 rounded font-medium">{run.stalledHours}h idle</span>
                      <span className="bg-slate-400 text-white text-xs px-2 py-1 rounded font-medium">{run.workflowName}</span>
                    </div>
                    <button className="text-sm text-blue-600 font-medium mt-3 flex items-center gap-1 hover:underline">
                      <ArrowRight className="w-4 h-4" /> View task & suggested action
                    </button>
                  </div>
                </div>
              </div>
            )) : (
              <div className="bg-emerald-50 rounded-lg p-4 border border-emerald-200">
                <div className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-emerald-600 mt-0.5" />
                  <div>
                    <h3 className="font-medium text-slate-900">All workflows healthy</h3>
                    <p className="text-sm text-slate-600 mt-1">No stalled runs detected.</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
          <div className="flex items-center gap-2 mb-4">
            <Zap className="w-5 h-5 text-slate-700" />
            <h2 className="text-lg font-bold text-slate-900 font-serif">Quick Actions</h2>
          </div>

          <div className="space-y-3">
            <Link href="/workflow-automation/builder" className="w-full flex items-center justify-between p-3 rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors">
              <div className="flex items-center gap-3">
                <div className="bg-indigo-100 p-2 rounded-md">
                  <Settings className="w-4 h-4 text-indigo-600" />
                </div>
                <span className="font-medium text-slate-700">Configure Workflow</span>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-400" />
            </Link>

            <Link href="/workflow-automation/audit-logs" className="w-full flex items-center justify-between p-3 rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors">
              <div className="flex items-center gap-3">
                <div className="bg-blue-100 p-2 rounded-md">
                  <FileText className="w-4 h-4 text-blue-600" />
                </div>
                <span className="font-medium text-slate-700">View Audit Logs</span>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-400" />
            </Link>

            <Link href="/workflow-automation/approvals" className="w-full flex items-center justify-between p-3 rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors">
              <div className="flex items-center gap-3">
                <div className="bg-emerald-100 p-2 rounded-md">
                  <CheckCircle className="w-4 h-4 text-emerald-600" />
                </div>
                <span className="font-medium text-slate-700">Review Approvals</span>
                {approvalsCount > 0 && (
                  <span className="bg-red-500 text-white text-xs font-bold px-1.5 py-0.5 rounded-full ml-1">{approvalsCount}</span>
                )}
              </div>
              <ArrowRight className="w-4 h-4 text-slate-400" />
            </Link>

            <Link href="/workflow-automation/team-tasks" className="w-full flex items-center justify-between p-3 rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors">
              <div className="flex items-center gap-3">
                <div className="bg-purple-100 p-2 rounded-md">
                  <Users className="w-4 h-4 text-purple-600" />
                </div>
                <span className="font-medium text-slate-700">Team Performance</span>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-400" />
            </Link>
          </div>
        </div>
      </div>

      {/* Team Task Summary */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
        <div className="flex items-center gap-2 mb-6">
          <Users className="w-5 h-5 text-slate-700" />
          <h2 className="text-lg font-bold text-slate-900 font-serif">Team Task Summary</h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                <th className="pb-3 px-4 whitespace-nowrap">Rep</th>
                <th className="pb-3 px-4 text-center whitespace-nowrap">Open</th>
                <th className="pb-3 px-4 text-center whitespace-nowrap">Overdue</th>
                <th className="pb-3 px-4 text-center whitespace-nowrap">Due Today</th>
                <th className="pb-3 px-4 text-center whitespace-nowrap">Completed</th>
                <th className="pb-3 px-4 whitespace-nowrap">Completion Rate</th>
                <th className="pb-3 px-4 text-right whitespace-nowrap">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {taskSummary?.perRep?.map((rep: any) => (
                <tr key={rep.userId} className="hover:bg-slate-50/50 transition-colors">
                  <td className="py-4 px-4 font-medium text-slate-900">{rep.ownerName || rep.repName || rep.userId?.substring(0,8) || 'Unknown'}</td>
                  <td className="py-4 px-4 text-center text-slate-600">{rep.open}</td>
                  <td className="py-4 px-4 text-center text-red-500 font-medium">{rep.overdue}</td>
                  <td className="py-4 px-4 text-center text-slate-600">{rep.dueToday}</td>
                  <td className="py-4 px-4 text-center text-slate-600">{rep.completed}</td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-2">
                      <div className="w-24 bg-slate-200 rounded-full h-2">
                        <div className={`h-2 rounded-full ${rep.completionRate >= 75 ? 'bg-emerald-500' : (rep.completionRate >= 50 ? 'bg-amber-500' : 'bg-red-500')}`} style={{ width: `${rep.completionRate}%` }}></div>
                      </div>
                      <span className={`text-sm font-medium ${rep.completionRate >= 75 ? 'text-emerald-600' : (rep.completionRate >= 50 ? 'text-amber-600' : 'text-red-600')}`}>{rep.completionRate}%</span>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-right">
                    <Link href={`/workflow-automation/team-tasks?userId=${rep.userId}`} className="text-blue-500 hover:text-blue-700 font-medium text-sm inline-flex items-center gap-1">
                      View tasks <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  </td>
                </tr>
              ))}
              {(!taskSummary?.perRep || taskSummary.perRep.length === 0) && (
                <tr>
                  <td colSpan={7} className="py-4 px-4 text-center text-slate-500">No team tasks found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Deals Summary */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <BarChart2 className="w-5 h-5 text-slate-700" />
            <h2 className="text-lg font-bold text-slate-900 font-serif">Deals (Workflow Triggers)</h2>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                <th className="pb-3 px-4 whitespace-nowrap">Deal Name</th>
                <th className="pb-3 px-4 whitespace-nowrap">Amount</th>
                <th className="pb-3 px-4 whitespace-nowrap">Stage</th>
                <th className="pb-3 px-4 whitespace-nowrap">Owner</th>
                <th className="pb-3 px-4 text-right whitespace-nowrap">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {deals?.map((deal: any) => (
                <tr key={deal.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="py-4 px-4 font-medium text-slate-900">{deal.name}</td>
                  <td className="py-4 px-4 text-slate-600">${(deal.amount || 0).toLocaleString()}</td>
                  <td className="py-4 px-4">
                    <span className="bg-blue-100 text-blue-700 border border-blue-200 text-xs px-2 py-0.5 rounded font-medium">{deal.stage}</span>
                  </td>
                  <td className="py-4 px-4 text-slate-600">{deal.ownerName || deal.ownerId || 'Unassigned'}</td>
                  <td className="py-4 px-4 text-right flex gap-2 justify-end">
                    <button 
                      onClick={async () => {
                        const newAmount = deal.amount + 5000;
                        try {
                          const res = await fetch(`http://localhost:3001/api/v1/sales-engagement/workflows/webhook`, {
                            method: 'POST',
                            headers: {
                              'Content-Type': 'application/json',
                              'x-tenant-id': '00000000-0000-0000-0000-000000000000',
                            },
                            body: JSON.stringify({ 
                              dealId: deal.id, 
                              changes: { amount: newAmount },
                              previousValues: { amount: deal.amount }
                            })
                          });
                          const result = await res.json();
                          const updatedDeals = await workflowApi.getDeals();
                          setDeals(updatedDeals);
                          if (result.triggeredEvents?.length > 0) {
                            alert(`✅ Webhook fired!\nTriggered: ${result.triggeredEvents.join(', ')}\nWorkflow runs created: ${result.workflowRunsCreated}`);
                          } else {
                            alert(`Deal updated to $${newAmount.toLocaleString()}. No workflow triggers matched.`);
                          }
                        } catch (err) {
                          console.error('Webhook call failed:', err);
                          alert('Failed to call webhook');
                        }
                      }}
                      className="text-emerald-600 hover:text-emerald-700 font-medium text-sm border border-emerald-200 bg-emerald-50 px-3 py-1 rounded"
                    >
                      ⚡ Webhook +$5k
                    </button>
                    <button 
                      onClick={async () => {
                        try {
                          const isClosedWon = deal.stage === 'closedwon' || deal.stage === 'Closed Won';
                          const targetStage = isClosedWon ? '3778172661' : 'closedwon';
                          const res = await fetch(`http://localhost:3001/api/v1/sales-engagement/workflows/webhook`, {
                            method: 'POST',
                            headers: {
                              'Content-Type': 'application/json',
                              'x-tenant-id': '00000000-0000-0000-0000-000000000000',
                            },
                            body: JSON.stringify({ 
                              dealId: deal.id, 
                              changes: { stage: targetStage },
                              previousValues: { stage: deal.stage }
                            })
                          });
                          const result = await res.json();
                          const updatedDeals = await workflowApi.getDeals();
                          setDeals(updatedDeals);
                          if (result.error) {
                            alert(`Error from backend: ${result.error} - ${result.details}`);
                          } else if (result.triggeredEvents?.length > 0) {
                            alert(`✅ Webhook fired!\nTriggered: ${result.triggeredEvents.join(', ')}\nWorkflow runs created: ${result.workflowRunsCreated}`);
                          } else {
                            alert(`Stage changed. No workflow triggers matched.`);
                          }
                        } catch (err) {
                          console.error('Webhook call failed:', err);
                          alert('Failed to call webhook');
                        }
                      }}
                      className="text-indigo-600 hover:text-indigo-700 font-medium text-sm border border-indigo-200 bg-indigo-50 px-3 py-1 rounded"
                    >
                      🔄 Stage Change
                    </button>
                  </td>
                </tr>
              ))}
              {(!deals || deals.length === 0) && (
                <tr>
                  <td colSpan={5} className="py-4 px-4 text-center text-slate-500">No deals found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
