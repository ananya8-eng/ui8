import { requireRole } from '@shared/lib/auth';
import { redirect } from 'next/navigation';
import TrainingRepView from '@training/components/rep/TrainingRepView';

export default async function TrainingPage() {
  try {
    await requireRole(['sales_rep']);
  } catch {
    redirect('/engage');
  }
  return <TrainingRepView />;
}
