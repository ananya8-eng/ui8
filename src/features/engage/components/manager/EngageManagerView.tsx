import PageHeader from '@shared/components/PageHeader/PageHeader';
import RoleBadge from '@shared/components/RoleBadge/RoleBadge';

export default function EngageManagerView() {
  return (
    <div className="flex flex-col flex-1">
      <PageHeader
        title="Engage"
        subtitle="Team engagement overview — sequences, activity, and pipeline coverage."
        badge={<RoleBadge role="sales_manager" />}
      />
      <div className="flex-1 p-6 grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard label="Team Sequences Active" value="18" />
        <StatCard label="Team Emails Sent" value="94" />
        <StatCard label="Team Meetings Booked" value="11" />
        <StatCard label="Reps Engaged Today" value="6/8" />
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
