import { WorkflowSummary, WorkflowDetails, ApprovalRequest, TeamTask, AuditLog, HistoryEvent } from '../types';

const API_BASE = 'http://localhost:3001';
const WF_API = `${API_BASE}/api/v1/sales-engagement/workflows`;

// Mock headers per user instructions
const getHeaders = () => ({
  'Content-Type': 'application/json',
  'x-tenant-id': '00000000-0000-0000-0000-000000000000',
  'x-user-id': '11111111-1111-1111-1111-111111111111',
  'x-user-role': 'admin'
});

export const workflowApi = {
  // Workflows
  getWorkflows: async (isActive?: boolean): Promise<WorkflowSummary[]> => {
    const url = isActive !== undefined ? `${WF_API}?isActive=${isActive}` : WF_API;
    const res = await fetch(url, { headers: getHeaders() });
    if (!res.ok) throw new Error('Failed to fetch workflows');
    return res.json();
  },

  getWorkflowById: async (id: string): Promise<WorkflowDetails> => {
    const res = await fetch(`${WF_API}/${id}`, { headers: getHeaders() });
    if (!res.ok) throw new Error('Failed to fetch workflow');
    return res.json();
  },

  createWorkflow: async (data: any): Promise<WorkflowDetails> => {
    const res = await fetch(WF_API, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(data)
    });
    if (!res.ok) throw new Error('Failed to create workflow');
    return res.json();
  },

  updateWorkflow: async (id: string, data: any): Promise<WorkflowDetails> => {
    const res = await fetch(`${WF_API}/${id}`, {
      method: 'PATCH',
      headers: getHeaders(),
      body: JSON.stringify(data)
    });
    if (!res.ok) throw new Error('Failed to update workflow');
    return res.json();
  },

  deleteWorkflow: async (id: string): Promise<void> => {
    const res = await fetch(`${WF_API}/${id}`, {
      method: 'DELETE',
      headers: getHeaders()
    });
    if (!res.ok) throw new Error('Failed to delete workflow');
  },

  getWorkflowRuns: async (id: string): Promise<any[]> => {
    const res = await fetch(`${WF_API}/${id}/runs`, { headers: getHeaders() });
    if (!res.ok) throw new Error('Failed to fetch runs');
    return res.json();
  },

  getDeals: async (): Promise<any[]> => {
    const res = await fetch(`${WF_API}/deals`, { headers: getHeaders() });
    if (!res.ok) throw new Error('Failed to fetch deals');
    return res.json();
  },

  // Approvals
  getApprovals: async (status?: string): Promise<ApprovalRequest[]> => {
    const url = status ? `${WF_API}/approvals?status=${status}` : `${WF_API}/approvals`;
    const res = await fetch(url, { headers: getHeaders() });
    if (!res.ok) throw new Error('Failed to fetch approvals');
    return res.json();
  },

  getApprovalCount: async (status?: string): Promise<{ count: number }> => {
    const url = status ? `${WF_API}/approvals/count?status=${status}` : `${WF_API}/approvals/count`;
    const res = await fetch(url, { headers: getHeaders() });
    if (!res.ok) throw new Error('Failed to fetch approval count');
    return res.json();
  },

  submitApproval: async (id: string, decision: { status: 'approved' | 'rejected'; notes?: string }): Promise<void> => {
    const res = await fetch(`${WF_API}/approvals/${id}`, {
      method: 'PATCH',
      headers: getHeaders(),
      body: JSON.stringify(decision)
    });
    if (!res.ok) throw new Error('Failed to submit approval');
  },

  // Tasks
  getTasks: async (filters?: { userId?: string; type?: string; status?: string }): Promise<TeamTask[]> => {
    const params = new URLSearchParams();
    if (filters?.userId) params.append('userId', filters.userId);
    if (filters?.type) params.append('type', filters.type);
    if (filters?.status) params.append('status', filters.status);
    
    const url = `${WF_API}/tasks${params.toString() ? `?${params.toString()}` : ''}`;
    const res = await fetch(url, { headers: getHeaders() });
    if (!res.ok) throw new Error('Failed to fetch tasks');
    return res.json();
  },

  getTaskSummary: async (): Promise<any> => {
    const res = await fetch(`${WF_API}/tasks/summary`, { headers: getHeaders() });
    if (!res.ok) throw new Error('Failed to fetch task summary');
    return res.json();
  },

  draftTaskEmail: async (taskId: string): Promise<any> => {
    const res = await fetch(`${WF_API}/tasks/${taskId}/draft-email`, {
      method: 'POST',
      headers: getHeaders()
    });
    if (!res.ok) throw new Error('Failed to draft task email');
    return res.json();
  },

  sendTaskEmail: async (taskId: string, data: { subject: string; body: string; to?: string }): Promise<void> => {
    const res = await fetch(`${WF_API}/tasks/${taskId}/send-email`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(data)
    });
    if (!res.ok) throw new Error('Failed to send task email');
  },

  updateTask: async (id: string, data: { status?: string; userId?: string }): Promise<void> => {
    const res = await fetch(`${WF_API}/tasks/${id}`, {
      method: 'PATCH',
      headers: getHeaders(),
      body: JSON.stringify(data)
    });
    if (!res.ok) throw new Error('Failed to update task');
  },

  // Dashboard & Audit
  getDashboardSummary: async (): Promise<any> => {
    const res = await fetch(`${WF_API}/summary`, { headers: getHeaders() });
    if (!res.ok) throw new Error('Failed to fetch summary');
    return res.json();
  },

  getPipelineSummary: async (): Promise<any> => {
    const res = await fetch(`${WF_API}/pipeline-summary`, { headers: getHeaders() });
    if (!res.ok) throw new Error('Failed to fetch pipeline summary');
    return res.json();
  },

  getStalledRuns: async (hours?: number): Promise<any[]> => {
    const url = hours ? `${WF_API}/stalled-runs?thresholdHours=${hours}` : `${WF_API}/stalled-runs`;
    const res = await fetch(url, { headers: getHeaders() });
    if (!res.ok) throw new Error('Failed to fetch stalled runs');
    return res.json();
  },

  getAuditLogs: async (workflowId?: string): Promise<AuditLog[]> => {
    const url = workflowId ? `${WF_API}/audit-logs?workflowId=${workflowId}` : `${WF_API}/audit-logs`;
    const res = await fetch(url, { headers: getHeaders() });
    if (!res.ok) throw new Error('Failed to fetch audit logs');
    return res.json();
  }
};
