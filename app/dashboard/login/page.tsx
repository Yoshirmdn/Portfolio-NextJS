import { Suspense } from "react";
import LoginForm from "@/components/fragments/dashboard/LoginForm";

type Props = { searchParams: Promise<{ error?: string }> };

async function LoginContent({ searchParams }: Props) {
  const { error } = await searchParams;
  return <LoginForm error={error} />;
}

export default function LoginPage({ searchParams }: Props) {
  return (
    <Suspense fallback={null}>
      <LoginContent searchParams={searchParams} />
    </Suspense>
  );
}
