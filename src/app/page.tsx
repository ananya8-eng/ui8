import { redirect } from 'next/navigation';

export default function HomePage() {
  // Redirect to the default landing page
  redirect('/engage');
}
