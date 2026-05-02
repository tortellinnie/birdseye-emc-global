import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Farm Manager Dashboard – Birdseye',
  description: 'Real-time poultry monitoring dashboard with live ammonia, moisture, and chicken count data.',
};

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
