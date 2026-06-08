export type WorkflowStatus = 'ACTIVE' | 'PAUSED' | 'DRAFT';

export interface WorkflowSummary {
  id: string;
  name: string;
  subtitle: string;
  status: WorkflowStatus;
  lastEdited: string;
}

export type NodeType = 'trigger' | 'branch' | 'task' | 'approval' | 'crm-update' | 'end';

export interface WorkflowNode {
  id: string;
  type: NodeType;
  title: string;
  subtitle?: string;
  config?: any; // Specific configuration for the node type
  status?: 'healthy' | 'warning' | 'error' | 'pending';
}

export interface WorkflowDetails extends WorkflowSummary {
  nodes: WorkflowNode[];
}

export interface ApprovalRequest {
  id: string;
  customerName: string;
  companyName: string;
  segment: { text: string; color: string };
  repInitials: string;
  repName: string;
  value: string;
  discount: string;
  discountIsHigh?: boolean;
}

export interface TeamTask {
  id: string;
  repInitials: string;
  repName: string;
  leadName: string;
  companyName: string;
  taskType: string;
  dueDate: string;
  status: { text: string; color: string };
  priority: { text: string; color: string };
  action: { text: string; color: string };
}

export interface AuditLog {
  id: string;
  timestamp: string;
  workflow: string;
  leadDeal: string;
  eventType: string;
  actor: string;
  outcome: { text: string; badge?: string };
  crmChange: string;
}

export interface HistoryEvent {
  id: string;
  time: string;
  title: string;
  details: string;
  status: 'success' | 'error';
}

export interface DashboardKPIs {
  activeCount: number;
  errorCount: number;
  stalledCount: number;
}

export interface TaskSummary {
  total: number;
  overdue: number;
  dueToday: number;
  perRep: Array<{
    userId: string;
    repName: string;
    repInitials: string;
    open: number;
    overdue: number;
    dueToday: number;
    completed: number;
    completionRate: number;
  }>;
}
