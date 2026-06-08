import PageHeader from '@shared/components/PageHeader/PageHeader';
import RoleBadge from '@shared/components/RoleBadge/RoleBadge';

export default function CallsListRepView() {
  return (
    <div className="flex flex-col flex-1">
      <PageHeader
        title="Calls List"
        subtitle="Your recorded calls — review, score, and share highlights."
        badge={<RoleBadge role="sales_rep" />}
      />
      <div className="flex-1 p-6">
        <div className="bg-white rounded-xl border border-gray-200 divide-y divide-gray-100">
          {['Acme Corp Discovery', 'TechCorp Demo', 'Globex Follow-up'].map((call) => (
            <div key={call} className="flex items-center justify-between px-5 py-4">
              <span className="text-sm font-medium text-gray-800">{call}</span>
              <span className="text-xs text-gray-400">View Recording</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
