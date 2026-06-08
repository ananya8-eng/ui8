import { WorkflowSummary, WorkflowDetails } from '../types';

export const workflowSummaries: WorkflowSummary[] = [
  {
    id: 'wf-1',
    name: 'Lead Routing Workflow',
    subtitle: 'Form + CRM',
    status: 'ACTIVE',
    lastEdited: 'May 2, 2026',
  },
  {
    id: 'wf-2',
    name: 'SMB Inbound V2',
    subtitle: 'Form',
    status: 'ACTIVE',
    lastEdited: 'May 1, 2026',
  },
  {
    id: 'wf-3',
    name: 'Mid-Market Re-engage',
    subtitle: 'Email Event',
    status: 'ACTIVE',
    lastEdited: 'Apr 28, 2026',
  },
  {
    id: 'wf-4',
    name: 'Startup Nurture',
    subtitle: 'CRM Change',
    status: 'PAUSED',
    lastEdited: 'Apr 20, 2026',
  },
  {
    id: 'wf-5',
    name: 'Partner Leads Q2',
    subtitle: 'New Deal',
    status: 'DRAFT',
    lastEdited: 'Apr 15, 2026',
  }
];

export const mockWorkflowDetails: WorkflowDetails = {
  ...workflowSummaries[0],
  nodes: [
    {
      id: 'node-1',
      type: 'trigger',
      title: 'Form Submission OR CRM Deal Created • Filter: Budget > $10K',
      subtitle: '2 sources',
      config: {
        filterActive: true
      }
    },
    {
      id: 'node-2',
      type: 'branch',
      title: 'Lead Routing by Budget + Territory',
      subtitle: '4 of 20 BRANCHES',
      config: {
        branches: [
          {
            id: 'b-1',
            name: 'Branch 1',
            conditions: [
              { field: 'Budget', operator: 'greater than', value: '$50K' },
              { logical: 'AND', field: 'Product', operator: 'equals', value: 'CRM Suite' }
            ],
            assignTo: 'Enterprise Team'
          }
        ],
        fallback: 'No branch match → Flag for Manual Review'
      }
    },
    {
      id: 'node-3',
      type: 'task',
      title: 'Task: Discovery Call • +24hrs',
      config: {
        priority: 'High'
      }
    },
    {
      id: 'node-4',
      type: 'task',
      title: 'Task: Generate Quote • +48hrs',
      config: {
        badge: 'Rep assigned'
      }
    },
    {
      id: 'node-5',
      type: 'approval',
      title: 'Approval: Discount > 5%',
      config: {
        badge: 'Manager sign-off'
      }
    },
    {
      id: 'node-6',
      type: 'crm-update',
      title: 'CRM Update: Sync Deal Stage + Owner',
      config: {
        badge: 'Auto'
      }
    },
    {
      id: 'node-7',
      type: 'end',
      title: 'END: Workflow Completed',
      config: {
        badge: 'Auto'
      }
    }
  ]
};
