import StudentPage from '@/components/StudentPage';
export const metadata = { title: 'Student registration | DedaHub' };
export default async function Page({ searchParams }) {
  return (
    <StudentPage
      title="Student registration"
      description="Register your interest in counselling. Choose your preferred level, course and intake so we can help you plan."
      kind="registration"
      slug={(await searchParams).university}
    />
  );
}
