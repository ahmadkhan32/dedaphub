import StudentPage from '@/components/StudentPage';
export const metadata = { title: 'Apply now | DedaHub' };
export default async function Page({ searchParams }) {
  return (
    <StudentPage
      title="Apply now"
      description="Start an application with a DedaHub counsellor. Your university will confirm the formal application steps."
      kind="application"
      slug={(await searchParams).university}
    />
  );
}
