import PageHeader from '@shared/components/PageHeader/PageHeader';
import RoleBadge from '@shared/components/RoleBadge/RoleBadge';

export default function TrainingRepView() {
  return (
    <div className="flex flex-col flex-1">
      <PageHeader
        title="AI Trainer"
        subtitle="Practice objection handling, pitches, and product demos with AI roleplay."
        badge={<RoleBadge role="sales_rep" />}
      />
      <div className="flex-1 p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        {[
          { title: 'Pricing Objection', level: 'Intermediate', duration: '8 min' },
          { title: 'Cold Call Opener', level: 'Beginner', duration: '5 min' },
          { title: 'Demo Close', level: 'Advanced', duration: '12 min' },
          { title: 'Competitive Positioning', level: 'Intermediate', duration: '10 min' },
        ].map((module) => (
          <div
            key={module.title}
            className="bg-white rounded-xl border border-gray-200 p-5 flex items-start justify-between"
          >
            <div>
              <p className="text-sm font-semibold text-gray-800">{module.title}</p>
              <p className="text-xs text-gray-400 mt-1">
                {module.level} · {module.duration}
              </p>
            </div>
            <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-medium">
              Start
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
