import { requireRole } from '@shared/lib/auth';
import { redirect } from 'next/navigation';
import CallsSearchManagerView from '@calls/components/manager/CallsSearchManagerView';

export default async function CallsSearchPage() {
  try {
    await requireRole(['sales_manager']);
  } catch {
    redirect('/engage');
  }
  return <CallsSearchManagerView />;
}
