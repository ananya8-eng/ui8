import { getUserRole } from '@shared/lib/auth';
import AICallReviewerRepView from '@calls/components/rep/AICallReviewerRepView';
import AICallReviewerManagerView from '@calls/components/manager/AICallReviewerManagerView';

export default async function AICallReviewerPage() {
  const role = await getUserRole();
  return role === 'sales_manager' ? <AICallReviewerManagerView /> : <AICallReviewerRepView />;
}
