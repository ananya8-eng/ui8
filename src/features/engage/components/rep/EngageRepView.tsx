import PageHeader from '@shared/components/PageHeader/PageHeader';
import RoleBadge from '@shared/components/RoleBadge/RoleBadge';

export default function EngageRepView() {
  return (
    <div className="flex flex-col flex-1">
      <PageHeader
        title="Engage"
        subtitle="Your personal outreach sequences and activity feed."
        badge={<RoleBadge role="sales_rep" />}
      />
      <div className="flex-1 p-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard label="Sequences Active" value="4" />
        <StatCard label="Emails Sent Today" value="12" />
        <StatCard label="Meetings Booked" value="3" />
      </div>
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5 flex flex-col gap-1">
      <span className="text-xs text-gray-500 font-medium uppercase tracking-wide">{label}</span>
      <span className="text-2xl font-bold text-gray-900">{value}</span>
    </div>
  );
}
